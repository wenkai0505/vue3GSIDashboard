<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onAdd" v-if="permission.edit">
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
              <q-td key="currency_id" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency_id as CURRENCY_TYPE.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="schedule_type" :props="props">
                <template v-if="props.row.schedule_type === 1">
                  {{ $t("edit_form.realtime") }}
                </template>
                <template v-else>
                  {{ $t("edit_form.daily") }}
                </template>
              </q-td>
              <q-td key="lower_limit" :props="props">
                {{ moneyFormat(props.row.lower_limit, 2) }}
              </q-td>
              <q-td key="upper_limit" :props="props">
                {{ moneyFormat(props.row.upper_limit, 2) }}
              </q-td>

              <!-- 啟/停用 -->
              <q-td key="is_enabled" :props="props">
                <q-toggle
                  v-model="props.row.is_enabled"
                  color="green"
                  :false-value="false"
                  :true-value="true"
                  :disable="!permission.edit"
                  keep-color
                  @update:model-value="updateEnable(props.row)"
                />
              </q-td>
              <!--
              <q-td key="status" :props="props">
                {{ $t(GIFT_RECEIVE_STATUS.I18nKeys[props.row.status as GIFT_RECEIVE_STATUS.Enums] || "common.unknow") }}
              </q-td>-->
              <q-td key="created_at" :props="props">
                {{ genTimeFormat(props.row.created_at) }}
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("common.detail") }}</q-btn>
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("common.detail") }}</q-btn>
                <q-btn class="q-mr-xs" color="grey" @click="onDelete(props.row)">
                  {{ $t("btn.remove") }}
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
  <dialog-comp v-model="deleteDialog" :configs="dialogConfigs.delete" :loading="deleteLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_delete_event") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { CustomQTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { format } from "date-fns"
  import { VueDraggableNext } from "vue-draggable-next"
  import { useInvitationBonusStore } from "@/stores/invitationBonusStore"
  import { useLanguageStore } from "@/stores/languageStore"
  import { useWalletBouns } from "@/hook/useWalletBouns"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { getWarningList, updateWarningEnabled, deleteWarning } from "@/api/warningSetting"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { CURRENCY_TYPE, REWARD_TYPE } from "@/utils/constants"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useSiteStore } from "@/stores/siteStore"
  import { usePermission } from "@/hook/usePermission"
  import { useCommon } from "@/hook/useCommon"

  const { permission } = usePermission()
  const siteStore = useSiteStore()
  const { walletSwitch } = useWalletBouns()
  const router = useRouter()
  const { t } = useI18n()
  const $q = useQuasar()
  const invitationBonusStore = useInvitationBonusStore()
  const { genTimeFormat, moneyFormat } = useCommon()

  const languageStore = useLanguageStore()
  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    closeDialog: closDeleteDialog,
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
  const disabledDrag = ref(true)

  const tableColumn = computed<CustomQTableProps["columns"]>(() => {
    const columns: CustomQTableProps["columns"] = [
      {
        name: "currency_id",
        label: t("table_header.currency"),
        field: "currency_id",
        sortable: false,
        align: "center"
      },
      {
        name: "schedule_type",
        label: t("table_header.alert_interval"),
        field: "schedule_type",
        sortable: false,
        align: "center"
      },
      {
        name: "alert_lower_limit",
        label: t("table_header.alert_lower_limit"),
        field: "alert_lower_limit",
        sortable: false,
        align: "center"
      },
      {
        name: "alert_upper_limit",
        label: t("table_header.alert_upper_limit"),
        field: "alert_upper_limit",
        sortable: false,
        align: "center"
      },
      {
        name: "is_enabled",
        label: t("table_header.enable_or_disable"),
        field: "is_enabled",
        sortable: false,
        align: "center"
      },

      {
        name: "actions",
        label: t("table_header.actions"),
        field: "actions",
        sortable: false,
        align: "center"
      }
    ]

    // 如果無編輯權限 actions 移除
    return permission.value.edit ? columns : columns.filter((column) => column.name !== "actions")
  })

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true
    }
    return baseConfig
  })

  let { search, tableData, totalSize } = useSearch(getWarningList)
  let catchQueryForm: Request.getWarningList
  async function onSubmit(queryForm: Request.getWarningList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  function onAction(row: { id: number }) {
    router.push({
      name: "AlertSettingsEdit",
      params: {
        id: row.id
      }
    })
  }

  async function onAdd() {
    router.push({
      name: "AlertSettingsAdd"
    })
  }

  function onDelete(row: Request.getWarningList) {
    dialogDataId.value = row.id
    openDeleteDialog(row)
  }
  async function handleDelete() {
    openDeleteLoading()

    const { search, status } = useSearch(deleteWarning)
    await search(dialogDataId.value)
    if (status.value) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
    }

    closeDeleteLoading()
    closDeleteDialog()
  }

  const updateEnable = async (row: Request.getWarningList) => {
    const { search, status } = useSearch(updateWarningEnabled)
    await search(row)
    if (status.value) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
    }
  }
</script>

<style lang="scss" scoped>
  ::v-deep(.custom-hide) {
    display: none;
  }
</style>
