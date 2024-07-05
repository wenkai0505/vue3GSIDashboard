<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit" :class="{ isDetail: isDetail }">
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
  import { defineAsyncComponent, reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"
  import { useRouter } from "vue-router"

  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { useCommon } from "@/hook/useCommon"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import Pagination, {
    IPaginationResults,
    IPaginationSettings,
    allowPerPageList
  } from "@/components/query/pagination.vue"
  import { getMemberLevelRewardList, getMemberLevelRewardDetails } from "@/api/member"
  import type { GetMemberLevelRewardDetails } from "@/api/request.type"
  import type { MemberLevelRewardDetailsItem } from "@/api/response.type"

  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat, moneyFormat } = useCommon()

  const selector = reactive({
    id: 0
  })

  const isDetail = computed(() => selector.id > 0)

  const listComp = defineAsyncComponent(() => import("./ListTable.vue"))
  const detailsComp = defineAsyncComponent(() => import("./DetailsTable.vue"))

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: false,
    useMemberAccount: true,
    everyColumnsClass: "col-12 col-sm-6 col-md-6 col-lg-2",
    useDatePicker: true,
    customDateTimeLabelI18nKey: "common.reward_range"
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
      offset: 0,
      onPagination: onListPagination
    },
    details: {
      page: 1,
      perPage: 10,
      total: 0,
      offset: 0,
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

  const { search, tableData, totalSize } = useSearch(getMemberLevelRewardList)

  let cacheQuery = {}
  async function onSubmit(queryForm: GetMemberLevelRewardDetails) {
    selector.id = 0
    cacheQuery = queryForm
    await search({ ...queryForm, ...pagination.list })
    pagination.list.total = totalSize.value
  }

  async function changeId(id?: number) {
    console.log(id, "id")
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
  } = useSearch(getMemberLevelRewardDetails)

  async function onDetailsPagination(result: IPaginationResults) {
    pagination.details.page = result.page
    pagination.details.perPage = result.perPage

    const location = {
      query: Object.assign({}, null, {
        ...cacheQuery,
        page: pagination.details.page,
        perPage: pagination.details.perPage,
        id: selector.id
      })
    }

    router.push(location).then(async () => {
      await detailSearch({
        ...selector,
        ...cacheQuery,
        page: pagination.details.page,
        perPage: pagination.details.perPage
      })
      pagination.details.total = detailTotalSize.value
    })
  }

  const { dialog } = useDialog()
  const onAction = (row: MemberLevelRewardDetailsItem) => {
    console.log(row)
  }
</script>

<style lang="scss" scoped>
  ::v-deep(.isDetail) {
    .custom-hide {
      display: none;
    }
  }
</style>
