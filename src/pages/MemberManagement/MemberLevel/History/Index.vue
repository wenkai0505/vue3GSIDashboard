<template>
  <div class="q-pa-md">
    <query :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <template v-if="!isDetail">
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="tableData"
            :columns="tableColumn"
            row-key="id"
          >
            <template #body="props">
              <q-tr>
                <!-- 異動日期 -->
                <q-td key="modify_date" :props="props">
                  {{ genTimeFormat(props.row.created_at, "yyyy-MM-dd HH:mm") }}
                </q-td>

                <!-- 操作人 -->
                <q-td key="operator" :props="props">
                  {{ props.row.operator }}
                </q-td>

                <!-- 會員層級 -->
                <q-td key="member_level" :props="props">{{ getLevel(props.row.new_level_id) }} </q-td>

                <!-- 異動方式 -->
                <q-td key="modify_type" :props="props">
                  {{
                    $t(
                      MEMBER_LEVEL_MODIFY_TYPE.I18nKeys[props.row.type as MEMBER_LEVEL_MODIFY_TYPE.Enums] ||
                        "common.unknow"
                    )
                  }}
                </q-td>

                <!-- 生日 -->
                <q-td key="modify_reason" :props="props">
                  {{ props.row.reason }}
                </q-td>

                <!-- 異動明細 -->
                <q-td key="actions" :props="props">
                  <q-btn flat fab-mini icon="report" color="secondary" @click="onAction(props.row.id)">
                    <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.modify_detail") }}</q-tooltip>
                  </q-btn>
                </q-td>
              </q-tr>
            </template>

            <!-- 查無資料 -->
            <template #no-data>
              <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
            </template>
          </q-table>
        </template>

        <template v-else>
          <!-- 詳細資訊 -->
          <!-- <component :is="detailsComp" :table-data="detailTableData" @change-id="changeId" />
          <Pagination v-bind="pagination.details" />-->
          <SubPage action-label-i18n-key="btn.modify_detail" :custom-back-func="onBack" />
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="tableDataDetail"
            :columns="tableColumnDetail"
            row-key="id"
            class="q-mt-md"
          >
            <template #body="props">
              <q-tr>
                <!-- 會員帳號 -->
                <q-td key="member_account" :props="props">
                  {{ props.row.member_account }}
                </q-td>

                <!-- 推薦人 -->
                <q-td key="recommender" :props="props">
                  {{ props.row.recommender }}
                </q-td>

                <!-- 會員層級 -->
                <q-td key="member_origin_level" :props="props">
                  {{ getLevel(props.row.member_origin_level) }}
                </q-td>

                <!-- 異動後層級 -->
                <q-td key="member_level" :props="props">
                  {{ getLevel(props.row.member_level) }}
                </q-td>

                <!-- 生日 -->
                <q-td key="birthday" :props="props">
                  {{ genTimeFormat(props.row.birthday, "yyyy-MM-dd") }}
                </q-td>

                <!-- 會員標籤 -->
                <q-td key="member_tag" :props="props">
                  {{ props.row.member_tag }}
                </q-td>

                <!-- 啟/停用 -->
                <q-td key="status" :props="props">
                  <span v-if="props.row.status" class="text-blue">{{ $t("common.enable") }}</span>
                  <span v-else class="text-negative">{{ $t("common.disable") }}</span>
                </q-td>
              </q-tr>
            </template>

            <!-- 查無資料 -->
            <template #no-data>
              <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
            </template>
          </q-table>
        </template>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, defineAsyncComponent, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import query, { IQueryConfig } from "@/components/query/common.vue"

  import { MEMBER_LEVEL_MODIFY_TYPE } from "@/utils/constants"
  import { getMemberLevelHistory, getMemberLevelHistoryDetails } from "@/api/member"
  import type { GetMemberLevelHistory } from "@/api/request.type"
  import type { GetMemberLevelHistoryDetails } from "@/api/response.type"
  import { useQueryStore } from "@/stores/queryStore"

  const isDetail = ref(false)

  /*
  const listComp = defineAsyncComponent(() => import("./ListTable.vue"))
  const detailsComp = defineAsyncComponent(() => import("./DetailsTable.vue"))
  */
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat } = useCommon()
  const $q = useQuasar()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useMemberLevel: true,
    useDatePicker: true,
    everyColumnsClass: "col-12 col-sm-6 col-md-6 col-lg-2",
    customDateTimeLabelI18nKey: "common.modify_date"
  })

  const { search, tableData, totalSize } = useSearch(getMemberLevelHistory)

  let catchQueryForm: GetMemberLevelHistory

  async function onSubmit(queryForm: GetMemberLevelHistory) {
    catchQueryForm = queryForm

    await search({
      ...queryForm
    })
  }

  const queryStore = useQueryStore()

  onMounted(async () => {
    await queryStore.getMemberLevel()
  })

  function getLevel(memberLevel: number) {
    for (const item of queryStore.memberLevel) {
      if (item.value === memberLevel) {
        return item.label
      }
    }
    return ""
  }
  const tableDataDetail = reactive<GetMemberLevelHistoryDetails[]>([])
  async function onAction(id: number) {
    isDetail.value = true
    return
    tableDataDetail.length = 0
    const res = await getMemberLevelHistoryDetails(id)
    if (res.code === 0) {
      tableDataDetail.push(res.data)
      isDetail.value = true
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
  }

  /*
  // 分頁資料
  const pagination = reactive<{
    details: IPaginationSettings
  }>({
    details: {
      page: 1,
      perPage: 10,
      total: 0,
      offset: 1,
      onPagination: onDetailsPagination
    }
  })
  async function changeId(id?: number) {
    // 帶有id時，搜尋詳細資訊
    selector.id = id
    pagination.details.page = 1
    await onDetailsPagination({
      ...cacheQuery,
      page: pagination.details.page,
      perPage: pagination.details.perPage
    })
  }
*/
  /**
   * 詳細頁面
   */
  /* const {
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
  }*/
  const onBack = () => {
    isDetail.value = false
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "modify_date",
      label: t("table_header.modify_date"),
      field: "modify_date",
      sortable: false,
      align: "center"
    },
    {
      name: "operator",
      label: t("table_header.operator"),
      field: "operator",
      sortable: false,
      align: "center"
    },
    {
      name: "member_level",
      label: t("table_header.member_level"),
      field: "member_level",
      sortable: false,
      align: "center"
    },
    {
      name: "modify_type",
      label: t("table_header.modify_type"),
      field: "modify_type",
      sortable: false,
      align: "center"
    },
    {
      name: "modify_reason",
      label: t("table_header.modify_reason"),
      field: "modify_reason",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.function"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const tableColumnDetail = computed<QTableProps["columns"]>(() => [
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "recommender",
      label: t("table_header.recommender"),
      field: "recommender",
      sortable: false,
      align: "center"
    },
    {
      name: "member_origin_level",
      label: t("table_header.member_level"),
      field: "member_origin_level",
      sortable: false,
      align: "center"
    },
    {
      name: "member_level",
      label: t("table_header.member_new_level"),
      field: "member_level",
      sortable: false,
      align: "center"
    },
    {
      name: "birthday",
      label: t("table_header.birthday"),
      field: "birthday",
      sortable: false,
      align: "center"
    },
    {
      name: "member_tag",
      label: t("table_header.member_tag"),
      field: "member_tag",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.enable_or_disable"),
      field: "status",
      sortable: false,
      align: "center"
    }
  ])
</script>
