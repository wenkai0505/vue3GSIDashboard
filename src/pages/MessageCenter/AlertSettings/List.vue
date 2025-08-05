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
  import { getInvitationBounsList, deletePromotionItem } from "@/api/invitationBouns"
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
  const { genTimeFormat } = useCommon()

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
        name: "alert_interval",
        label: t("query_params.alert_interval"),
        field: "alert_interval",
        sortable: false,
        align: "center"
      },
      {
        name: "alert_lower_limit",
        label: t("query_params.alert_lower_limit"),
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
        name: "enabled",
        label: t("table_header.enable_or_disable"),
        field: "enabled",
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

  let { search, tableData, totalSize } = useSearch(getInvitationBounsList)
  let catchQueryForm: Request.GetInvitationBonusList
  async function onSubmit(queryForm: Request.GetInvitationBonusList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  function onAction(row: { id: number }) {
    router.push({
      name: "InvitationBonusSettingEdit",
      params: {
        id: row.id
      }
    })
  }
  function convertRewardType(isAutoPayout: number): REWARD_TYPE.Enums {
    if (isAutoPayout === 1) {
      return REWARD_TYPE.Enums.Auto
    } else {
      return REWARD_TYPE.Enums.Manual
    }
  }

  async function onAdd() {
    await invitationBonusStore.initItem()
    invitationBonusStore.invitationBonusItem.i18n = siteStore.langList.map((lang) => {
      return {
        language: lang.label,
        title: "",
        description_page: "",
        images: ""
      }
    })

    router.push({
      name: "InvitationBonusSettingAdd"
    })
  }
  async function onDragEnd() {
    // TODO: call api
    // onSubmit(catchQueryForm)
  }

  function onDelete(item: Response.generalPromotionListItem) {
    dialogDataId.value = item.id
    openDeleteDialog(item)
  }
  async function handleDelete() {
    openDeleteLoading()
    try {
      const { code, msg } = await deletePromotionItem(dialogDataId.value)
      if (code === 0) {
        onSubmit(catchQueryForm)
        $q.notify({
          type: "positive",
          message: t("message.delete_success"),
          position: "top",
          timeout: 300
        })
      } else {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 300
        })
      }
    } catch (error) {
      closeDeleteLoading()
    }
    closeDeleteLoading()
    closDeleteDialog()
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

<style lang="scss" scoped>
  ::v-deep(.custom-hide) {
    display: none;
  }
</style>
