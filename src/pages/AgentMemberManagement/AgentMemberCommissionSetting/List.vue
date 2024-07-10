<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start" v-if="permission.edit">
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
              <!--傭金名稱-->
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>
              <!--會員數量-->
              <q-td key="zero_level_count" :props="props">
                {{ props.row.zero_level_count }}
              </q-td>

              <!--結算週期-->
              <q-td key="billing_type" :props="props">
                <span v-if="props.row.billing_type === 'daily'">{{ $t("settlement_cycle.daily") }}</span>
                <span v-else>{{ $t("settlement_cycle.weekly") }}</span>
              </q-td>
              <!-- 啟/停用 -->
              <q-td key="enabled" :props="props">
                <q-toggle
                  v-model="props.row.enabled"
                  color="green"
                  :false-value="false"
                  :true-value="true"
                  :disable="!permission.edit"
                  keep-color
                  @update:model-value="updateEnable(props.row)"
                />
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn
                  flat
                  fab-mini
                  icon="settings"
                  color="secondary"
                  @click="onAction(props.row)"
                  v-if="permission.edit"
                >
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn
                  flat
                  fab-mini
                  icon="content_copy"
                  color="secondary"
                  @click="onDetail(props.row)"
                  v-if="props.row.zero_level_count > 0"
                >
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.detail") }}</q-tooltip>
                </q-btn>
                <!--<q-btn flat fab-mini icon="delete" color="grey" @click="onDelete(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
                </q-btn>-->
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
  import { getAgentMemberCommissionSettingList, updateAgentMemberCommissionSetting } from "@/api/agentMemberManagements"
  import type { GetAgentMemberCommissionSetting } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"

  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useAgentCommissionStore } from "@/stores/agentCommissionStore"
  import { SETTLEMENT_CYCLE } from "@/utils/constants"

  import { usePermission } from "@/hook/usePermission"

  const { permission } = usePermission()

  const { t } = useI18n()
  const agentCommissioStore = useAgentCommissionStore()

  const $q = useQuasar()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCommissionName: true,
    useEnableStatus: true,
    useMemberAccount: true,
    customDateTimeLabelI18nKey: "query_params.date_time_range"
  })

  let { search, tableData, totalSize } = useSearch(getAgentMemberCommissionSettingList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetAgentMemberCommissionSetting) {
    if (!queryForm.memberAccount) {
      await search(queryForm)
    } else {
      router.push({
        name: "AgentMemberCommissionSettingLevel0Detail",
        params: {
          commission_id: queryForm.memberAccount
        },
        query: {
          commission_name: ""
        }
      })
    }
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "name",
      label: t("table_header.commission_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "zero_level_count",
      label: t("table_header.number_level_0_agents"),
      field: "zero_level_count",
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
      name: "enabled",
      label: t("query_params.member_frozen_status"),
      field: "enabled",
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

  function onDetail(row: GetAgentMemberCommissionSetting) {
    router.push({
      name: "AgentMemberCommissionSettingLevel0Detail",
      params: {
        commission_id: row.id
      },
      query: {
        commission_name: row.name
      }
    })
  }

  const updateEnable = async (row: { id: number; enabled: boolean }) => {
    let sendData = {
      id: row.id,
      enabled: row.enabled
    }
    const res = await updateAgentMemberCommissionSetting(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }
</script>
