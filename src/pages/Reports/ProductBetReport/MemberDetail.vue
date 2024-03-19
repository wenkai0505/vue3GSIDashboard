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
              <q-td key="bet_number" :props="props" class="text-blue cursor-pointer">
                {{ props.row.bet_number }}
              </q-td>
              <q-td key="bet_date" :props="props">
                {{ genTimeFormat(props.row.bet_date) }}
              </q-td>
              <q-td key="end_date" :props="props">
                {{ genTimeFormat(props.row.end_date) }}
              </q-td>
              <q-td key="state" :props="props">
                {{ props.row.state }}
              </q-td>
              <q-td key="product_name" :props="props">
                {{ props.row.product_name }}
              </q-td>
              <q-td key="game" :props="props">
                {{ props.row.game }}
              </q-td>
              <q-td key="deposit_amount" :props="props">
                {{ moneyFormat(props.row.deposit_amount, 2) }}
              </q-td>
              <q-td key="withdraw_amount" :props="props">
                {{ moneyFormat(props.row.withdraw_amount, 2) }}
              </q-td>
              <q-td key="updated_at" :props="props">
                {{ genTimeFormat(props.row.updated_at) }}
              </q-td>
              <q-td key="updated_by" :props="props">
                {{ props.row.updated_by }}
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
  import { CustomQTableProps } from "quasar"
  import { computed, reactive, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"
  import { getAgentCashReportAgentMemberDetail } from "@/api/report"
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

  const { moneyFormat, genTimeFormat } = useCommon()

  const { search, tableData, totalSize, tableTotal, tableSubTotal, isSuccess } = useSearch(
    getAgentCashReportAgentMemberDetail
  )

  const memberId = computed(() => parseInt(route.params.memberId as string))

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "bet_number",
      label: t("table_header.bet_number"),
      field: "bet_number",
      sortable: true,
      align: "center",
      useSubTotalColumn: false
    },
    {
      name: "bet_date",
      label: t("table_header.bet_date"),
      field: "bet_date",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "end_date",
      label: t("table_header.end_date"),
      field: "end_date",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "state",
      label: t("query_params.state"),
      field: "state",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "product_name",
      label: t("query_params.product_name"),
      field: "product_name",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "game",
      label: t("table_header.game"),
      field: "game",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "bet_amount",
      label: t("table_header.bet_amount"),
      field: "bet_amount",
      sortable: true,
      align: "right",
      useSubTotalColumn: true,
      subTotalColumn: "total_deposit",
      totalColumn: "total_deposit"
    },
    {
      name: "validate_bet",
      label: t("table_header.validate_bet"),
      field: "validate_bet",
      sortable: true,
      align: "right",
      useSubTotalColumn: true,
      subTotalColumn: "total_withdraw",
      totalColumn: "total_withdraw"
    },
    {
      name: "winlose_amount",
      label: t("table_header.winlose_amount"),
      field: "winlose_amount",
      sortable: true,
      align: "right",
      useSubTotalColumn: false
    },
    {
      name: "event_amount",
      label: t("table_header.event_amount"),
      field: "event_amount",
      sortable: false,
      align: "right",
      useSubTotalColumn: false
    }
  ])

  function onExport() {
    console.log("onExport")
  }

  onMounted(() => {
    console.log(route.params.memberId, "memberId")

    Promise.all([search(route.params.memberId)])
      .then(() => {
        if (!isSuccess.value) {
          return
        }
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })
  function goBack() {
    router.back()
  }

  function onBackTo() {
    router.push({
      name: "CashReportDetail",
      params: {
        memberId: route.params.memberId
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
