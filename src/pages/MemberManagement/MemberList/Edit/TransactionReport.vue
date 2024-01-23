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
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency]) }}
              </q-td>
              <q-td key="motion" :props="props">
                {{ props.row.motion }}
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

  import { getMemberTransactionReport } from "@/api/member"
  import type { GetMemberTransactionReport } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE, WALLET_TYPE } from "@/utils/constants"
  import { useDialog } from "src/hook/useDialog"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()
  const router = useRouter()
  const isLoading = ref(false)
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useDateType: true,
    useGeneralAgentAccount: true,
    useAccountStatus: true,
    useStatus: true,
    useTransactionNumber: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(getMemberTransactionReport)
  console.log(tableTotal, "tableTotal")

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberTransactionReport) {
    await search(queryForm)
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
      totalColumn: "total_entry_exit"
    },
    {
      name: "total_deposits",
      label: t("table_header.total_deposit"),
      field: "total_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_entry_exit"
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
