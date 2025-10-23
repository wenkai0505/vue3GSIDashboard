<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="user-data">
          <div class="team-data-title">{{ $t("menu.self_data") }}</div>

          <div class="top-area">
            <div v-for="(item, index) in agentReportTopAreaColumns" :key="index" class="data-area">
              <div
                class="header-item"
                :class="{
                  'top-first-header': !index,
                  'top-last-header': index === agentReportTopAreaColumns.length - 1
                }"
              >
                {{ item.label }}
              </div>
              <div class="data-item">{{ item.value }}</div>
            </div>
          </div>

          <div class="bottom-area">
            <div
              v-for="(item, index) in agentReportBottomAreaColumns"
              :key="index"
              class="data-area"
              :class="{ 'first-item': !index }"
            >
              <div
                class="header-item"
                :class="{
                  'bottom-first-header': !index,
                  'bottom-last-header': index === agentReportBottomAreaColumns.length - 1
                }"
              >
                {{ item.label }}
              </div>
              <div class="data-item">
                <template v-if="!index">
                  {{ agentTotalTeamMember }}
                </template>
                <template v-else>
                  {{ item.value }}
                </template>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white p-5 rounded-[0.625rem]">
          <div class="team-data-title">{{ $t("menu.team_data") }}</div>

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
                <q-td
                  key="member_account"
                  :props="props"
                  :class="{ '!text-[#409EFF] cursor-pointer': props.row.member_count > 1 }"
                  @click="goDetail(props.row)"
                >
                  {{ props.row.member_account }}
                </q-td>
                <q-td key="member_count" :props="props">
                  {{ props.row.member_count }}
                </q-td>
                <q-td key="currency_id" :props="props">
                  {{ getCurrencyLabel(Number(props.row.currency_id)) }}
                </q-td>
                <q-td key="bet_count" :props="props">
                  {{ props.row.bet_count }}
                </q-td>
                <q-td key="deposit" :props="props">
                  {{ props.row.deposit }}
                </q-td>
                <q-td key="withdraw" :props="props">
                  {{ props.row.withdraw }}
                </q-td>
                <q-td key="bet_amount" :props="props">
                  {{ props.row.bet_amount }}
                </q-td>
                <q-td key="valid_bet" :props="props">
                  {{ props.row.valid_bet }}
                </q-td>
                <q-td key="prize" :props="props">
                  {{ props.row.prize }}
                </q-td>
                <q-td key="profit" :props="props">
                  {{ props.row.profit }}
                </q-td>
                <q-td key="rate" :props="props">
                  {{ props.row.rate }}
                </q-td>
                <q-td key="bonus" :props="props">
                  {{ props.row.bonus }}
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
        </div>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { computed, reactive, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { getMemberOverviewPersonal, getMemberOverviewList } from "@/api/report"
  import type { GetMemberOverviewPersonalItem, MemberOverviewItemDetail } from "@/api/response.type"
  import type { GetMemberOverviewList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useQueryStore } from "@/stores/queryStore"
  import { useRouter, useRoute } from "vue-router"

  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const store = useQueryStore()
  const { search, tableData, totalSize, tableTotal } = useSearch(getMemberOverviewList)

  const queryData = ref<GetMemberOverviewList>()
  const agentReportOwnData = ref<GetMemberOverviewPersonalItem>()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: false,
    allowSameSubmit: true,
    usePagination: true,
    useAgentAccountInput: true,
    useCurrency: true,
    useDatePicker: true
  })

  const currencyLabel = computed(() => {
    const label = store.currencyList.find((item) => item.value === Number(queryData.value?.currency))?.label ?? "-"
    return t(label)
  })

  const agentReportTopAreaColumns = computed(() => {
    return [
      { label: t("table_header.member_account"), value: queryData.value?.agentAccount ?? "-" },
      {
        label: t("table_header.currency"),
        value: currencyLabel.value
      },
      {
        label: t("table_header.order_quantity"),
        value: agentReportOwnData.value?.personal?.bet_count ?? "-"
      },
      { label: t("table_header.deposit_amount"), value: agentReportOwnData.value?.personal?.deposit ?? "-" },
      { label: t("table_header.withdrawal_amount"), value: agentReportOwnData.value?.personal?.withdraw ?? "-" },
      { label: t("table_header.bet_amount"), value: agentReportOwnData.value?.personal?.bet_amount ?? "-" },
      { label: t("table_header.valid_bet"), value: agentReportOwnData.value?.personal?.valid_bet ?? "-" },
      { label: t("table_header.payout"), value: agentReportOwnData.value?.personal?.prize ?? "-" },
      { label: t("table_header.winlose"), value: agentReportOwnData.value?.personal?.profit ?? "-" },
      { label: t("table_header.winrate_count"), value: agentReportOwnData.value?.personal?.rate ?? "-" },
      { label: t("table_header.event_amount"), value: agentReportOwnData.value?.personal?.bonus ?? "-" }
    ]
  })

  const agentReportBottomAreaColumns = computed(() => {
    return [
      { label: t("table_header.team_member_count"), value: 0 },
      {
        label: t("table_header.team_bet_count"),
        value: agentReportOwnData.value?.team?.bet_count ?? "-"
      },
      {
        label: t("table_header.team_deposit_amount"),
        value: agentReportOwnData.value?.team?.deposit ?? "-"
      },
      {
        label: t("table_header.team_withdrawal_amount"),
        value: agentReportOwnData.value?.team?.withdraw ?? "-"
      },
      {
        label: t("table_header.team_betting_amount"),
        value: agentReportOwnData.value?.team?.bet_amount ?? "-"
      },
      {
        label: t("table_header.team_valid_bet_amount"),
        value: agentReportOwnData.value?.team?.valid_bet ?? "-"
      },
      {
        label: t("table_header.team_payout_amount"),
        value: agentReportOwnData.value?.team?.prize ?? "-"
      },
      { label: t("table_header.team_profit_amount"), value: agentReportOwnData.value?.team?.profit ?? "-" },
      {
        label: t("table_header.team_profit_rate"),
        value: agentReportOwnData.value?.team?.rate ?? "-"
      },
      {
        label: t("table_header.team_activity_bonus"),
        value: agentReportOwnData.value?.team?.bonus ?? "-"
      }
    ]
  })

  const agentTotalTeamMember = computed(() => {
    if (!tableData.value.length) return "-"
    return tableData.value.reduce((acc: number, curr: any) => acc + curr.member_count, 1)
  })

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "member_count",
      label: t("table_header.team_member_count"),
      field: "member_count",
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
      name: "bet_count",
      label: t("table_header.team_bet_count"),
      field: "bet_count",
      sortable: false,
      align: "center"
    },
    {
      name: "deposit",
      label: t("table_header.team_deposit_amount"),
      field: "deposit",
      sortable: false,
      align: "center"
    },
    {
      name: "withdraw",
      label: t("table_header.team_withdrawal_amount"),
      field: "withdraw",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount",
      label: t("table_header.team_betting_amount"),
      field: "bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bet",
      label: t("table_header.team_valid_bet_amount"),
      field: "valid_bet",
      sortable: false,
      align: "center"
    },
    {
      name: "prize",
      label: t("table_header.team_payout_amount"),
      field: "prize",
      sortable: false,
      align: "center"
    },
    {
      name: "profit",
      label: t("table_header.team_profit_amount"),
      field: "profit",
      sortable: false,
      align: "center"
    },
    {
      name: "rate",
      label: t("table_header.team_profit_rate"),
      field: "rate",
      sortable: false,
      align: "center"
    },
    {
      name: "bonus",
      label: t("table_header.team_activity_bonus"),
      field: "bonus",
      sortable: false,
      align: "center"
    }
  ])

  const onSubmit = async (queryForm: GetMemberOverviewList) => {
    queryData.value = queryForm
    Promise.all([await search(queryForm), getMemberOverviewPersonalData(queryForm)])
  }

  const getMemberOverviewPersonalData = async (queryForm: GetMemberOverviewList) => {
    try {
      const res = await getMemberOverviewPersonal(queryForm)
      agentReportOwnData.value = res.data
    } catch (err) {
      console.error("Failed to fetch data:", err)
    }
  }

  const getCurrencyLabel = (currency: number) => {
    const label = store.currencyList.find((item) => item.value === currency)?.label ?? "-"
    return t(label)
  }

  const goDetail = async (item: MemberOverviewItemDetail) => {
    if (item.member_count <= 1) return

    store.getCurrencyList()
    const { start, end, agentAccount } = route.query

    router.push({
      name: "TeamAgentReportDetail",
      params: {
        memberAccount: String(agentAccount)
      },
      query: {
        start,
        end,
        currency: item.currency_id,
        agentAccount: item.member_account
      }
    })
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
  :deep(.table-total) {
    &.q-tr {
      background-color: #fff9e8 !important;
    }
  }

  .team-data-title {
    font-weight: 700;
    font-size: 1.125rem;
    color: #535252;
    margin-bottom: 0.625rem;
  }

  .user-data {
    width: 100%;
    background: white;
    border-radius: 0.625rem;
    padding: 1.25rem;
    margin: 0.25rem 0 1.25rem;

    .top-area,
    .bottom-area {
      width: 100%;
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      margin-bottom: 0.5rem;
      color: #000;
      overflow-x: auto;

      .data-area {
        min-width: 8.9375rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        flex-shrink: 0;

        &.first-item {
          min-width: 17.9375rem;
        }

        .header-item {
          width: 100%;
          background: #dceeff;
          padding: 0.625rem 1rem;
          white-space: nowrap;
          font-weight: 700;
          font-size: 0.875rem;
          color: #535252;

          &.top-first-header,
          &.bottom-first-header {
            border-top-left-radius: 0.625rem;
            border-bottom-left-radius: 0.625rem;
          }

          &.top-last-header,
          &.bottom-last-header {
            border-top-right-radius: 0.625rem;
            border-bottom-right-radius: 0.625rem;
          }
        }

        .data-item {
          width: 100%;
          padding: 0.625rem 1rem;
          color: #6b6b6b;
          font-size: 0.875rem;
          font-weight: 400;
        }
      }
    }
  }
</style>
