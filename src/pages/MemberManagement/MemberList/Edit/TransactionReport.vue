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
              <q-td key="deposit_and_withdrawal_number" :props="props">
                {{ props.row.deposit_and_withdrawal_number }}
              </q-td>
              <q-td key="application_time" :props="props">
                {{ genTimeFormat(props.row.application_time) }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="motion" :props="props">
                {{ $t(SERVICE_TYPE.I18nKeys[props.row.motion] || "common.unknow") }}
              </q-td>
              <q-td key="payment_provider" :props="props">
                {{ props.row.payment_provider }}
              </q-td>
              <q-td key="fund_method" :props="props">
                {{ t(WALLET_TYPE.I18nKeys[props.row.fund_method] || "common.unknow") }}
              </q-td>
              <q-td key="withdrawal_amounts" :props="props">
                {{ props.row.withdrawal_amounts }}
              </q-td>
              <q-td key="total_deposits" :props="props">
                {{ props.row.total_deposits }}
              </q-td>
              <q-td key="approval_time" :props="props">
                {{ genTimeFormat(props.row.approval_time) }}
              </q-td>
              <q-td key="auditors" :props="props">
                {{ props.row.auditors }}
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
              :sub-total-data="tableSubTotal"
              :total-data="tableTotal"
            />
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { getMemberTransactionReport } from "@/api/member"
  import type { GetMemberTransactionReport } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE, SERVICE_TYPE, WALLET_TYPE } from "@/utils/constants"
  import { CustomQTableProps } from "quasar"
  import { computed, reactive, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const isLoading = ref(false)
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useTradingActionType: true,
    usePaymentType: true,
    useDatePicker: true,
    useDateType: true,
    useTransactionNumber: true
  })

  const { search, tableData, totalSize, tableTotal, tableSubTotal, isSuccess } = useSearch(getMemberTransactionReport)

  console.log(tableTotal, "tableTotal")

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberTransactionReport) {
    const id = route.params.id as string
    await search({ ...queryForm, ...{ id: parseInt(id) } })
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "deposit_and_withdrawal_number",
      label: t("table_header.deposit_and_withdrawal_number"),
      field: "deposit_and_withdrawal_number",
      sortable: false,
      align: "center"
    },
    {
      name: "application_time",
      label: t("table_header.application_time"),
      field: "application_time",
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
      name: "motion",
      label: t("table_header.motion"),
      field: "motion",
      sortable: false,
      align: "center"
    },
    {
      name: "payment_provider",
      label: t("table_header.payment_provider"),
      field: "payment_provider",
      sortable: false,
      align: "center"
    },
    {
      name: "fund_method",
      label: t("table_header.fund_method"),
      field: "fund_method",
      sortable: false,
      align: "center"
    },
    {
      name: "withdrawal_amounts",
      label: t("table_header.withdrawal_amount"),
      field: "withdrawal_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_deposit_amount"
    },
    {
      name: "total_deposits",
      label: t("table_header.total_deposit"),
      field: "total_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_withdrawal_amount"
    },
    {
      name: "approval_time",
      label: t("table_header.approval_time"),
      field: "approval_time",
      sortable: false,
      align: "center"
    },
    {
      name: "auditors",
      label: t("table_header.auditors"),
      field: "auditors",
      sortable: false,
      align: "center"
    }
  ])

  // onMounted(() => {
  //   const id = route.params.id as string

  //   Promise.all([search({ id: parseInt(id) })])
  //     .then(() => {
  //       if (!isSuccess.value) {
  //         return
  //       }
  //     })
  //     .catch((e: any) => {
  //       // 取得資料失敗則踢回上一頁
  //       // goBack()
  //     })
  // })

  function goBack() {
    router.back()
  }

  function onCancel() {
    router.push({ name: "MemberList" })
  }
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
</style>
