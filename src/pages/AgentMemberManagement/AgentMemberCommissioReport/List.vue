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
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <q-td key="commission_event_name" :props="props">
                {{ props.row.commission_event_name }}
              </q-td>
              <q-td key="number_of_members_lower_level" :props="props">
                {{ props.row.number_of_members_lower_level }}
              </q-td>
              <q-td key="rebate_ratio" :props="props">
                {{ props.row.rebate_ratio }}
              </q-td>
              <q-td key="bet_amount_lower_level" :props="props">
                {{ props.row.bet_amount_lower_level }}
              </q-td>
              <q-td key="valid_bets_lower_level" :props="props">
                {{ props.row.valid_bets_lower_level }}
              </q-td>
              <q-td key="profit_and_loss_lower_level" :props="props">
                {{ props.row.profit_and_loss_lower_level }}
              </q-td>
              <q-td key="number_of_members_all" :props="props">
                {{ props.row.number_of_members_all }}
              </q-td>
              <q-td key="bet_amount_all" :props="props">
                {{ props.row.bet_amount_all }}
              </q-td>
              <q-td key="valid_bets_all" :props="props">
                {{ props.row.valid_bets_all }}
              </q-td>
              <q-td key="profit_and_loss_all" :props="props">
                {{ props.row.profit_and_loss_all }}
              </q-td>

              <!-- 明細 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="report" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.details") }}</q-tooltip>
                </q-btn>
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
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { GetAgentMemberCommissionReport } from "@/api/agentMemberManagements"
  import type { AgentMemberCommissionReviewDetailsItem } from "@/api/request.type"
  import tableTotalComp from "@/components/tableTotal/Index.vue"

  const { t } = useI18n()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCommissionName: true,
    useDatePicker: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(GetAgentMemberCommissionReport)

  async function onSubmit(queryForm: GetAgentMemberCommissionReport) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "commission_event_name",
      label: t("table_header.commission_event_name"),
      field: "commission_event_name",
      sortable: false,
      align: "center"
    },
    {
      name: "number_of_members_lower_level",
      label: t("table_header.number_of_members_lower_level"),
      field: "number_of_members_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "rebate_ratio",
      label: t("table_header.rebate_ratio"),
      field: "rebate_ratio",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount_lower_level",
      label: t("table_header.bet_amount_lower_level"),
      field: "bet_amount_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bets_lower_level",
      label: t("table_header.valid_bets_lower_level"),
      field: "valid_bets_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "profit_and_loss_lower_level",
      label: t("table_header.profit_and_loss_lower_level"),
      field: "profit_and_loss_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "number_of_members_all",
      label: t("table_header.number_of_members_all"),
      field: "number_of_members_all",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount_all",
      label: t("table_header.bet_amount_all"),
      field: "bet_amount_all",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bets_all",
      label: t("table_header.valid_bets_all"),
      field: "valid_bets_all",
      sortable: false,
      align: "center"
    },
    {
      name: "profit_and_loss_all",
      label: t("table_header.profit_and_loss_all"),
      field: "profit_and_loss_all",
      sortable: false,
      align: "center"
    }
  ])
  function onAction(row: AgentMemberCommissionReviewDetailsItem) {
    router.push({
      name: "AgentMemberCommissioReportDetail",
      params: {
        id: row.rebate_level
      }
    })
  }
</script>
