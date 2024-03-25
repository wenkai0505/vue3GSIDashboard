<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit" @query-export="onExport">
      <template #mainContent>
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
              <q-td key="master_id" :props="props">
                {{ props.row.master_id }}
              </q-td>
              <q-td key="master_code" :props="props">
                {{ props.row.master_code }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(props.row.currency || "common.unknow") }}
              </q-td>
              <q-td key="player_count" :props="props">
                {{ props.row.player_count }}
              </q-td>
              <q-td key="bet_count" :props="props">
                {{ moneyFormat(props.row.bet_count, 2) }}
              </q-td>
              <q-td key="win_count" :props="props">
                {{ moneyFormat(props.row.win_count, 2) }}
              </q-td>
              <q-td key="bet_amount" :props="props">
                {{ moneyFormat(props.row.bet_amount, 2) }}
              </q-td>
              <q-td key="valid_bet_amount" :props="props">
                {{ moneyFormat(props.row.valid_bet_amount, 2) }}
              </q-td>
              <q-td key="profit" :props="props">
                {{ moneyFormat(props.row.profit, 2) }}
              </q-td>
              <q-td key="profit_rate" :props="props"> {{ moneyFormat(props.row.profit_rate, 2) }}% </q-td>
              <q-td key="bonus" :props="props">
                {{ moneyFormat(props.row.bonus, 2) }}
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
              :sub-total-data="tableSubTotal"
              :total-data="tableTotal"
            />
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { getMasterAgentBetReportList } from "@/api/report"
  import { MasterAgentBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { QTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useAdminAgentAccount: true,
    useCurrency: true,
    useGameType: true,
    useGameCode: true,
    useDatePicker: true,
    // 目前報表只有結算時間 暫時隱藏選項
    // useDateType: true,
    // 目前沒有功能暫時隱藏
    useExport: false
  })

  const { moneyFormat } = useCommon()
  const { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(getMasterAgentBetReportList)

  async function onSubmit(queryForm: MasterAgentBetReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "master_id",
      label: "總代帳號",
      field: "master_agent_account",
      sortable: false,
      align: "center"
    },
    {
      name: "master_code",
      label: "總代名稱",
      field: "master_agent_name",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: "幣別",
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "player_count",
      label: "下注人數",
      field: "bet_people_count",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "bet_count",
      totalColumn: "bet_count"
    },
    {
      name: "bet_count",
      label: "單量",
      field: "quantity_count",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "player_count",
      totalColumn: "player_count"
    },
    {
      name: "win_count",
      label: "中獎數",
      field: "jackpot_count",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "win_count",
      totalColumn: "win_count"
    },
    {
      name: "bet_amount",
      label: "投注金額",
      field: "bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bet_amount",
      label: "有效投注",
      field: "valid_bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "profit",
      label: "盈虧",
      field: "winlose_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "profit_rate",
      label: "盈虧比",
      field: "winrate_count",
      sortable: false,
      align: "center"
    },
    {
      name: "bonus",
      label: "活動獎金",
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
</style>
