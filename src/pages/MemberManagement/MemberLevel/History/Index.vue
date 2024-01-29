<template>
  <div class="q-pa-md">
    <query :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <template v-if="!isDetail">
          <!-- 主單表格 -->
          <component :is="listComp" :table-data="tableData" @change-id="changeId" />
          <Pagination v-bind="pagination.list" />
        </template>

        <template v-else>
          <!-- 詳細資訊 -->
          <component :is="detailsComp" :table-data="detailTableData" @change-id="changeId" />
          <Pagination v-bind="pagination.details" />
        </template>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, computed, defineAsyncComponent } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"
  import { useRouter } from "vue-router"

  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import Pagination, {
    IPaginationResults,
    IPaginationSettings,
    allowPerPageList
  } from "@/components/query/pagination.vue"
  import { MEMBER_LEVEL_MODIFY_TYPE } from "@/utils/constants"
  import { getMemberLevelHistory, getMemberLevelHistoryDetails } from "@/api/member"
  import type { GetMemberLevelHistory } from "@/api/request.type"
  import type { MemberLevelModifyItem } from "@/api/response.type"

  const selector = reactive({
    id: 0
  })

  const isDetail = computed(() => selector.id > 0)

  const tableComp = computed(() => {
    if (!selector.id) {
      return defineAsyncComponent(() => import("./ListTable.vue"))
    }

    return defineAsyncComponent(() => import("./DetailsTable.vue"))
  })

  const listComp = defineAsyncComponent(() => import("./ListTable.vue"))
  const detailsComp = defineAsyncComponent(() => import("./DetailsTable.vue"))

  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat } = useCommon()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: false,
    useMemberAccount: true,
    useMemberLevel: true,
    useDatePicker: true,
    everyColumnsClass: "col-12 col-sm-6 col-md-6 col-lg-2",
    customDateTimeLabelI18nKey: "common.modify_date"
  })

  // 分頁資料
  const pagination = reactive<{
    list: IPaginationSettings
    details: IPaginationSettings
  }>({
    list: {
      page: 1,
      perPage: 10,
      total: 0,
      onPagination: onListPagination
    },
    details: {
      page: 1,
      perPage: 10,
      total: 0,
      onPagination: onDetailsPagination
    }
  })

  async function onListPagination(result: IPaginationResults) {
    pagination.list.page = result.page
    pagination.list.perPage = result.perPage

    const location = {
      query: Object.assign({}, null, {
        ...cacheQuery,
        page: pagination.list.page,
        perPage: pagination.list.perPage
      })
    }

    router.push(location).then(async () => {
      await search({
        ...cacheQuery,
        page: pagination.list.page,
        perPage: pagination.list.perPage
      })
      pagination.list.total = totalSize.value
    })
  }

  const { search, tableData, totalSize } = useSearch(getMemberLevelHistory)

  let cacheQuery = {}
  async function onSubmit(queryForm: GetMemberLevelHistory) {
    selector.id = 0
    cacheQuery = queryForm
    await search({ ...queryForm, ...pagination.list })
    pagination.list.total = totalSize.value
  }

  async function changeId(id?: number) {
    if (!id) {
      // id為0時，搜尋主單
      pagination.list.page = 1
      selector.id = 0
      await search({
        ...cacheQuery,
        page: pagination.list.page,
        perPage: pagination.list.perPage
      })
      return
    }

    // 帶有id時，搜尋詳細資訊
    selector.id = id
    pagination.details.page = 1
    await onDetailsPagination({
      ...cacheQuery,
      page: pagination.details.page,
      perPage: pagination.details.perPage
    })
  }

  /**
   * 詳細頁面
   */
  const {
    search: detailSearch,
    tableData: detailTableData,
    totalSize: detailTotalSize
  } = useSearch(getMemberLevelHistoryDetails)

  async function onDetailsPagination(result: IPaginationResults) {
    pagination.details.page = result.page
    pagination.details.perPage = result.perPage

    const location = {
      query: Object.assign({}, null, {
        ...cacheQuery,
        page: pagination.details.page,
        perPage: pagination.details.perPage
      })
    }

    router.push(location).then(async () => {
      await detailSearch({
        ...cacheQuery,
        page: pagination.details.page,
        perPage: pagination.details.perPage
      })
      pagination.details.total = detailTotalSize.value
    })
  }
</script>
