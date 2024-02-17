<template>
  <SubPage :action-label-i18n-key="message" class="q-mt-xl" />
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
  import { CustomQTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"
  import { getMemberCommisionReportDetail } from "@/api/member"
  import type { GetMemberCommisionReportDetail } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useSearch } from "@/hook/useSearch"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { CURRENCY_TYPE, SETTLEMENT_TYPE } from "@/utils/constants"

  const { t } = useI18n()
  const route = useRoute()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true
  })
  const { genTimeFormat, moneyFormat } = useCommon()

  const { search, tableData, totalSize, tableTotal, message } = useSearch(getMemberCommisionReportDetail)

  const reportId = computed(() => parseInt(route.params.id as string))

  async function onSubmit(queryForm: GetMemberCommisionReportDetail) {
    queryForm.id = reportId.value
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
