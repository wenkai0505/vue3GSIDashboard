<template>
  <SubPage :action-label-i18n-key="message" class="q-mt-xl" />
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
              <q-td key="agent_id" :props="props">
                {{ props.row.agent_id }}
              </q-td>
              <q-td key="agent_name" :props="props">
                {{ props.row.agent_name }}
              </q-td>
              <q-td key="bet_people_count" :props="props">
                {{ props.row.bet_people_count }}
              </q-td>
              <q-td key="order_amount" :props="props">
                {{ moneyFormat(props.row.order_amount, 2) }}
              </q-td>
              <q-td key="jackpot_amount" :props="props">
                {{ moneyFormat(props.row.jackpot_amount, 2) }}
              </q-td>
              <q-td key="bet_amount" :props="props">
                {{ moneyFormat(props.row.bet_amount, 2) }}
              </q-td>
              <q-td key="valid_bet_amount" :props="props">
                {{ moneyFormat(props.row.valid_bet_amount, 2) }}
              </q-td>
              <q-td key="winlose_amount" :props="props">
                {{ moneyFormat(props.row.winlose_amount, 2) }}
              </q-td>
              <q-td key="winrate_count" :props="props">
                {{ moneyFormat(props.row.winrate_count, 2) }}
              </q-td>
              <q-td key="event_amount" :props="props">
                {{ moneyFormat(props.row.event_amount, 2) }}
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
              :total-data="tableTotal"
            />
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"
  import { getProductBetReportDetail } from "@/api/report"
  import type { GetProductBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useSearch } from "@/hook/useSearch"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useCommon } from "@/hook/useCommon"

  const { t } = useI18n()
  const route = useRoute()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true
  })

  const { search, tableData, totalSize, tableTotal, message } = useSearch(getProductBetReportDetail)

  const { moneyFormat } = useCommon()

  const reportId = computed(() => parseInt(route.params.id as string))

  async function onSubmit(queryForm: GetProductBetReportList) {
    queryForm.id = reportId.value
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "agent_id",
      label: t("table_header.master_agent_ID"),
      field: "agent_id",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "agent_name",
      label: t("table_header.agent_name"),
      field: "agent_name",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "bet_people_count",
      label: t("table_header.bet_quantity"),
      field: "bet_people_count",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_bet_people_count"
    },
    {
      name: "order_amount",
      label: t("table_header.order_amount"),
      field: "order_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_order_amount"
    },
    {
      name: "jackpot_amount",
      label: t("table_header.jackpot_amount"),
      field: "jackpot_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_jackpot_amount"
    },
    {
      name: "bet_amount",
      label: t("table_header.bet_amount"),
      field: "bet_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "valid_bet_amount",
      label: t("table_header.valid_bet"),
      field: "valid_bet_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "winlose_amount",
      label: t("table_header.winlose_amount"),
      field: "winlose_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "winrate_count",
      label: t("table_header.winrate_count"),
      field: "winrate_count",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "event_amount",
      label: t("table_header.event_amount"),
      field: "event_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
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
  ::v-deep(.q-table__sort-icon) {
    opacity: 1;
  }
  ::v-deep(.custom-hide) {
    display: none;
  }
</style>
