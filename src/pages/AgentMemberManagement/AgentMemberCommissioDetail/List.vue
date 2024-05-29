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
              <q-td key="billing_cycle" :props="props">
                {{ props.row.billing_cycle }}
              </q-td>
              <q-td key="billing_type" :props="props">
                {{ props.row.billing_type }}
              </q-td>
              <q-td key="cashback_count" :props="props">
                {{ props.row.cashback_count }}
              </q-td>

              <!-- 明細 -->
              <q-td key="actions" :props="props">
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
        </q-table>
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
    const { start, end } = route.query
    if (queryForm.memberAccount) {
      router.push({
        name: "AgentMemberCommissioDetailSearchDetail",
        params: {
          account: queryForm.memberAccount
        },
        query: {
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
      name: "billing_cycle",
      label: t("table_header.settlement_scope"),
      field: "billing_cycle",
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
  function onAction(row: GetAgentMemberCommissionDetailDetail) {
    router.push({
      name: "AgentMemberCommissioDetailDetail",
      params: {
        statement_id: row.statement_id,
        commission_id: row.commission_id
      }
    })
  }
</script>
