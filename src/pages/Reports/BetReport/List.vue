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
          hide-no-data
        >
          <template #body="props">
            <q-tr v-if="tableData.length">
              <q-td key="product" :props="props" class="text-blue cursor-pointer" @click="onAction(props.row)">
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

            <!-- 查無資料 -->
            <q-tr v-else>
              <q-td colspan="99">
                <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
              </q-td>
            </q-tr>
          </template>

          <!-- 本頁總計/搜尋結果總計 -->
          <template #bottom-row="props">
            <table-total-comp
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
  import { CustomQTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getBetReportList } from "@/api/report"
  import type { GetBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { useRouter } from "vue-router"

  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useProduct: true,
    useDatePicker: true
  })

  const { search, tableData, totalSize, tableSubTotal, tableTotal } = useSearch(getBetReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetBetReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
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
      subTotalColumn: "bet_count",
      totalColumn: "bet_count"
    },
    {
      name: "order_amount",
      label: t("table_header.order_amount"),
      field: "order_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "bet_amount",
      totalColumn: "bet_amount"
    },
    {
      name: "jackpot_amount",
      label: t("table_header.jackpot_amount"),
      field: "jackpot_amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "profit",
      totalColumn: "profit"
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

  function onAction(row: GetBetReportList) {
    router.push({
      name: "BetReportDetail",
      params: {
        id: row.currency
      }
    })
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

  ::v-deep(.q-table__sort-icon) {
    opacity: 1;
  }
</style>
