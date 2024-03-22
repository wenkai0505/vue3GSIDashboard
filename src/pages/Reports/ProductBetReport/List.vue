<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit" @query-export="onExport">
      <template v-slot:mainContent>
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
              <q-td key="product_id" :props="props" class="text-blue cursor-pointer" @click="onAction(props.row)">
                {{ $t(GAME_TYPE.I18nKeys[props.row.product_id as GAME_TYPE.Enums] || $t("common.unknow")) }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency || $t("common.unknow") }}
              </q-td>
              <q-td key="player_count" :props="props">
                {{ props.row.player_count }}
              </q-td>
              <q-td key="order_amount" :props="props">
                {{ moneyFormat(props.row.order_amount, 2) }}
              </q-td>
              <q-td key="jackpot_amount" :props="props">
                {{ moneyFormat(props.row.jackpot_amount, 2) }}
              </q-td>
              <q-td key="bet_amount" :props="props">
                {{ moneyFormat(props.row.bet_amount, 2) }}
              </q-td>
              <q-td key="valid_bet_amount" :props="props">
                {{ moneyFormat(props.row.valid_bet_amount, 2) }}
              </q-td>
              <q-td key="winlose_amount" :props="props">
                {{ moneyFormat(props.row.winlose_amount, 2) }}
              </q-td>
              <q-td key="winrate_count" :props="props">
                {{ moneyFormat(props.row.winrate_count, 2) }}
              </q-td>
              <q-td key="event_amount" :props="props">
                {{ moneyFormat(props.row.event_amount, 2) }}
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
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { getProductBetReportList, getProductBetReportExport } from "@/api/report"
  import type { GetProductBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useEnv } from "src/hook/useEnv"
  import { GAME_TYPE } from "@/utils/constants"

  const { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      useCurrency: true,
      useGameType: true,
      useGameCode: true,
      useDatePicker: true,
      useExport: true
    }
    // 區分環境
    if (appMode === "generalAgent") {
      baseConfig.useAgentAccount = true
    }
    if (appMode === "admin") {
      baseConfig.useAdminAgentAccount = true
    }
    return baseConfig
  })

  const { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(getProductBetReportList)

  const { moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetProductBetReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "product_id",
      label: t("table_header.product"),
      field: "product_id",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "player_count",
      label: t("table_header.bet_quantity"),
      field: "player_count",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "player_count",
      totalColumn: "player_count"
    },
    {
      name: "order_amount",
      label: t("table_header.order_amount"),
      field: "order_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "bet_count",
      totalColumn: "bet_count"
    },
    {
      name: "jackpot_amount",
      label: t("table_header.jackpot_amount"),
      field: "jackpot_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "win_count",
      totalColumn: "win_count"
    },
    {
      name: "bet_amount",
      label: t("table_header.bet_amount"),
      field: "bet_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "valid_bet_amount",
      label: t("table_header.valid_bet"),
      field: "valid_bet_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "winlose_amount",
      label: t("table_header.winlose_amount"),
      field: "winlose_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "winrate_count",
      label: t("table_header.winrate_count"),
      field: "winrate_count",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "event_amount",
      label: t("table_header.event_amount"),
      field: "event_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    }
  ])
  function onAction(row: GetProductBetReportList) {
    const { start, end, currency } = route.query

    router.push({
      name: "ProductBetReportDetail",
      params: {
        productId: row.product_id,
        currencyId: row.currency_id
      },
      query: {
        start,
        end,
        currency_title: row.currency
      }
    })
  }
  // 匯出
  const onExport = async (params: GetProductBetReportList) => {
    try {
      const response = await getProductBetReportExport(params)

      const blob = await new Blob([response as any], { type: "application/octet-stream" })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = "export_cash_report.xlsx"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error(error)
    }
  }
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
</style>
