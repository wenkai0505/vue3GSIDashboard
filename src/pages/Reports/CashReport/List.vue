<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit" @query-export="onExport">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          table-header-class="bg-success"
          row-key="date"
        >
          <template #body="props">
            <q-tr>
              <q-td key="date" :props="props" class="text-blue cursor-pointer" @click="goDetail(props.row)">
                {{ genTimeFormat(props.row.date, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="deposit" :props="props">
                {{ moneyFormat(props.row.deposit, 2) }}
              </q-td>
              <q-td key="withdraw" :props="props">
                {{ moneyFormat(props.row.withdraw, 2) }}
              </q-td>
              <q-td key="profit" :props="props">
                {{ moneyFormat(props.row.profit, 2) }}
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
  import { getCurrencyList } from "@/api/common"
  import { getCashReportList, getCashReportExport } from "@/api/report"
  import type { GetCashReportList } from "@/api/request.type"
  import type { cashReportItemDetail } from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useQueryStore } from "@/stores"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useEnv } from "src/hook/useEnv"
  const store = useQueryStore()

  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      useCurrency: true,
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
  const { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(getCashReportList)

  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetCashReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "date",
      label: t("table_header.date"),
      field: "date",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: true,
      align: "center"
    },
    {
      name: "deposit",
      label: t("table_header.deposit_amount"),
      field: "deposit",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "deposit",
      totalColumn: "deposit"
    },
    {
      name: "withdraw",
      label: t("table_header.withdrawal_amount"),
      field: "withdraw",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "withdraw",
      totalColumn: "withdraw"
    },
    {
      name: "profit",
      label: t("table_header.total_amount"),
      field: "profit",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "profit",
      totalColumn: "profit"
    }
  ])

  const goDetail = async (item: cashReportItemDetail) => {
    store.getCurrencyList()
    let currency_id = 0
    store.currencyList.forEach((currency, index) => {
      if (currency === item.currency) {
        currency_id = index + 1
      }
    })
    const { start, end } = route.query
    router.push({
      name: "CashReportDetail",
      params: {
        currencyId: currency_id,
        date: item.date
      },
      query: {
        start,
        end
      }
    })
  }
  // 匯出
  const onExport = async (params: GetCashReportList) => {
    try {
      const response = await getCashReportExport(params)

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
