<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="file_upload" />
          </q-btn>

          <q-btn outline color="amber-9" class="q-ml-md" @click="onDeposit">
            {{ $t("btn.manual_deposit") }}
            <q-icon class="q-ml-xs" size="xs" name="savings" />
          </q-btn>

          <q-btn outline color="pink-6" class="q-ml-md" @click="onWithdraw">
            {{ $t("btn.manual_withdraw") }}
            <q-icon class="q-ml-xs" size="xs" name="money_off" />
          </q-btn>
        </div>

        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!-- 單號 -->
              <q-td key="order_number" :props="props">
                {{ props.row.order_number }}
              </q-td>

              <!-- 異動時間 -->
              <q-td key="update_time" :props="props">
                {{ genTimeFormat(props.row.update_time) }}
              </q-td>

              <!-- 會員帳號 -->
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>

              <!-- 調整類型 -->
              <q-td key="modify_type" :props="props">
                {{ $t(QUOTA_TYPE.I18nKeys[props.row.modify_type] || "common.unknow") }}
              </q-td>

              <!-- 幣別 -->
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>

              <!-- 異動原因 -->
              <q-td key="modify_reason" :props="props">
                {{ $t(QUOTA_MODIFY_REASON.I18nKeys[props.row.modify_reason] || "common.unknow") }}
              </q-td>

              <!-- 異動金額 -->
              <q-td key="modify_amount" :props="props">
                {{ moneyFormat(props.row.modify_amount) }}
              </q-td>

              <!-- 稽核 -->
              <q-td key="check_amount" :props="props">
                {{ moneyFormat(props.row.check_amount) }}
              </q-td>

              <!-- 操作人 -->
              <q-td key="operator" :props="props">
                {{ props.row.operator }}
              </q-td>

              <!-- 備註 -->
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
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
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { QUOTA_TYPE, QUOTA_MODIFY_REASON } from "@/utils/constants"
  import { getMemberQuota } from "@/api/member"
  import type { GetMemberQuota } from "@/api/request.type"
  import type { MemberQuotaItem } from "@/api/response.type"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useQuotaType: true,
    useCurrency: true,
    useQuotaModifyReason: true,
    useOrderNumber: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.modify_time"
  })

  const { search, tableData, totalSize } = useSearch(getMemberQuota)
  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberQuota) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "order_number",
      label: t("table_header.order_number"),
      field: "order_number",
      sortable: false,
      align: "center"
    },
    {
      name: "update_time",
      label: t("table_header.modify_time"),
      field: "update_time",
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
      name: "modify_type",
      label: t("table_header.modify_type"),
      field: "modify_type",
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
      name: "modify_reason",
      label: t("table_header.modify_reason"),
      field: "modify_reason",
      sortable: false,
      align: "center"
    },
    {
      name: "modify_amount",
      label: t("table_header.modify_amount"),
      field: "modify_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "check_amount",
      label: t("table_header.check_amount"),
      field: "check_amount",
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
      name: "remark",
      label: t("table_header.remark"),
      field: "remark",
      sortable: false,
      align: "center"
    }
  ])

  const { isOpen } = useDialog()

  function onExport() {
    console.log("export")
  }

  function onDeposit() {
    console.log("deposit")
  }

  function onWithdraw() {
    console.log("withdraw")
  }
</script>
