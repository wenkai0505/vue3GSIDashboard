<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template v-slot:mainContent>
        <div class="row q-mb-md justify-end">
          <q-btn
            v-if="!isAdminMode && permission.export"
            class="btns q-ml-xs btn-export ml-auto"
            :loading="Loading"
            @click="() => onExport(catchQueryForm)"
          >
            <q-icon size="xs" name="archive" />
            {{ $t("btn.export") }}
          </q-btn>
        </div>
        <div :style="{ height: tableHeight }" class="table-container">
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="tableData"
            :columns="tableColumn"
            table-header-class="bg-success"
            row-key="id"
            class="sticky-header-table"
          >
            <template v-slot:header="props">
              <table-header-sort
                :columns="props.cols"
                :orderType="orderType"
                :sortType="sortType"
                :show-sort-icon="!!catchQueryForm?.currency"
                @sort-update="handleSortClick"
              />
            </template>

            <template #body="props">
              <q-tr>
                <q-td key="member_account" :props="props" class="text-blue cursor-pointer" @click="onAction(props.row)">
                  {{ props.row.member_account }}
                </q-td>
                <q-td key="currency" :props="props">
                  {{ props.row.currency || $t("common.unknow") }}
                </q-td>
                <q-td key="wallet_type" :props="props">
                  {{ $t(BONUS_WALLET_TYPE.I18nKeys[props.row.wallet_type as BONUS_WALLET_TYPE.Enums]) }}
                </q-td>
                <q-td key="bet_count" :props="props">
                  {{ moneyFormat(props.row.bet_count, 2) }}
                </q-td>
                <q-td key="win_count" :props="props">
                  {{ moneyFormat(props.row.win_count, 2) }}
                </q-td>
                <q-td key="bet_amount" :props="props">
                  {{ moneyFormat(props.row.bet_amount, 2) }}
                </q-td>
                <q-td key="valid_bet_amount" :props="props">
                  {{ moneyFormat(props.row.valid_bet_amount, 2) }}
                </q-td>
                <q-td key="payout" :props="props">
                  {{ moneyFormat(props.row.payout, 2) }}
                </q-td>
                <q-td key="profit" :props="props">
                  {{ moneyFormat(props.row.profit, 2) }}
                </q-td>
                <q-td key="profit_rate" :props="props"> {{ moneyFormat(props.row.profit_rate, 2) }}% </q-td>
                <q-td key="bonus" :props="props">
                  {{ moneyFormat(props.row.bonus, 2) }}
                </q-td>
              </q-tr>
            </template>
            <!-- 查無資料 -->
            <template #no-data>
              <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
            </template>

            <!-- 本頁總計/搜尋結果總計 -->
            <template #bottom-row="props">
              <table-total-comp
                v-if="tableData.length"
                :columns="props.cols"
                :table-data="tableData"
                :total-data="tableTotal"
                :sub-total-data="tableSubTotal"
              />
            </template>
          </q-table>
        </div>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps, Notify } from "quasar"
  import { computed, reactive, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { getMemberBetReportList, getMemberBetReportExport } from "@/api/report"
  import type * as Resquest from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { usePermission } from "@/hook/usePermission"
  import { useWalletBouns } from "@/hook/useWalletBouns"
  import { BONUS_WALLET_TYPE } from "@/utils/constants"
  import { useExport } from "@/hook/useExport"
  import { useTableSort } from "@/hook/useTableSort"
  import { useEnv } from "src/hook/useEnv"
  import TableHeaderSort from "@/components/tables/TableHeaderSort.vue"
  import { useUserInfo } from "@/hook/useUserInfo"

  const { permission } = usePermission()
  const { walletSwitch } = useWalletBouns()
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const { orderType, sortType, handleSort, resetSort } = useTableSort()
  const { isAnibetAgent } = useUserInfo()

  const { isAdminMode, isGeneralAgentMode } = useEnv()
  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      useMemberAccount: true,
      useCurrency: true,
      useDatePicker: true,
      useTimePicker: true,
      useMemberTag: true,
      useExcludeMemberTag: true,
      useRecommender: true,
      useExport: permission.value.export
    }

    if (Object.keys(walletSwitch.value).length !== 0 || walletSwitch.value) {
      baseConfig.useWalletType = true
    }
    return baseConfig
  })

  const { search, tableData, totalSize, tableTotal, tableSubTotal, spinShow } = useSearch(getMemberBetReportList)

  const { moneyFormat } = useCommon()

  let catchQueryForm: Resquest.GetMemberBetReportList
  async function onSubmit(queryForm: Resquest.GetMemberBetReportList) {
    catchQueryForm = queryForm

    if (!catchQueryForm.currency && orderType.value) {
      resetSort()
    }

    catchQueryForm.order_type = orderType.value
    catchQueryForm.sort_type = sortType.value
    await search(catchQueryForm)
  }

  function handleSortClick(field: string) {
    if (spinShow.value) return

    handleSort(field)
    onSubmit(catchQueryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => {
    const { currency } = route.query
    const baseColumns: CustomQTableProps["columns"] = [
      {
        name: "member_account",
        label: t("table_header.member_account"),
        field: "member_account",
        sortable: false,
        align: "center",
        useSubTotalColumn: false
      },
      {
        name: "currency",
        label: t("table_header.currency"),
        field: "currency",
        sortable: false,
        align: "center",
        useSubTotalColumn: false
      },
      {
        name: "wallet_type",
        label: t("table_header.wallet_type"),
        field: "wallet_type",
        sortable: false,
        align: "center"
      },
      {
        name: "bet_count",
        label: t("table_header.order_amount"),
        field: "bet_count",
        sortable: false,
        align: "center",
        useSubTotalColumn: true,
        subTotalColumn: "bet_count",
        totalColumn: "bet_count"
      },
      {
        name: "win_count",
        label: t("table_header.jackpot_amount"),
        field: "win_count",
        sortable: false,
        align: "center",
        useSubTotalColumn: true,
        subTotalColumn: "win_count",
        totalColumn: "win_count"
      },
      {
        name: "bet_amount",
        label: t("table_header.bet_amount"),
        field: "bet_amount",
        sortable: false,
        align: "center",
        useSubTotalColumn: currency ? true : false,
        subTotalColumn: currency ? "bet_amount" : "",
        totalColumn: currency ? "bet_amount" : ""
      },
      {
        name: "valid_bet_amount",
        label: t("table_header.valid_bet"),
        field: "valid_bet_amount",
        sortable: false,
        align: "center",
        useSubTotalColumn: currency ? true : false,
        subTotalColumn: currency ? "valid_bet_amount" : "",
        totalColumn: currency ? "valid_bet_amount" : ""
      },
      {
        name: "payout",
        label: t("table_header.payout"),
        field: "payout",
        sortable: false,
        align: "center",
        useSubTotalColumn: currency ? true : false,
        subTotalColumn: currency ? "payout" : "",
        totalColumn: currency ? "payout" : ""
      },
      {
        name: "profit",
        label: isAnibetAgent.value ? t("table_header.ggr_amount") : t("table_header.winlose"),
        field: "profit",
        sortable: true,
        align: "center",
        useSubTotalColumn: currency ? true : false,
        subTotalColumn: currency ? "profit" : "",
        totalColumn: currency ? "profit" : ""
      },
      {
        name: "profit_rate",
        label: isAnibetAgent.value ? t("table_header.ggr_ratio") : t("table_header.winrate_count"),
        field: "profit_rate",
        sortable: false,
        align: "center",
        useSubTotalColumn: currency ? true : false,
        subTotalColumn: currency ? "profit_rate" : "",
        totalColumn: currency ? "profit_rate" : "",
        appendStringI18nKey: "%"
      },
      {
        name: "bonus",
        label: t("table_header.event_amount"),
        field: "bonus",
        sortable: false,
        align: "center",
        useSubTotalColumn: currency ? true : false,
        subTotalColumn: currency ? "bonus" : "",
        totalColumn: currency ? "bonus" : ""
      }
    ]

    return walletSwitch.value ? baseColumns : baseColumns.filter((column) => column.name !== "wallet_type")
  })

  function onAction(row: Response.MemberBetReportItem) {
    const { start, end } = route.query
    const memberAccount = row.member_account
    const currency = row.currency_id
    router.push({
      name: "BetRecord",
      query: {
        start,
        end,
        memberAccount,
        currency
      }
    })
  }

  const { getExportPath } = useExport()
  const Loading = ref(false)
  const onExport = async (params: Resquest.GetMemberBetReportList) => {
    Loading.value = true
    const { search, status, tableData } = useSearch(getMemberBetReportExport)
    await search(params)
    if (status.value) {
      getExportPath(tableData.value.export_uuid)
    }
    Loading.value = false
  }
  const tableHeight = computed(() => {
    const rowHeight = 48
    const headerHeight = 40
    const maxHeight = 600
    const rowCount = tableData.value.length
    if (rowCount === 0 || rowCount <= 10) {
      return "auto"
    }

    const contentHeight = rowCount * rowHeight + headerHeight
    return `${Math.min(contentHeight, maxHeight)}px`
  })
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }

  ::v-deep(.q-table__sort-icon) {
    opacity: 1;
  }

  :deep(.table-total) {
    &.q-tr {
      background-color: #fff9e8 !important;
    }
  }
</style>
