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
              <q-td key="type" :props="props">
                <!-- {{ props.row.type }} -->
                {{ $t(FUND_METHOD_TYPE.I18nKeys[props.row.type as FUND_METHOD_TYPE.Enums]) }}
              </q-td>
              <q-td key="currency" :props="props">
                <!-- {{ props.row.currency }} -->
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency as CURRENCY_TYPE.Enums]) }}
              </q-td>
              <q-td key="service" :props="props">
                {{ $t(transferServiceType(props.row)) }}
                <!-- {{ t(SERVICE_TYPE.I18nKeys[props.row.service]) }} -->
              </q-td>
              <q-td key="master_count" :props="props">
                <q-btn color="main-color" @click="onDelete(props.row)">
                  {{ props.row.master_count }}
                </q-btn>
              </q-td>
              <q-td key="enable" :props="props">
                <q-toggle
                  v-model="props.row.enable"
                  color="green"
                  @update:model-value="updateGatewayStatus($event, props.row.id)"
                />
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
  import { reactive, computed } from "vue"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { getCashFlowList, getSingleCashFlowList } from "@/api/cashFlow"
  import { getGetewayList, setGetewayStstus } from "@/api/paymentGateway"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { FUND_METHOD_TYPE, SERVICE_TYPE, CURRENCY_TYPE } from "@/utils/constants"
  import type { singleCashFlowItem } from "@/api/response.type"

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
    usePayerName: true,
    useFundMethod: true,
    useCurrency: true,
    useService: true,
    useAgentAccount: true,
    useEnableStatus: true
  })

  let { search, tableData, totalSize } = useSearch(getGetewayList)

  let catchQueryForm: Request.GetGatewayList
  async function onSubmit(queryForm: Request.GetGatewayList) {
    catchQueryForm = queryForm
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
      name: "type",
      label: t("table_header.fund_method"),
      field: "type",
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
      name: "master_count",
      label: t("table_header.activate_master_agent"),
      field: "master_count",
      sortable: false,
      align: "center"
    },
    {
      name: "enable",
      label: t("table_header.active_disabled"),
      field: "enable",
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

  const transferServiceType = (item: Response.GatewayItem) => {
    const { deposit, withdraw } = item
    if (deposit && withdraw) {
      return SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.DepositAndWithdrawalFlow]
    }
    if (deposit) {
      return SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.DepositFlow]
    }
    if (withdraw) {
      return SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.WithdrawalFlow]
    }
    return ""
  }

  const updateGatewayStatus = async (enable: boolean, id: number) => {
    const payload: Request.SetGetewayStstus = {
      id,
      enable
    }
    $q.loading.show()
    const { code, msg } = await setGetewayStstus(payload)
    if (code === 0) {
      $q.notify({
        color: "green",
        message: t("message.edit_success"),
        position: "top",
        timeout: 1000
      })
    } else {
      onSubmit(catchQueryForm)
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
    }
    $q.loading.hide()
  }

  // TODO: go edit
  const onAction = (row) => {
    console.log(row)
    router.push({
      name: "CashFlowListEdit",
      params: {
        id: row.id
      }
    })
  }

  // TODO: dialog and wait winnie agent list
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
