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
              <q-td key="rebate_level" :props="props">
                {{ props.row.rebate_level }}
              </q-td>
              <q-td key="settlement_date" :props="props">
                {{ props.row.MYR }}
              </q-td>
              <q-td key="MYR" :props="props">
                {{ props.row.MYR }}
              </q-td>
              <q-td key="USD" :props="props">
                {{ props.row.USD }}
              </q-td>
              <q-td key="THB" :props="props">
                {{ props.row.THB }}
              </q-td>
              <q-td key="BRL" :props="props">
                {{ props.row.BRL }}
              </q-td>
              <q-td key="VND" :props="props">
                {{ props.row.VND }}
              </q-td>
              <q-td key="RMB" :props="props">
                {{ props.row.RMB }}
              </q-td>
              <q-td key="JPN" :props="props">
                {{ props.row.JPN }}
              </q-td>
              <q-td key="PHP" :props="props">
                {{ props.row.PHP }}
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
  import { CustomQTableProps } from "quasar"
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

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "rebate_level",
      label: t("table_header.commission_name"),
      field: "rebate_level",
      sortable: false,
      align: "center"
    },
    {
      name: "settlement_date",
      label: t("table_header.settlement_date"),
      field: "settlement_date",
      sortable: false,
      align: "center",
      totalColumn: "total_MYR"
    },
    {
      name: "MYR",
      label: t("table_header.settlement_scope"),
      field: "MYR",
      sortable: false,
      align: "center",
      totalColumn: "total_MYR"
    },
    {
      name: "USD",
      label: t("table_header.settle_cycle"),
      field: "USD",
      sortable: false,
      align: "center",
      totalColumn: "total_USD"
    },
    {
      name: "THB",
      label: t("table_header.reward_count"),
      field: "THB",
      sortable: false,
      align: "center",
      totalColumn: "total_THB"
    },
    {
      name: "actions",
      label: t("table_header.function"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])
  function onAction(row: AgentMemberCommissionReviewDetailsItem) {
    router.push({
      name: "AgentMemberCommissioDetailDetail",
      params: {
        id: row.rebate_level
      }
    })
  }

  function onExport() {
    console.log("onExport")
  }
</script>
