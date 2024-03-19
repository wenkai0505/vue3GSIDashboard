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
                <q-btn color="main-color" @click="onDialogOpen(props.row)">
                  <span v-if="appMode === ENV_MODE_ENUM.ADMIN">{{ props.row.master_count }}</span>
                  <span v-if="appMode === ENV_MODE_ENUM.GENERAL_AGENT">{{ props.row.agent_count }}</span>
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
                <q-btn flat fab-mini color="blue" @click="onEdit(props.row)">
                  {{ $t("btn.edit") }}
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
  <dialog-comp
    v-model="gatewayAgentDialog"
    :configs="dialogConfigs.list"
    :loading="gatewayAgentLoading"
    @hide="onDialogClose"
  >
    <template #mainContent>
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="showAgentList"
        :columns="agentTableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <!-- NO. -->
            <q-td key="id" :props="props">
              {{ props.row.id }}
            </q-td>
            <q-td key="agent_code" :props="props">
              {{ props.row.agent_code }}
            </q-td>
            <q-td key="title" :props="props">
              {{ props.row.title }}
            </q-td>
            <q-td key="display_name" :props="props">
              {{ props.row.display_name }}
            </q-td>
            <q-td key="contact" :props="props">
              {{ props.row.contact }}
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
  import { reactive, computed, onMounted, ref } from "vue"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useCashFlowStore } from "@/stores"
  import { useEnv, ENV_MODE_ENUM } from "@/hook/useEnv"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { getAdminAgentList, getGeneralAgentList } from "@/api/common"
  import { getGatewayList, setGatewayInfo, getGatewayDetail } from "@/api/paymentGateway"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { FUND_METHOD_TYPE, SERVICE_TYPE, CURRENCY_TYPE } from "@/utils/constants"

  const router = useRouter()
  const { t } = useI18n()
  const $q = useQuasar()
  const { appMode } = useEnv()
  const cashFlowStore = useCashFlowStore()

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      usePayerName: true,
      useFundMethod: true,
      useCurrency: true,
      useService: true,
      useEnableStatus: true
    }
    if (appMode === ENV_MODE_ENUM.ADMIN) {
      baseConfig.useAdminAgentAccount = true
    }
    if (appMode === ENV_MODE_ENUM.GENERAL_AGENT) {
      baseConfig.useAgentAccount = true
    }

    return baseConfig
  })

  const tableHeaderAgentTitle = computed(() => {
    if (appMode === ENV_MODE_ENUM.ADMIN) {
      return t("table_header.activate_master_agent")
    }
    if (appMode === ENV_MODE_ENUM.GENERAL_AGENT) {
      return t("common.open_proxy")
    }
    return ""
  })

  const tableColumn = computed<QTableProps["columns"]>(() => {
    const column: QTableProps["columns"] = [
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
        label: tableHeaderAgentTitle.value,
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
      }
    ]
    if (appMode === ENV_MODE_ENUM.ADMIN) {
      column.push({
        name: "remark",
        label: t("table_header.remark"),
        field: "remark",
        sortable: false,
        align: "center"
      })
    }
    return column
  })

  const agentTableColumn = computed<QTableProps["columns"]>(() => {
    const headerAgentCode =
      appMode === ENV_MODE_ENUM.ADMIN ? t("table_header.master_agent_ID") : t("table_header.agent_ID")
    const headerDisplayName =
      appMode === ENV_MODE_ENUM.ADMIN ? t("table_header.master_agent_account") : t("table_header.agent_account")
    const headerTitle =
      appMode === ENV_MODE_ENUM.ADMIN ? t("table_header.master_agent_name") : t("table_header.agent_name")
    return [
      {
        name: "id",
        label: t("table_header.id"),
        field: "id",
        sortable: false,
        align: "center"
      },
      {
        name: "agent_code",
        label: headerAgentCode,
        field: "agent_code",
        sortable: false,
        align: "center"
      },
      {
        name: "display_name",
        label: headerDisplayName,
        field: "display_name",
        sortable: false,
        align: "center"
      },
      {
        name: "title",
        label: headerTitle,
        field: "title",
        sortable: false,
        align: "center"
      },
      {
        name: "contact",
        label: t("common.contact_person"),
        field: "contact",
        sortable: false,
        align: "center"
      }
    ]
  })

  const agentList = ref<Response.GetAdminAgentList>([])
  const showAgentList = ref<Response.GetAdminAgentList>([])

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    list: {
      // dialogLabelI18nKey: "common.open_proxy", //代理
      dialogLabelI18nKey: tableHeaderAgentTitle.value,
      showLabelCloseBtn: true,
      type: DialogType.VIEW
    }
  })

  const { dialog: gatewayAgentDialog, openDialog: openGatewayAgentDialog, loading: gatewayAgentLoading } = useDialog()

  let { search, tableData, totalSize } = useSearch(getGatewayList)

  let catchQueryForm: Request.GetGatewayList
  const onSubmit = async (queryForm: Request.GetGatewayList) => {
    catchQueryForm = queryForm
    await search(queryForm)
  }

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
    const payload: Request.SetGatewayInfo = {
      id,
      enable
    }
    $q.loading.show()
    const { code, msg } = await setGatewayInfo(payload)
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

  const onAdd = () => {
    cashFlowStore.initGatewayItem()
    router.push({
      name: "CashFlowListAdd"
    })
  }

  const onEdit = (row: Response.GatewayItem) => {
    router.push({
      name: "CashFlowListEdit",
      params: {
        id: row.id
      }
    })
  }

  const onDialogOpen = async (item: Response.GatewayItem) => {
    if (appMode === ENV_MODE_ENUM.ADMIN && item.master_count <= 0) {
      return
    }
    if (appMode === ENV_MODE_ENUM.GENERAL_AGENT && item.agent_count <= 0) {
      return
    }
    $q.loading.show()
    const payload: Request.GetGatewayDetail = {
      id: item.id
    }
    const { code, data } = await getGatewayDetail(payload)
    if (code === 0) {
      const { master_ids, agent_ids } = data
      let ids: number[] = []
      if (appMode === ENV_MODE_ENUM.ADMIN) {
        ids = master_ids
      }
      if (appMode === ENV_MODE_ENUM.GENERAL_AGENT) {
        ids = agent_ids
      }
      showAgentList.value = agentList.value.filter((e) => ids.includes(e.id as number))
      showAgentList.value.length > 0 && openGatewayAgentDialog(item)
    }
    $q.loading.hide()
  }

  const onDialogClose = () => {
    showAgentList.value = []
  }

  const getAgentList = async () => {
    const getListApi = appMode === ENV_MODE_ENUM.ADMIN ? getAdminAgentList : getGeneralAgentList
    const { code, data } = await getListApi()
    if (code === 0) {
      agentList.value = data.list
    }
  }

  onMounted(() => {
    if (appMode !== ENV_MODE_ENUM.AGENT) {
      getAgentList()
    }
  })
</script>
