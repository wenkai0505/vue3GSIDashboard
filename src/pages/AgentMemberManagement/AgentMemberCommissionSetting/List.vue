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
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!--有效日期-->
              <q-td key="valid_time_start" :props="props">
                {{ genTimeFormat(props.row.valid_time_start, "yyyy-MM-dd HH:mm") }}~{{
                  genTimeFormat(props.row.valid_time_end, "yyyy-MM-dd HH:mm")
                }}
              </q-td>
              <!--傭金名稱-->
              <q-td key="commission_name" :props="props">
                {{ props.row.commission_name }}
              </q-td>
              <!--結算週期-->
              <q-td key="settle_cycle" :props="props">
                {{ props.row.settle_cycle }}
              </q-td>
              <!--派發方式-->
              <q-td key="reward_type" :props="props">
                {{ $t(REWARD_TYPE.I18nKeys[props.row.reward_type] || "common.unknow") }}
              </q-td>
              <!--權限等級-->
              <q-td key="currency" :props="props">
                {{ props.row.currency ? $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") : "" }}
              </q-td>

              <!-- 啟/停用 -->
              <q-td key="enable_or_disable" :props="props">
                <q-toggle
                  v-model="props.row.enable_or_disable"
                  color="green"
                  :false-value="0"
                  :true-value="1"
                  keep-color
                />
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="content_copy" color="secondary" @click="onCopy(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.copy") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="delete" color="grey" @click="onDelete(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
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

  <!-- 刪除彈窗 -->
  <!-- mainContent -->
  <dialog-comp v-model="deleteDialog" :configs="dialogConfigs.delete" :loading="deleteLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_delete_commission") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { REWARD_TYPE, CURRENCY_TYPE } from "@/utils/constants"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAgentMemberCommissionSetting } from "@/api/agentMemberManagements"
  import type { GetAgentMemberCommissionSetting } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"

  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useAgentCommissionStore } from "@/stores/agentCommissionStore"

  const { t } = useI18n()
  const agentCommissioStore = useAgentCommissionStore()

  const $q = useQuasar()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCommissionName: true,
    useCurrency: true,
    useRewardType: true,
    useEnableStatus: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.date_time_range"
  })

  let { search, tableData, totalSize } = useSearch(getAgentMemberCommissionSetting)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetAgentMemberCommissionSetting) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "valid_time_start",
      label: t("table_header.valid_time"),
      field: "valid_time_start",
      sortable: false,
      align: "center"
    },
    {
      name: "commission_name",
      label: t("table_header.commission_name"),
      field: "commission_name",
      sortable: false,
      align: "center"
    },
    {
      name: "settle_cycle",
      label: t("table_header.settle_cycle"),
      field: "settle_cycle",
      sortable: false,
      align: "center"
    },

    {
      name: "reward_type",
      label: t("table_header.reward_type"),
      field: "reward_type",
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
      name: "enable_or_disable",
      label: t("query_params.member_frozen_status"),
      field: "enable_or_disable",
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
  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    loading: deleteLoading,
    openLoading: openDeleteLoading,
    closeLoading: closeDeleteLoading
  } = useDialog()
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    delete: {
      dialogLabelI18nKey: "common.delete",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleDelete
    }
  })
  const dialogDataId = ref(0)
  function onDelete(row: GetAgentMemberCommissionSetting) {
    dialogDataId.value = row.id
    openDeleteDialog(row)
  }
  async function handleDelete() {
    $q.notify({
      type: "positive",
      message: t("message.delete_success"),
      position: "top",
      timeout: 300
    })
  }
  function onAction(row: GetAgentMemberCommissionSetting) {
    console.log(row.id)
    router.push({
      name: "AgentMemberCommissionSettingEdit",
      params: {
        id: row.id
      }
    })
  }

  async function onAdd() {
    await agentCommissioStore.initCommissionItem()
    router.push({
      name: "AgentMemberCommissionSettingAdd"
    })
  }

  function onCopy(row: GetAgentMemberCommissionSetting) {
    $q.notify({
      type: "positive",
      message: t("message.copy_completed"),
      position: "top",
      timeout: 300
    })
  }
</script>
