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
              <q-td key="bet_number" :props="props">
                {{ props.row.bet_number }}
              </q-td>
              <q-td key="bet_date" :props="props">
                {{ genTimeFormat(props.row.bet_date) }}
              </q-td>
              <q-td key="settlement_date" :props="props">
                {{ genTimeFormat(props.row.settlement_date) }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(SETTLEMENT_TYPE.I18nKeys[props.row.status] || "common.unknow") }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="product" :props="props">
                {{ props.row.product }}
              </q-td>
              <q-td key="game" :props="props">
                {{ props.row.game }}
              </q-td>
              <q-td key="bet_amount" :props="props">
                {{ moneyFormat(props.row.bet_amount) }}
              </q-td>
              <q-td key="validate_bet" :props="props">
                {{ moneyFormat(props.row.validate_bet) }}
              </q-td>
              <q-td key="winlose" :props="props">
                {{ moneyFormat(props.row.winlose) }}
              </q-td>
              <q-td key="winrate_count" :props="props">
                {{ props.row.winrate_count }}
              </q-td>
              <q-td key="event_amount" :props="props">
                {{ props.row.event_amount }}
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
            <table-total-comp :columns="props.cols" :table-data="tableData" :total-data="tableTotal" />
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
  import { useRouter } from "vue-router"
  import { CustomQTableProps, QTableProps } from "quasar"
  import { reactive, computed, ref } from "vue"
  import { useI18n } from "vue-i18n"

  import { getMemberBettingReport } from "@/api/member"
  import type { GetMemberBettingReport } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE, SETTLEMENT_TYPE } from "@/utils/constants"
  const { t } = useI18n()
  const router = useRouter()
  const isLoading = ref(false)
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useProductType: true,
    useProduct: true,
    useBetNumber: true,
    useDatePicker: true,
    useDateType: true
  })

  const { moneyFormat } = useCommon()
  const { search, tableData, totalSize, tableTotal } = useSearch(getMemberBettingReport)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberBettingReport) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "bet_number",
      label: t("table_header.bet_number"),
      field: "bet_number",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_date",
      label: t("table_header.bet_date"),
      field: "bet_date",
      sortable: false,
      align: "center"
    },
    {
      name: "settlement_date",
      label: t("table_header.settlement_date"),
      field: "settlement_date",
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
      name: "product",
      label: t("table_header.product"),
      field: "product",
      sortable: false,
      align: "center"
    },
    {
      name: "game",
      label: t("table_header.game"),
      field: "game",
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
      totalColumn: "total_bet_amount"
    },
    {
      name: "validate_bet",
      label: t("table_header.validate_bet"),
      field: "validate_bet",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_validate_bet"
    },
    {
      name: "winlose",
      label: t("table_header.winlose"),
      field: "winlose",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_winlose"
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
      field: "total_amount",
      sortable: false,
      align: "center",
      useSubTotalColumn: true,
      totalColumn: "total_bonus"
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
