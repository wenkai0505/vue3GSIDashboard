<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onAdd">
            {{ $t("btn.add") }}
            <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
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
                {{ $t(FUND_METHOD_TYPE.I18nKeys[props.row.method as FUND_METHOD_TYPE.Enums]) }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency as CURRENCY_TYPE.Enums]) }}
              </q-td>
              <q-td key="service" :props="props">
                {{ t(SERVICE_TYPE.I18nKeys[props.row.service as SERVICE_TYPE.Enums]) }}
              </q-td>
              <q-td key="status" :props="props">
                <span v-if="props.row.status.length == 1">
                  {{ t(SERVICE_TYPE.I18nKeys[props.row.status[0] as SERVICE_TYPE.Enums]) }}
                </span>
                <span v-else>
                  {{ t(SERVICE_TYPE.I18nKeys[props.row.status[0] as SERVICE_TYPE.Enums]) }} /
                  {{ t(SERVICE_TYPE.I18nKeys[props.row.status[1] as SERVICE_TYPE.Enums]) }}
                </span>
                {{}}
              </q-td>
              <q-td key="front_end_display" :props="props">
                <q-toggle v-model="props.row.front_end_display" :true-value="1" :false-value="0" color="green" />
              </q-td>
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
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
  import { QTableProps } from "quasar"
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { getCashFlowManagementList } from "@/api/cashFlow"
  import type { GetCashFlowList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useSearch } from "@/hook/useSearch"
  import type { GetAdminAccount } from "@/api/request.type"
  import { useRouter } from "vue-router"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { FUND_METHOD_TYPE, SERVICE_TYPE } from "@/utils/constants"
  import { isTemplateExpression } from "typescript"
  const router = useRouter()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    usePayerName: true,
    useFundMethod: true,
    useCurrency: true,
    useService: true,
    useEnableStatus: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getCashFlowManagementList)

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
      name: "status",
      label: t("table_header.operating_status"),
      field: "status",
      sortable: false,
      align: "center"
    },
    {
      name: "front_end_display",
      label: t("edit_form.front_end_display"),
      field: "front_end_display",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.action"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  function onAction(row: GetAdminAccount) {
    router.push({
      name: "CashflowManagementListEdit",
      params: {
        id: row.id
      }
    })
  }

  function onAdd() {
    router.push({
      name: "CashflowManagementListAdd"
    })
  }
</script>
