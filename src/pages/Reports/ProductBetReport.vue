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
              <q-td key="product" :props="props">
                {{ props.row.product }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency || $t("common.unknow") }}
              </q-td>
              <q-td key="bet_people_count" :props="props">
                {{ props.row.bet_people_count }}
              </q-td>
              <q-td key="order_amount" :props="props">
                {{ props.row.order_amount }}
              </q-td>
              <q-td key="jackpot_amount" :props="props">
                {{ props.row.jackpot_amount }}
              </q-td>
              <q-td key="bet_amount" :props="props">
                {{ props.row.bet_amount }}
              </q-td>
              <q-td key="valid_bet_amount" :props="props">
                {{ props.row.valid_bet_amount }}
              </q-td>
              <q-td key="winlose_amount" :props="props">
                {{ props.row.winlose_amount }}
              </q-td>
              <q-td key="winrate_count" :props="props">
                {{ props.row.winrate_count }}
              </q-td>
              <q-td key="event_amount" :props="props">
                {{ props.row.event_amount }}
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
  import { QTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getProductBetReportList } from "@/api/report"
  import type { GetProductBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useCurrency: true,
    useGameCode: true,
    useGameType: true,
    useAgentAccount: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(getProductBetReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetProductBetReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "product",
      label: t("table_header.product"),
      field: "product",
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
      name: "bet_people_count",
      label: t("table_header.bet_quantity"),
      field: "bet_people_count",
      sortable: false,
      align: "center"
    },
    {
      name: "order_amount",
      label: t("table_header.order_amount"),
      field: "order_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "jackpot_amount",
      label: t("table_header.jackpot_amount"),
      field: "jackpot_count",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount",
      label: t("table_header.bet_amount"),
      field: "bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bet_amount",
      label: t("table_header.valid_bet"),
      field: "valid_bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "winlose_amount",
      label: t("table_header.winlose_amount"),
      field: "winlose_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "winrate_count",
      label: t("table_header.winrate_count"),
      field: "winrate_count",
      sortable: false,
      align: "center"
    },
    {
      name: "event_amount",
      label: t("table_header.event_amount"),
      field: "event_amount",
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

  :deep(.table-total) {
    &.q-tr {
      background-color: #FFF9E8 !important;
    }
  }
</style>
