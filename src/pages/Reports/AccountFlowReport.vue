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
              <q-td key="trans_code" :props="props">
                {{ props.row.trans_code }}
              </q-td>
              <q-td key="member_account" :props="props">
                <q-btn
                  @click="onAction('member_account', props.row)"
                  flat
                  text
                  :ripple="false"
                  color="blue"
                  :label="props.row.member_account"
                />
              </q-td>
              <q-td key="updated_at" :props="props">
                {{ genTimeFormat(props.row.updated_at) }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="wallet_trans_type_id" :props="props">
                {{ props.row.wallet_trans_type_id }}
              </q-td>
              <q-td key="member_name" :props="props">
                <q-btn
                  @click="onAction('member_name', props.row)"
                  flat
                  text
                  :ripple="false"
                  color="blue"
                  :label="props.row.member_name.label"
                />
              </q-td>
              <q-td key="amount" :props="props">
                {{ props.row.amount }}
              </q-td>
              <q-td key="before_balance" :props="props">
                {{ props.row.before_balance }}
              </q-td>
              <q-td key="after_balance" :props="props">
                {{ props.row.after_balance }}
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
  import { CustomQTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getAccountFlowList } from "@/api/report"
  import type { GetDepositReportList } from "@/api/request.type"
  import type { accountFlowItem } from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useRoute, useRouter } from "vue-router"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCurrency: true,
    useDatePicker: true,
    useAccountFlowType: true,
    // 目前沒有功能暫時隱藏
    useExport: false
  })

  const { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(getAccountFlowList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetDepositReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "trans_code",
      label: t("table_header.account_flow_number"),
      field: "trans_code",
      sortable: false,
      align: "center"
    },
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: true,
      align: "center"
    },
    {
      name: "updated_at",
      label: t("table_header.account_flow_time"),
      field: "updated_at",
      sortable: true,
      align: "center"
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: true,
      align: "center"
    },
    {
      name: "wallet_trans_type_id",
      label: t("table_header.account_flow_type"),
      field: "wallet_trans_type_id",
      sortable: false,
      align: "center"
    },
    {
      name: "member_name",
      label: t("table_header.account_flow_object"),
      field: "member_name",
      sortable: false,
      align: "center"
    },
    {
      name: "amount",
      label: t("table_header.amount"),
      field: "amount",
      sortable: true,
      align: "center",
      useSubTotalColumn: true,
      subTotalColumn: "amount",
      totalColumn: "amount"
    },
    {
      name: "before_balance",
      label: t("table_header.account_flow_before_amount"),
      field: "before_balance",
      sortable: true,
      align: "center"
    },
    {
      name: "after_balance",
      label: t("table_header.account_flow_after_amount"),
      field: "after_balance",
      sortable: true,
      align: "center"
    }
  ])

  const router = useRouter()
  const route = useRoute()
  const onAction = (column: string, row: accountFlowItem) => {
    switch (column) {
      case "account_flow_object":
        router.push({
          name: "BetRecord",
          query: {
            orderNumber: row.account_flow_object.key_number
          }
        })
        break
      case "member_account":
        router.push({
          name: "MemberListEdit",
          params: {
            id: row.id
          }
        })
        break
    }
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
</style>
