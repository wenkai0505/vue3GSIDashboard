<template>
  <div class="q-pa-md">
    <SubPage :action-label-i18n-key="' '" :custom-back-func="onBackTo" class="q-mb-md" />
    <query v-model:total="totalSize" :configs="queryConfigs">
      <template #mainContent>
        <div v-if="false" class="row q-mb-md justify-start">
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
              <q-td key="member_account" :props="props" class="text-blue cursor-pointer">
                {{ props.row.member_account }}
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
  import { computed, reactive, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"
  import { getBetReportDetail } from "@/api/report"
  import type { GetBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import SubPage from "layouts/SubPage/Index.vue"

  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true
  })

  const { moneyFormat } = useCommon()

  const { search, tableData, totalSize, tableTotal, tableSubTotal, isSuccess } = useSearch(getBetReportDetail)

  const currencyId = computed(() => parseInt(route.params.currencyId as string))
  const date = computed(() => parseInt(route.params.date as string))
  const memberId = computed(() => parseInt(route.params.memberId as string))

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "deposit_and_withdrawal_number",
      label: t("table_header.deposit_and_withdrawal_number"),
      field: "deposit_and_withdrawal_number",
      sortable: false,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "application_time",
      label: t("table_header.application_time"),
      field: "application_time",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "trading_action",
      label: t("query_params.trading_action"),
      field: "trading_action",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "payer",
      label: t("query_params.payer"),
      field: "payer",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "fund_method",
      label: t("query_params.fund_method"),
      field: "fund_method",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "total_deposit",
      label: t("table_header.total_deposit"),
      field: "total_deposit",
      sortable: true,
      align: "right",
      useSubTotalColumn: true,
      totalColumn: "deposit"
    },
    {
      name: "withdrawal_amount",
      label: t("table_header.withdrawal_amount"),
      field: "withdrawal_amount",
      sortable: true,
      align: "right",
      useSubTotalColumn: true,
      totalColumn: "withdrawal"
    },
    {
      name: "approval_time",
      label: t("table_header.approval_time"),
      field: "approval_time",
      sortable: false,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "auditors",
      label: t("table_header.auditors"),
      field: "auditors",
      sortable: false,
      align: "right",
      useSubTotalColumn: false
    }
  ])

  function onExport() {
    console.log("onExport")
  }

  // onMounted(() => {
  //   Promise.all([search(route.params)])
  //     .then(() => {
  //       if (!isSuccess.value) {
  //         return
  //       }
  //     })
  //     .catch((e: any) => {
  //       // 取得資料失敗則踢回上一頁
  //       goBack()
  //     })
  // })
  function onBackTo() {
    router.push({
      name: "CashReportDetail",
      params: {
        currencyId: route.params.currencyId,
        date: route.params.date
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
  ::v-deep(.custom-hide) {
    display: none;
  }
</style>
