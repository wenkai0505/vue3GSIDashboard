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
                <q-btn color="main-color" @click="onDelete(props.row)">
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
  <!-- 彈窗 -->
  <dialog-comp v-model="singleCashFlowDialog" :configs="dialogConfigs.list" :loading="singleCashFlowLoading">
    <template #mainContent>
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="singleCashTableData"
        :columns="singleCashTableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <!-- NO. -->
            <q-td key="id" :props="props">
              {{ props.row.id }}
            </q-td>
            <q-td key="agent_id" :props="props">
              {{ props.row.agent_id }}
            </q-td>
            <q-td key="agent_account" :props="props">
              {{ props.row.agent_account }}
            </q-td>
            <q-td key="agent_name" :props="props">
              {{ props.row.agent_name }}
            </q-td>
            <q-td key="contact_person" :props="props">
              {{ props.row.contact_person }}
            </q-td>
          </q-tr>
        </template>

        <!-- 查無資料 -->
        <template #no-data>
          <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
        </template>
      </q-table>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { QTableProps, useQuasar } from "quasar"
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import DialogComp from "@/components/dialogs/index.vue"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { getCashFlowList, getSingleCashFlowList } from "@/api/cashFlow"
  import type { GetCashFlowList, GetSingleCashFlowList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { FUND_METHOD_TYPE, SERVICE_TYPE } from "@/utils/constants"
  import type { singleCashFlowItem } from "@/api/response.type"
  import { useRouter } from "vue-router"
  const router = useRouter()
  const { t } = useI18n()
  const $q = useQuasar()
  const singleCashTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "agent_id",
      label: t("table_header.master_agent_ID"),
      field: "agent_id",
      sortable: false,
      align: "center"
    },
    {
      name: "agent_account",
      label: t("table_header.master_agent_account"),
      field: "agent_account",
      sortable: false,
      align: "center"
    },
    {
      name: "agent_name",
      label: t("table_header.master_agent_name"),
      field: "agent_name",
      sortable: false,
      align: "center"
    },
    {
      name: "contact_person",
      label: t("common.contact_person"),
      field: "contact_person",
      sortable: false,
      align: "center"
    }
  ])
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

  let { search, tableData, totalSize } = useSearch(getCashFlowList)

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

  const dialogData = reactive({
    list: {} as singleCashFlowItem
  })
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    list: {
      dialogLabelI18nKey: "common.open_proxy",
      type: DialogType.EDIT,
      useActions: true
    }
  })
  let { search: singleCashListSearch, tableData: singleCashTableData } = useSearch(getSingleCashFlowList)

  const {
    dialog: singleCashFlowDialog,
    openDialog: openSingleCashFlowDialog,
    loading: singleCashFlowLoading
  } = useDialog()

  function onDelete(item) {
    openSingleCashFlowDialog(item)
    Promise.all([singleCashListSearch({ id: parseInt(item.id) })])
  }
</script>
