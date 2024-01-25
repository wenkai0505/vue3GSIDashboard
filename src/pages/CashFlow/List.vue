<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template v-slot:mainContent>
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
              <q-td key="id" :props="props">
                {{ props.row.id }}
              </q-td>
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>
              <q-td key="method" :props="props">
                {{ $t(FUND_METHOD_TYPE.I18nKeys[props.row.method]) }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency]) }}
              </q-td>
              <q-td key="service" :props="props">
                {{ t(SERVICE_TYPE.I18nKeys[props.row.service]) }}
              </q-td>
              <q-td key="count" :props="props">
                <q-btn color="main-color" @click="onAction(props.row)">
                  {{ props.row.count }}
                </q-btn>
              </q-td>
              <q-td key="status" :props="props">
                <q-toggle v-model="props.row.status" color="green" />
              </q-td>
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
              </q-td>
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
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
  import { QTableProps } from "quasar"
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { getCashFlowList } from "@/api/cashFlow"
  import type { GetCashFlowList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { FUND_METHOD_TYPE, SERVICE_TYPE } from "@/utils/constants"
  import { useRouter } from "vue-router"
  const router = useRouter()
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useStatus: true,
    usePayerName: true,
    useFundMethod: true,
    useService: true,
    useAgents: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getCashFlowList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetCashFlowList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: "NO.",
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "name",
      label: t("table_header.payer_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "method",
      label: t("table_header.fund_method"),
      field: "method",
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
      name: "service",
      label: t("table_header.services"),
      field: "service",
      sortable: false,
      align: "center"
    },
    {
      name: "count",
      label: t("table_header.activate_master_agent"),
      field: "count",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.active_disabled"),
      field: "status",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.action"),
      field: "actions",
      sortable: false,
      align: "center"
    },
    {
      name: "remark",
      label: t("table_header.remark"),
      field: "remark",
      sortable: false,
      align: "center"
    }
  ])

  const onAction = (row) => {
    console.log(row)
    router.push({
      name: "CashFlowListEdit",
      params: {
        id: row.id
      }
    })
  }
</script>
