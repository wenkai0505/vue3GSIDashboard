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
              <q-td key="master_agent_account" :props="props">
                {{ props.row.master_agent_account }}
              </q-td>
              <q-td key="master_agent_name" :props="props">
                {{ props.row.master_agent_name }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="bet_people_count" :props="props">
                {{ props.row.bet_people_count }}
              </q-td>
              <q-td key="quantity_count" :props="props">
                {{ props.row.quantity_count }}
              </q-td>
              <q-td key="jackpot_count" :props="props">
                {{ props.row.jackpot_count }}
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
  import { GetMasterAgentBetReportList } from "@/api/report"
  import { MasterAgentBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { QTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import tableTotalComp from "@/components/tableTotal/Index.vue"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useAgent: true,
    useCurrency: true,
    useProductType: true,
    useProduct: true,
    useDatePicker: true,
    useDateType: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(GetMasterAgentBetReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: MasterAgentBetReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "master_agent_account",
      label: t("table_header.agent_account"),
      field: "master_agent_account",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "master_agent_name",
      label: t("table_header.agent_name"),
      field: "master_agent_name",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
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
      name: "quantity_count",
      label: t("table_header.order_amount"),
      field: "quantity_count",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_order_amount"
    },
    {
      name: "jackpot_count",
      label: t("table_header.jackpot_amount"),
      field: "jackpot_count",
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
</style>
