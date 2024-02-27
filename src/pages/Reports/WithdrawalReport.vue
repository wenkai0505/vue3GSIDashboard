<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template v-slot:mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="archive" />
          </q-btn>
        </div>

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
              <q-td key="withdrawal_number" :props="props">
                {{ props.row.withdrawal_number }}
              </q-td>
              <q-td key="master_agent_account" :props="props">
                {{ props.row.master_agent_account }}
              </q-td>
              <q-td key="master_agent_name" :props="props">
                {{ props.row.master_agent_name }}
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
              <q-td key="application_time" :props="props">
                {{ genTimeFormat(props.row.application_time) }}
              </q-td>
              <q-td key="fund_method" :props="props">
                {{ t(WALLET_TYPE.I18nKeys[props.row.fund_method] || "common.unknow") }}
              </q-td>
              <q-td key="payment_provider" :props="props">
                {{ props.row.payment_provider }}
              </q-td>
              <q-td key="fund_method" :props="props">
                {{ t(WALLET_TYPE.I18nKeys[props.row.fund_method] || "common.unknow") }}
              </q-td>
              <q-td key="withdrawal_currency" :props="props">
                {{ props.row.withdrawal_currency }}
              </q-td>
              <q-td key="deduct_amount" :props="props">
                {{ props.row.deduct_amount }}
              </q-td>
              <q-td key="discount" :props="props">
                {{ props.row.discount }}
              </q-td>
              <q-td key="actual_withdrawal" :props="props">
                {{ props.row.actual_withdrawal }}
              </q-td>
              <q-td key="save_withdrawal_status" :props="props">
                {{ props.row.save_withdrawal_status }}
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
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"

  import { getWithdrawalReportList } from "@/api/report"
  import type { GetWithdrawalReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { WALLET_TYPE } from "@/utils/constants"
  import { useDialog } from "src/hook/useDialog"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useFundMethod: true,
    useWithdrawNumber: true,
    useMemberAccount: true,
    useWithdrawStatus: true,
    useDatePicker: true,
    useDateType: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(getWithdrawalReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetWithdrawalReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "withdrawal_number",
      label: t("table_header.withdrawal_number"),
      field: "withdrawal_number",
      sortable: false,
      align: "center"
    },
    {
      name: "master_agent_account",
      label: t("table_header.master_agent_account"),
      field: "master_agent_account",
      sortable: false,
      align: "center"
    },
    {
      name: "master_agent_name",
      label: t("table_header.master_agent_name"),
      field: "master_agent_name",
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
      name: "withdrawal_currency",
      label: t("table_header.withdrawal_currency"),
      field: "withdrawal_currency",
      sortable: false,
      align: "center"
    },
    {
      name: "deduct_amount",
      label: t("table_header.deduct_amount"),
      field: "deduct_amount",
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
      name: "actual_withdrawal",
      label: t("table_header.actual_withdrawal"),
      field: "actual_withdrawal",
      sortable: false,
      align: "center"
    },
    {
      name: "save_withdrawal_status",
      label: t("table_header.save_withdrawal_status"),
      field: "save_withdrawal_status",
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
  ])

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
