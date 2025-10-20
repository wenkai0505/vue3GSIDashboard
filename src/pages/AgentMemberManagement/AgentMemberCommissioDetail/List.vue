<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="table-container">
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="tableData"
            :columns="tableColumn"
            row-key="id"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <q-td key="name" :props="props">
                  {{ props.row.name }}
                </q-td>
                <q-td key="billing_date" :props="props">
                  {{ props.row.billing_date }}
                </q-td>
                <q-td key="billing_cyle" :props="props">
                  {{ formatBillingCycle(props.row.billing_cyle) }}
                </q-td>
                <q-td key="billing_type" :props="props">
                  <span v-if="props.row.billing_type === 'daily'">{{ $t("settlement_cycle.daily") }}</span>
                  <span v-else>{{ $t("settlement_cycle.weekly") }}</span>
                </q-td>
                <!-- 狀態 -->
                <q-td key="status" :props="props">
                  {{
                    $t(
                      AGENT_MEMBER_COMMISSION_REWARD_STATUS.I18nKeys[
                        props.row.status as AGENT_MEMBER_COMMISSION_REWARD_STATUS.Enums
                      ] || ""
                    )
                  }}
                </q-td>
                <q-td key="cashback_count" :props="props">
                  {{ props.row.cashback_count }}
                </q-td>

                <!-- 明細 -->
                <q-td key="actions" :props="props">
                  <q-btn flat fab-mini color="main-color" @click="onAction(props.row)">
                    <q-icon class="q-mr-xs" size="xs" name="visibility" />
                  </q-btn>
                </q-td>
              </q-tr>
            </template>

            <!-- 查無資料 -->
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
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { CustomQTableProps } from "quasar"
  import { useRoute, useRouter } from "vue-router"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { GetAgentMemberCommissionDetailList } from "@/api/agentMemberManagements"
  import type { GetAgentMemberCommissionDetailDetail } from "@/api/request.type"
  import { useCommon } from "@/hook/useCommon"
  import { AGENT_MEMBER_COMMISSION_REWARD_STATUS } from "@/utils/constants"

  const { genTimeFormat } = useCommon()

  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCommissionName: true,
    useDatePicker: true
  })

  let { search, tableData, totalSize } = useSearch(GetAgentMemberCommissionDetailList)

  async function onSubmit(queryForm: GetAgentMemberCommissionDetailDetail) {
    const { start, end, commissionName } = route.query
    if (queryForm.memberAccount) {
      router.push({
        name: "AgentMemberCommissioDetailDetail",
        params: {
          statement_id: "N/A",
          commission_id: queryForm.memberAccount
        },
        query: {
          commission_name: commissionName,
          account: queryForm.memberAccount,
          start,
          end
        }
      })
    } else {
      await search(queryForm)
    }
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "name",
      label: t("table_header.commission_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "billing_date",
      label: t("table_header.settlement_date"),
      field: "billing_date",
      sortable: false,
      align: "center"
    },
    {
      name: "billing_cyle",
      label: t("table_header.settlement_scope"),
      field: "billing_cyle",
      sortable: false,
      align: "center"
    },
    {
      name: "billing_type",
      label: t("table_header.settle_cycle"),
      field: "billing_type",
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
      name: "cashback_count",
      label: t("table_header.reward_count"),
      field: "cashback_count",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.function"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  function onAction(row: { statement_id: number; commission_id: number; name: string }) {
    const { start, end } = route.query

    router.push({
      name: "AgentMemberCommissioDetailDetail",
      params: {
        statement_id: row.statement_id,
        commission_id: row.commission_id
      },
      query: {
        commission_name: row.name,
        account: "",
        start,
        end
      }
    })
  }

  function formatBillingCycle(cycle: string) {
    console.log(cycle)
    if (cycle && cycle.includes(" - ")) {
      const [start, end] = cycle.split(" - ")
      return `${genTimeFormat(start, "yyyy-MM-dd HH:mm")} ~ ${genTimeFormat(end, "yyyy-MM-dd HH:mm")}`
    }
    return ""
  }
</script>
