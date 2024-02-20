<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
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
              <q-td key="account_flow_number" :props="props">
                {{ props.row.account_flow_number }}
              </q-td>
              <q-td key="member_account" :props="props">
                <q-btn
                  @click="onAction('member_account', props.row)"
                  flat
                  text
                  :ripple="false"
                  color="blue"
                  :label="props.row.member_account"
                />
              </q-td>
              <q-td key="account_flow_time" :props="props">
                {{ props.row.account_flow_time }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="account_flow_type" :props="props">
                {{ props.row.account_flow_type }}
              </q-td>
              <q-td key="account_flow_object" :props="props">
                <q-btn
                  @click="onAction('account_flow_object', props.row)"
                  flat
                  text
                  :ripple="false"
                  color="blue"
                  :label="props.row.account_flow_object.label"
                />
              </q-td>
              <q-td key="amount" :props="props">
                {{ props.row.amount }}
              </q-td>
              <q-td key="account_flow_before_amount" :props="props">
                {{ props.row.account_flow_before_amount }}
              </q-td>
              <q-td key="account_flow_after_amount" :props="props">
                {{ props.row.account_flow_after_amount }}
              </q-td>
              <q-td key="ip" :props="props">
                {{ props.row.ip }}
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
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getAccountFlowList } from "@/api/report"
  import type { GetDepositReportList } from "@/api/request.type"
  import type { accountFlowItem } from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { useRoute, useRouter } from "vue-router"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useDatePicker: true,
    useAccountFlowType: true,
    useCurrency: true,
    useIp: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(getAccountFlowList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetDepositReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "account_flow_number",
      label: t("table_header.account_flow_number"),
      field: "account_flow_number",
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
      name: "account_flow_time",
      label: t("table_header.account_flow_time"),
      field: "account_flow_time",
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
      name: "account_flow_type",
      label: t("table_header.account_flow_type"),
      field: "account_flow_type",
      sortable: false,
      align: "center"
    },
    {
      name: "account_flow_object",
      label: t("table_header.account_flow_object"),
      field: "account_flow_object",
      sortable: false,
      align: "center"
    },
    {
      name: "amount",
      label: t("table_header.amount"),
      field: "amount",
      sortable: false,
      align: "center"
    },
    {
      name: "account_flow_before_amount",
      label: t("table_header.account_flow_before_amount"),
      field: "account_flow_before_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "account_flow_after_amount",
      label: t("table_header.account_flow_after_amount"),
      field: "account_flow_after_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "ip",
      label: "IP",
      field: "ip",
      sortable: false,
      align: "center"
    }
  ])

  const router = useRouter()
  const route = useRoute()
  const onAction = (column: string, row: accountFlowItem) => {
    switch (column) {
      case "account_flow_object":
        router.push({
          name: "BetRecord",
          query: {
            orderNumber: row.account_flow_object.key_number
          }
        })
        break
      case "member_account":
        router.push({
          name: "MemberListEdit",
          params: {
            id: row.id
          }
        })
        break
    }
  }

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
