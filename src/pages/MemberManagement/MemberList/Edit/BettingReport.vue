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
          table-header-class="bg-success"
          row-key="id"
        >
          <template #body="props">
            <q-tr>
              <q-td key="code" :props="props">
                {{ props.row.code }}
              </q-td>
              <q-td key="created_at" :props="props">
                {{ genTimeFormat(props.row.created_at) }}
              </q-td>
              <q-td key="settled_at" :props="props">
                {{ genTimeFormat(props.row.settled_at) }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(SETTLEMENT_TYPE.I18nKeys[props.row.status] || "common.unknow") }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="product_code" :props="props">
                {{ queryStore.productCodeMap[props.row.product_code] }}
              </q-td>
              <q-td key="game_type" :props="props">
                {{ queryStore.gameTypeList[props.row.game_type] }}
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
              <q-td key="profit_rate" :props="props">
                {{ moneyFormat(props.row.profit_rate, 2) }}
              </q-td>
              <q-td key="bonus" :props="props">
                {{ moneyFormat(props.row.bonus, 2) }}
              </q-td>
              <!-- 明細 -->
              <q-td key="detail" :props="props">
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
    <q-card-actions class="q-py-md" align="center">
      <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
        {{ $t("btn.cancel") }}
      </q-btn>
      <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
    </q-card-actions>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { reactive, computed, ref } from "vue"
  import { useI18n } from "vue-i18n"

  import { getMemberBetReportDetail } from "@/api/report"
  import type { GetMemberBettingReport } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE, SETTLEMENT_TYPE } from "@/utils/constants"
  import { useRoute, useRouter } from "vue-router"
  import { useQueryStore } from "@/stores/queryStore"
  const { t } = useI18n()
  const isLoading = ref(false)
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useGameType: true,
    useGameCode: true,
    useBetNumber: true,
    useDatePicker: true,
    useDateType: true
  })

  const route = useRoute()
  const router = useRouter()
  const { moneyFormat } = useCommon()
  const queryStore = useQueryStore()
  const { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(getMemberBetReportDetail)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberBettingReport) {
    queryForm.member_id = route.params.id as string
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
      name: "created_at",
      label: t("table_header.bet_date"),
      field: "created_at",
      sortable: false,
      align: "center"
    },
    {
      name: "settled_at",
      label: t("table_header.settlement_date"),
      field: "settled_at",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.status"),
      field: "status",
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
      name: "product_code",
      label: t("table_header.product"),
      field: "product_code",
      sortable: false,
      align: "center"
    },
    {
      name: "game_type",
      label: t("table_header.game"),
      field: "game_type",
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
      label: t("table_header.validate_bet"),
      field: "valid_bet_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "valid_bet_amount",
      subTotalColumn: "valid_bet_amount"
    },
    {
      name: "profit",
      label: t("table_header.winlose"),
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
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "profit_rate",
      subTotalColumn: "profit_rate"
    },
    {
      name: "bonus",
      label: t("table_header.event_amount"),
      field: "bonus",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "bonus",
      subTotalColumn: "bonus"
    },
    {
      name: "detail",
      label: t("table_header.detail"),
      field: "detail",
      sortable: false,
      align: "center"
    }
  ])

  function onCancel() {
    router.push({ name: "MemberList" })
  }
  function onAction() {
    window.open("https://i.imgur.com/PEEY4jc.png", "_blank")
  }
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
</style>
