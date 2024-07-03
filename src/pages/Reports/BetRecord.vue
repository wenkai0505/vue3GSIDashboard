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
              <q-td key="code" :props="props">
                {{ props.row.code }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="created_at" :props="props">
                {{ genTimeFormat(props.row.created_at) }}
              </q-td>
              <q-td key="settled_at" :props="props">
                {{ genTimeFormat(props.row.settled_at) }}
              </q-td>
              <q-td key="status_title" :props="props">
                <!-- {{ $t(SETTLEMENT_TYPE.I18nKeys[props.row.status]) }} -->
                {{ props.row.status_title }}
              </q-td>
              <q-td key="currency_id" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency_id as CURRENCY_TYPE.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="product_title" :props="props">
                {{ props.row.product_title }}
              </q-td>
              <q-td key="game_title" :props="props">
                {{ props.row.game_title }}
              </q-td>
              <q-td key="bet_amount" :props="props">
                {{ moneyFormat(props.row.bet_amount) }}
              </q-td>
              <q-td key="valid_bet_amount" :props="props">
                {{ moneyFormat(props.row.valid_bet_amount) }}
              </q-td>
              <q-td key="profit" :props="props">
                {{ moneyFormat(props.row.profit) }}
              </q-td>
              <q-td key="profit_rate" :props="props">
                {{ moneyFormat((parseInt(props.row.profit) / parseInt(props.row.valid_bet_amount)) * 100 * -1, 2) }}%
              </q-td>
              <q-td key="event_amount" :props="props">
                {{ props.row.event_amount || "-" }}
              </q-td>
              <!-- <q-td key="detail" :props="props">
                <q-btn color="primary" @click="handleDetails()">
                  <span>{{ $t("common.detail") }}</span>
                </q-btn>
              </q-td> -->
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
              :sub-total-data="tableSubTotal"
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

  import { getBetRecordList, getBetRecordListExport } from "@/api/report"
  import type { GetBetRecordList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE, SETTLEMENT_TYPE } from "@/utils/constants"
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    useExport: true,
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useOrderNumber: true,
    useMemberAccount: true,
    useGameType: true,
    useGameCode: true,
    useDatePicker: true,
    useTimePicker: true,
    useMultiBetReportDateType: true
  })

  const { search, tableData, totalSize, tableSubTotal, tableTotal } = useSearch(getBetRecordList)

  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetBetRecordList) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "code",
      label: t("table_header.bet_number"),
      field: "code",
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
      name: "created_at",
      label: t("table_header.bet_date"),
      field: "created_at",
      sortable: false,
      align: "center"
    },
    {
      name: "settled_at",
      label: t("table_header.end_date"),
      field: "settled_at",
      sortable: false,
      align: "center"
    },
    {
      name: "status_title",
      label: t("table_header.status"),
      field: "status_title",
      sortable: false,
      align: "center"
    },
    {
      name: "currency_id",
      label: t("table_header.currency"),
      field: "currency_id",
      sortable: false,
      align: "center"
    },
    {
      name: "product_title",
      label: t("table_header.product"),
      field: "product_title",
      sortable: false,
      align: "center"
    },
    {
      name: "game_title",
      label: t("table_header.game"),
      field: "game_title",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount",
      label: t("table_header.bet_amount"),
      field: "bet_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "bet_amount",
      subTotalColumn: "bet_amount"
    },
    {
      name: "valid_bet_amount",
      label: t("table_header.valid_bet"),
      field: "valid_bet_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "valid_bet_amount",
      subTotalColumn: "valid_bet_amount"
    },
    {
      name: "profit",
      label: t("table_header.winlose_amount"),
      field: "profit",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "profit",
      subTotalColumn: "profit"
    },
    {
      name: "profit_rate",
      label: t("table_header.winrate_count"),
      field: "profit_rate",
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
    // {
    //   name: "detail",
    //   label: t("table_header.detail"),
    //   field: "detail",
    //   sortable: false,
    //   align: "center"
    // }
  ])

  // TODO: 待確認如何實作點擊展示明細
  function handleDetails() {
    console.log("details")
  }
  const onExport = async (params: GetBetRecordList) => {
    try {
      const response = await getBetRecordListExport(params)
      const url = window.URL.createObjectURL(response as any)
      const link = document.createElement("a")
      link.href = url
      link.download = "export_product_report.xlsx"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error(error)
    }
  }
</script>
