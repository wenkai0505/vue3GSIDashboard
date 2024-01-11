<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start button-area">
      <q-btn icon-right="archive" class="icon" @click="onExport">
        <span>{{ $t("btn.export") }}</span>
      </q-btn>
    </div>
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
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
              <q-td key="deposit_number" :props="props">
                {{ props.row.deposit_number }}
              </q-td>
              <q-td key="agent_account" :props="props">
                {{ props.row.agent_account }}
              </q-td>
              <q-td key="agent_name" :props="props">
                {{ props.row.agent_name }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="date" :props="props">
                {{ props.row.date }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(REPORT_TYPE.CurrencyKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="payment_provider" :props="props">
                {{ props.row.payment_provider }}
              </q-td>
              <q-td key="fund_method" :props="props">
                {{ t(REPORT_TYPE.WalletKeys[props.row.fund_method] || "common.unknow") }}
              </q-td>
              <q-td key="deposit_amount" :props="props">
                {{ props.row.deposit_amount }}
              </q-td>
              <q-td key="deposit_currency" :props="props">
                {{ props.row.deposit_currency }}
              </q-td>
              <q-td key="expense_deductions" :props="props">
                {{ props.row.expense_deductions }}
              </q-td>
              <q-td key="discount" :props="props">
                {{ props.row.discount }}
              </q-td>
              <q-td key="audit" :props="props">
                {{ props.row.audit }}
              </q-td>
              <q-td key="actual_deposit" :props="props">
                {{ props.row.actual_deposit }}
              </q-td>
              <q-td key="save_status" :props="props">
                {{ props.row.save_status }}
              </q-td>
              <q-td key="approval_time" :props="props">
                {{ genTimeFormat(props.row.approval_time) }}
              </q-td>
            </q-tr>
          </template>
          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { QTableProps } from "quasar"
  import { reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getDepositReportList } from "@/api/report"
  import type { GetDepositReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { REPORT_TYPE } from "@/utils/constants"
  import { useDialog } from "src/hook/useDialog"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useMemberAccount: true,
    useCurrency: true,
    useTradeNumber: true,
    useDepositStatus: true
  })

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCurrency: true,
    useDepositNumber: true,
    useDepositStatus: true,
    useDatePicker: true,
    useDateType: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(getDepositReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetDepositReportList) {
    await search(queryForm)
  }

  const tableColumn: QTableProps["columns"] = [
    {
      name: "deposit_number",
      label: t("table_header.deposit_number"),
      field: "deposit_number",
      sortable: false,
      align: "center"
    },
    {
      name: "agent_account",
      label: t("table_header.agent_account"),
      field: "agent_account",
      sortable: false,
      align: "center"
    },
    {
      name: "agent_name",
      label: t("table_header.agent_name"),
      field: "agent_name",
      sortable: false,
      align: "center"
    },
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "date",
      label: t("table_header.application_time"),
      field: "date",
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
      name: "deposit_currency",
      label: t("table_header.deposit_currency"),
      field: "deposit_currency",
      sortable: false,
      align: "center"
    },
    {
      name: "expense_deductions",
      label: t("table_header.expense_deductions"),
      field: "expense_deductions",
      sortable: false,
      align: "center"
    },
    {
      name: "discount",
      label: t("table_header.discount"),
      field: "discount",
      sortable: false,
      align: "center"
    },
    {
      name: "audit",
      label: t("table_header.audit"),
      field: "audit",
      sortable: false,
      align: "center"
    },
    {
      name: "actual_deposit",
      label: t("table_header.actual_deposit"),
      field: "actual_deposit",
      sortable: false,
      align: "center"
    },
    {
      name: "save_status",
      label: t("table_header.save_status"),
      field: "save_status",
      sortable: false,
      align: "center"
    },
    {
      name: "approval_time",
      label: t("table_header.approval_time"),
      field: "approval_time",
      sortable: false,
      align: "center"
    }
  ]

  function onExport() {
    console.log("onExport")
  }
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
</style>
