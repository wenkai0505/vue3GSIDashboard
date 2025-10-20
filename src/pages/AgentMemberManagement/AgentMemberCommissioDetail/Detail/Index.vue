<template>
  <div class="q-pa-md" v-if="showTable">
    <SubPage :action-label-i18n-key="message" :custom-back-func="onBackTo" class="q-mb-md" />
    <query :configs="queryConfigs">
      <template #mainContent>
        <div class="table-container">
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="tableData"
            row-key="id"
            table-header-class="bg-success"
          >
            <template #header="props">
              <q-tr :props="props">
                <template v-if="isNaN(Number(route.params.commission_id))">
                  <q-th rowspan="2">{{ $t("table_header.commission_name") }}</q-th>
                  <q-th rowspan="2">{{ $t("table_header.settlement_date") }}</q-th>
                </template>

                <q-th rowspan="2">{{ $t("table_header.member_account") }}</q-th>
                <q-th rowspan="2">{{ $t("table_header.subordinate_members") }}</q-th>
                <q-th colspan="2" v-for="(item, index) in store.currencyList" :key="index">
                  {{ CURRENCY_TYPE.Enums[item.value as CURRENCY_TYPE.Enums] }}
                </q-th>
              </q-tr>
              <q-tr>
                <template v-for="(currency, index) in store.currencyList" :key="index">
                  <q-th>{{ $t("table_header.ratio") }}</q-th>
                  <q-th>{{ $t("table_header.amount") }}</q-th>
                </template>
              </q-tr>
            </template>
            <template #body="props">
              <q-tr>
                <template v-if="isNaN(Number(route.params.commission_id))">
                  <q-td key="name" :props="props">
                    {{ props.row.name }}
                  </q-td>
                  <q-td key="billing_date" :props="props">
                    {{ props.row.billing_date }}
                  </q-td>
                </template>
                <q-td key="account" :props="props">
                  <span
                    v-if="props.row.next_level_count > 0"
                    class="text-blue cursor-pointer"
                    @click="onAction(props.row)"
                    >{{ props.row.account }}</span
                  >
                  <span v-else>{{ props.row.account }}</span>
                </q-td>
                <q-td key="next_level_count" :props="props">
                  {{ props.row.next_level_count }}
                </q-td>
                <template v-for="(item, index) in props.row.amounts" :key="index">
                  <q-td class="text-center"> {{ item.limit }}% </q-td>
                  <q-td class="text-center">{{ item.amount }}</q-td>
                </template>
              </q-tr>
            </template>
            <template #no-data>
              <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
            </template>
          </q-table>
        </div>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { computed, reactive, onMounted, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"

  import {
    GetAgentMemberCommissionDetailDetail,
    GetAgentMemberCommissionDetailDetailAccount,
    getAgentMemberCommissionSettingListSubordinateDetail
  } from "@/api/agentMemberManagements"

  import type { GetCommissionSettingList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useQueryStore } from "@/stores/queryStore"

  import { CURRENCY_TYPE } from "@/utils/constants"

  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    usePagination: false
  })
  const level0Detail = ref(true)
  const message = computed(() => {
    return commission.value
  })
  const store = useQueryStore()
  const commission = ref("")
  const showTable = ref(false)

  let detailApi
  let id = route.params.commission_id as string

  if (!isNaN(Number(route.params.commission_id))) {
    detailApi = GetAgentMemberCommissionDetailDetail
  } else {
    detailApi = GetAgentMemberCommissionDetailDetailAccount
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(detailApi)
  interface levelDetail {
    member_id: number
    account: string
    next_level_count: number
    currency_limit: { currency_id: number; limit: number }[]
  }

  const currencyTable = ref<{ currency_id: string | number; limit: number }[]>([])
  let originalColumns = ref([
    {
      name: "account",
      label: t("table_header.account"),
      field: "account",
      sortable: false,
      align: "center"
    },
    {
      name: "next_level_count",
      label: t("table_header.number_of_subordinate_members"),
      field: "next_level_count",
      sortable: false,
      align: "center"
    }
  ])
  let tableColumn = computed(() => originalColumns.value)
  const { start, end, commission_name } = route.query

  onMounted(async () => {
    await store.getCurrencyList()

    const { statement_id, commission_id } = route.params
    let payload = {}
    if (!isNaN(Number(route.params.commission_id))) {
      payload = {
        statement_id: statement_id,
        commission_id: commission_id
      }
    } else {
      payload = {
        member_account: route.query.account,
        start: start,
        end: end,
        name: commission_name
      }
    }
    console.log(payload)
    Promise.all([search(payload)]).then(() => {
      if (tableData.value.length <= 0) {
        showTable.value = true
        return
      }

      console.log(tableData.value)
      tableData.value.forEach((data: any) => {
        const limitMap = Object.fromEntries(
          data.amounts.map((item: { currency_id: number; limit: number; amount: number }) => [
            item.currency_id,
            { limit: item.limit, amount: item.amount }
          ])
        )

        // 构建结果数组，每个对象包含 currency_id、limit 和 amount
        const result = store.currencyList.map((item: { value: number }) => ({
          currency_id: item.value,
          limit: limitMap[item.value]?.limit || 0,
          amount: limitMap[item.value]?.amount || 0
        }))

        data.amounts = result
      })

      if (!isNaN(Number(route.params.commission_id))) {
        commission.value = route.query.commission_name as string
      } else {
        commission.value = tableData.value[0].name
      }

      showTable.value = true
    })
  })

  function onAction(row: any) {
    const { statement_id } = route.params
    let statementId = statement_id

    if (statementId === "N/A") {
      statementId = row.statement_id
    }

    router.push({
      name: "AgentMemberCommissioDetailNestedDetail",
      params: {
        statement_id: statementId,
        account: row.account
      },
      query: {
        commission_name: commission.value,
        start,
        end
      }
    })
  }
  function onBackTo() {
    router.push({
      name: "AgentMemberCommissioDetailList",
      query: {
        start,
        end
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
  ::v-deep(.q-table--horizontal-separator thead th) {
    border-bottom-width: 1px !important;
    border-color: white;
  }
</style>
