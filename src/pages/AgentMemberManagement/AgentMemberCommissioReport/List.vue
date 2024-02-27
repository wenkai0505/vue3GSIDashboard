<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start q-gutter-xs">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="file_upload" />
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
              <q-td key="rebate_level" :props="props">
                {{ props.row.rebate_level }}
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
    // usePagination: true,
    useMemberAccount: true,
    useName: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(GetAgentMemberCommissionReport)

  async function onSubmit(queryForm: GetAgentMemberCommissionReport) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "rebate_level",
      label: t("table_header.rebate_level"),
      field: "rebate_level",
      sortable: false,
      align: "center"
    },
    {
      name: "MYR",
      label: "MYR",
      field: "MYR",
      sortable: false,
      align: "center",
      totalColumn: "total_MYR"
    },
    {
      name: "USD",
      label: "USD",
      field: "USD",
      sortable: false,
      align: "center",
      totalColumn: "total_USD"
    },
    {
      name: "THB",
      label: "THB",
      field: "THB",
      sortable: false,
      align: "center",
      totalColumn: "total_THB"
    },
    {
      name: "BRL",
      label: "BRL",
      field: "BRL",
      sortable: false,
      align: "center",
      totalColumn: "total_BRL"
    },
    {
      name: "VND",
      label: "VND",
      field: "VND",
      sortable: false,
      align: "center",
      totalColumn: "total_VND"
    },
    {
      name: "RMB",
      label: "RMB",
      field: "RMB",
      sortable: false,
      align: "center",
      totalColumn: "total_RMB"
    },
    {
      name: "JPN",
      label: "JPN",
      field: "JPN",
      sortable: false,
      align: "center",
      totalColumn: "total_JPN"
    },
    {
      name: "PHP",
      label: "PHP",
      field: "PHP",
      sortable: false,
      align: "center",
      totalColumn: "total_PHP"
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
      name: "AgentMemberCommissioReportDetail",
      params: {
        id: row.rebate_level
      }
    })
  }

  function onExport() {
    console.log("onExport")
  }
</script>
