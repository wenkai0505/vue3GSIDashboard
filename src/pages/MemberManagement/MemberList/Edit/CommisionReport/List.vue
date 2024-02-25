<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          table-header-class="bg-success"
          row-key="id"
        >
          <template #body="props">
            <q-tr>
              <q-td key="settlement_date" :props="props">
                {{ genTimeFormat(props.row.settlement_date, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="commission_group" :props="props">
                {{ $t(COMMISSION_GROUP.I18nKeys[props.row.commission_group] || "common.unknow") }}
              </q-td>
              <q-td key="settle_cycle" :props="props">
                {{ props.row.settle_cycle }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
              </q-td>

              <q-td key="product_type" :props="props">
                {{ $t(PRODUCT_TYPE.I18nKeys[props.row.product_type] || "common.unknow") }}
              </q-td>
              <q-td key="effective_sales_volume" :props="props">
                {{ props.row.effective_sales_volume }}
              </q-td>
              <q-td key="ratio" :props="props"> {{ props.row.ratio }}% </q-td>
              <q-td key="commission_amount" :props="props">
                {{ props.row.commission_amount }}
              </q-td>
              <q-td key="reward_type" :props="props">
                {{ $t(REWARD_TYPE.I18nKeys[props.row.reward_type] || "common.unknow") }}
              </q-td>
              <q-td key="dispatch_date" :props="props">
                {{ genTimeFormat(props.row.dispatch_date, "yyyy-MM-dd HH:mm") }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(REWARD_STATUS.I18nKeys[props.row.status] || "common.unknow") }}
              </q-td>

              <!-- 明細 -->
              <q-td key="detail" :props="props">
                <q-btn flat fab-mini icon="report" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.details") }}</q-tooltip>
                </q-btn>
              </q-td>
              <q-td key="member_tag" :props="props">
                {{ props.row.member_tag }}
              </q-td>
            </q-tr>
          </template>

          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>

          <!-- 本頁總計/搜尋結果總計 -->
          <template #bottom-row="props">
            <table-total-comp :columns="props.cols" :table-data="tableData" :total-data="tableTotal" />
          </template>
        </q-table>
      </template>
    </query>
    <q-card-actions class="q-py-md" align="center">
      <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
        {{ $t("btn.cancel") }}
      </q-btn>
      <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
    </q-card-actions>
  </div>
</template>

<script lang="ts" setup>
  import { useRouter } from "vue-router"
  import { CustomQTableProps, QTableProps } from "quasar"
  import { reactive, computed, ref } from "vue"
  import { useI18n } from "vue-i18n"

  import { getMemberCommisionReportList } from "@/api/member"
  import type { GetMemberCommisionReport } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE, PRODUCT_TYPE, REWARD_TYPE, REWARD_STATUS, COMMISSION_GROUP } from "@/utils/constants"

  const { t } = useI18n()
  const router = useRouter()
  const isLoading = ref(false)
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCommissionGroup: true,
    useDatePicker: true,
    useDateType: true,
    useCurrency: true,
    useProductType: true,
    useDistributionStatus: true,
    useRewardType: true
  })

  const { moneyFormat } = useCommon()
  const { search, tableData, totalSize, tableTotal } = useSearch(getMemberCommisionReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberCommisionReport) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "settlement_date",
      label: t("table_header.settlement_date"),
      field: "settlement_date",
      sortable: false,
      align: "center"
    },
    {
      name: "commission_group",
      label: t("table_header.commission_group"),
      field: "commission_group",
      sortable: false,
      align: "center"
    },
    {
      name: "settle_cycle",
      label: t("table_header.settle_cycle"),
      field: "settle_cycle",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "product_type",
      label: t("table_header.product_type"),
      field: "product_type ",
      sortable: false,
      align: "center"
    },
    {
      name: "effective_sales_volume",
      label: t("table_header.effective_sales_volume"),
      field: "effective_sales_volume",
      sortable: false,
      align: "center"
    },
    {
      name: "ratio",
      label: t("table_header.ratio"),
      field: "ratio",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_ratio_amount",
      appendStringI18nKey: "%"
    },
    {
      name: "commission_amount",
      label: t("table_header.commission_amount"),
      field: "commission_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_commission_amount"
    },
    {
      name: "reward_type",
      label: t("table_header.reward_type"),
      field: "reward_type",
      sortable: false,
      align: "center"
    },
    {
      name: "dispatch_date",
      label: t("table_header.dispatch_date"),
      field: "dispatch_date",
      sortable: false,
      align: "center"
    },

    {
      name: "status",
      label: t("table_header.status"),
      field: "status",
      sortable: false,
      align: "center"
    },

    {
      name: "detail",
      label: t("table_header.detail"),
      field: "detail",
      sortable: false,
      align: "center"
    },
    {
      name: "member_tag",
      label: t("table_header.member_tag"),
      field: "member_tag",
      sortable: false,
      align: "center"
    }
  ])

  function onCancel() {
    router.push({ name: "MemberList" })
  }
  function onAction(row: GetMemberCommisionReport) {
    // window.open("https://i.imgur.com/PEEY4jc.png", "_blank")
    router.push({
      name: "EditCommisionReportDetail",
      params: {
        id: row.id
      }
    })
  }
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
</style>
