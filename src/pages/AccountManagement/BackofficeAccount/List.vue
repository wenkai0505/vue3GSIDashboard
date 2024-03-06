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
              <!-- NO. -->
              <q-td key="id" :props="props">
                {{ props.row.id }}
              </q-td>
              <!--帳號-->
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <!--名稱-->
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>
              <!--建立時間-->
              <q-td key="update_time" :props="props">
                {{ genTimeFormat(props.row.update_time, "yyyy-MM-dd HH:mm") }}
              </q-td>
              <!--權限等級-->
              <q-td key="permission_level" :props="props">
                {{ props.row.permission_level }}
              </q-td>
              <!--權限內容-->
              <q-td key="permission_content" :props="props">
                <q-btn class="q-mr-xs btn-purple" outline @click="openPermissionDialog(props.row)">{{
                  props.row.permission_content
                }}</q-btn>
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
              <!--狀態-->
              <q-td key="status" :props="props">
                <span v-if="props.row.status == 0" class="status_label status_unfrozen">{{
                  $t("common.un_frozen")
                }}</span>
                <span v-else class="status_label status_frozen">{{ $t("common.frozen") }}</span>
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn v-if="props.row.verify_binding" flat fab-mini color="red" @click="onUnbind(props.row)">
                  {{ $t("common.unbind") }}
                </q-btn>
                <q-btn v-else flat fab-mini color="blue" @click="onBind(props.row)">
                  {{ $t("common.verify_binding") }}
                </q-btn>
                <q-btn flat fab-mini color="blue" @click="onEdit(props.row)">
                  {{ $t("btn.edit") }}
                </q-btn>
                <q-btn flat fab-mini color="red" @click="onRemove(props.row)">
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

  <PermissionDialog v-model="openPermission" />
  <!-- 解綁彈窗 -->
  <dialog-comp v-model="unbindDialog" :configs="dialogConfigs.unbind" :loading="unbindLoading">
    <template #mainContent>
      <div>
        {{ $t("table_header.unbind_account_content", { account: dialogData.unbind.member_account }) }}
      </div>
    </template>
  </dialog-comp>
  <!-- 刪除彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("table_header.delete_account_content") }}</div>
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

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAdminAccount } from "@/api/adminAccount"
  import type * as Response from "@/api/response.type"
  import type { GetAdminAccount } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"
  import PermissionDialog from "components/dialogs/PermissionDialog.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const { t } = useI18n()
  const $q = useQuasar()

  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE
  const openPermission = ref(false)
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useEnableStatus: true,
    useMemberFrozenStatus: true,
    usePermissionLevel: true,
    useName: true,
    usePhone: true,
    useEmail: true,
    customDateTimeLabelI18nKey: "query_params.date_time_range"
  })

  let { search, tableData, totalSize } = useSearch(getAdminAccount)
  const { genTimeFormat } = useCommon()

  let catchQueryForm: GetAdminAccount
  async function onSubmit(queryForm: GetAdminAccount) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "member_account",
      label: t("table_header.account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "name",
      label: t("table_header.member_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "update_time",
      label: t("table_header.created_date"),
      field: "update_time",
      sortable: false,
      align: "center"
    },
    {
      name: "permission_level",
      label: t("table_header.permission_level"),
      field: "permission_level",
      sortable: false,
      align: "center"
    },
    {
      name: "permission_content",
      label: t("table_header.permission_content"),
      field: "permission_content",
      sortable: false,
      align: "center"
    },
    {
      name: "enable_or_disable",
      label: t("table_header.active_disabled"),
      field: "enable_or_disable",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.status"),
      field: "status",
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

  //判斷不同appMode哪些欄位顯示跟隱藏
  /*if (appMode != "admin") {
    queryConfigs.useStatus = false
    queryConfigs.useDatePicker = false
    tableColumn = tableColumn.filter((item) => item.name !== "enable_or_disable" && item.name !== "display_target")
  }*/

  function onUnbind(row: Response.adminAccountItem) {
    dialogData.unbind = row
    openUnbindDialog(row)
  }
  function onBind(row: Response.adminAccountItem) {
    console.log("onBind", row)
  }
  function onEdit(row: Response.adminAccountItem) {
    router.push({
      name: "BackofficeAccountListEdit",
      params: {
        id: row.id
      }
    })
  }
  function onRemove(row: Response.adminAccountItem) {
    dialogData.remove = row
    openRemoveDialog(row)
  }
  function openPermissionDialog(item: GetAdminAccount) {
    openPermission.value = true
  }

  function onAdd() {
    router.push({
      name: "BackofficeAccountListAdd"
    })
  }

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    unbind: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleUnbind
    },
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })

  const dialogData = reactive({
    unbind: {} as Response.adminAccountItem,
    remove: {} as Response.adminAccountItem
  })

  const {
    dialog: unbindDialog,
    openDialog: openUnbindDialog,
    loading: unbindLoading,
    openLoading: openUnbindLoading,
    closeLoading: closeUnbindLoading
  } = useDialog()

  const {
    dialog: removeDialog,
    openDialog: openRemoveDialog,
    loading: removeLoading,
    openLoading: openRemoveLoading,
    closeLoading: closeRemoveLoading
  } = useDialog()

  async function handleUnbind() {
    openUnbindLoading()
    // call api
    onSubmit(catchQueryForm)
    $q.notify({
      type: "positive",
      message: t("message.unbind_success"),
      position: "top",
      timeout: 300
    })
    closeUnbindLoading()
  }
  async function handleRemove() {
    openRemoveLoading()
    // call api
    onSubmit(catchQueryForm)
    $q.notify({
      type: "positive",
      message: t("message.delete_success"),
      position: "top",
      timeout: 300
    })
    closeRemoveLoading()
  }
</script>
