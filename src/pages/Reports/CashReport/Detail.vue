<template>
  <SubPage :action-label-i18n-key="reportTime" :custom-back-func="onBackTo" class="q-mt-xl" />
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-export="onExport">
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
              <q-td key="agent_id" :props="props" class="text-blue cursor-pointer" @click="goMemberDetail(props.row)">
                {{ props.row.agent_id }}
              </q-td>
              <q-td key="agent_code" :props="props">
                {{ props.row.agent_code }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="deposit" :props="props">
                {{ props.row.deposit }}
              </q-td>
              <q-td key="withdraw" :props="props">
                {{ props.row.withdraw }}
              </q-td>
              <q-td key="profit" :props="props">
                {{ props.row.profit }}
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
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { computed, reactive, onMounted, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"
  import {
    getGeneralAgentCashReportDetail,
    getAgentCashReportDetail,
    getGeneralAgentCashReportAgentExport,
    getAgentCashReportAgentExport
  } from "@/api/report"
  import type { GetCashReportDetail } from "@/api/request.type"
  import type { cashReportItemDetail } from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useSearch } from "@/hook/useSearch"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useEnv } from "src/hook/useEnv"

  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useExport: true
  })
  const tableData = ref([])
  const totalSize = ref(0)
  const tableTotal = ref(0)
  const isSuccess = ref(false)
  const {
    search: generalAgentSearch,
    tableData: generalAgentTableData,
    totalSize: generalAgentTotalSize,
    tableTotal: generalAgentTableTotal,
    isSuccess: generalAgentIsSuccess
  } = useSearch(getGeneralAgentCashReportDetail)
  const {
    search: agentSearch,
    tableData: agentTableData,
    totalSize: agentTotalSize,
    tableTotal: agentTableTotal,
    isSuccess: agentIsSuccess
  } = useSearch(getAgentCashReportDetail)

  const reportTime = computed(() => route.params.date as string)

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "agent_id",
      label: t("table_header.agent_ID"),
      field: "agent_id",
      sortable: true,
      align: "center"
    },
    {
      name: "agent_code",
      label: t("table_header.agent_name"),
      field: "agent_code",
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
      name: "deposit",
      label: t("table_header.deposit_amount"),
      field: "deposit",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "deposit"
    },
    {
      name: "withdraw",
      label: t("table_header.withdrawal_amount"),
      field: "withdraw",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "withdraw"
    },
    {
      name: "profit",
      label: t("table_header.total_amount"),
      field: "profit",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total"
    }
  ])

  const handleSearchApi = async (params: GetCashReportDetail) => {
    if (appMode === "agent") {
      await agentSearch(params)
      tableData.value = agentTableData.value
      totalSize.value = agentTotalSize.value
      tableTotal.value = agentTableTotal.value
      isSuccess.value = agentIsSuccess.value
    }
    if (appMode === "generalAgent") {
      await generalAgentSearch(params)
      tableData.value = generalAgentTableData.value
      totalSize.value = generalAgentTotalSize.value
      tableTotal.value = generalAgentTableTotal.value
      isSuccess.value = generalAgentIsSuccess.value
    }
    // 尚缺 admin api 待補
    if (appMode === "admin") {
      console.log("admin")
    }
  }
  const handleExportApi = async (params: GetCashReportDetail) => {
    if (appMode === "agent") {
      const response = getAgentCashReportAgentExport(params)
      return response
    }
    if (appMode === "generalAgent") {
      const response = await getGeneralAgentCashReportAgentExport(params)
      return response
    }
    // 尚缺 admin api 待補
    if (appMode === "admin") {
      console.log("admin")
    }
  }
  onMounted(() => {
    Promise.all([handleSearchApi(route.params)])
      .then(() => {
        if (!isSuccess.value) {
          return
        }
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  function goBack() {
    router.back()
  }

  // 匯出
  const onExport = async () => {
    try {
      const response = await handleExportApi(route.params)
      const blob = await new Blob([response as any], { type: "application/octet-stream" })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = "export_cash_report.xlsx"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error("Export request error:", error)
    }
  }
  const goMemberDetail = async (item: cashReportItemDetail) => {
    if (appMode === "generalAgent") {
      router.push({
        name: "CashReportMemberDetail",
        params: {
          currencyId: item.currency_id,
          memberId: item.member_id
        }
      })
    }
  }
  function onBackTo() {
    router.push({
      name: "CashReportList"
    })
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
  ::v-deep(.custom-hide) {
    display: none;
  }
</style>
