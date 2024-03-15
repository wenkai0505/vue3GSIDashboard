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
                <q-btn v-if="props.row.is_sub !== false" class="q-mr-xs" @click="onEdit(props.row)">{{
                  props.row.id
                }}</q-btn>
                <span v-else>{{ props.row.id }}</span>
              </q-td>
              <!--帳號-->
              <q-td key="account" :props="props">
                {{ props.row.account }}
              </q-td>
              <!--名稱-->
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>
              <!--建立時間-->
              <q-td key="created_at" :props="props">
                <span v-if="props.row.is_sub !== false">{{
                  format(new Date(props.row.created_at), "yyyy-MM-dd HH:mm:ss")
                }}</span>
                <span v-else>--</span>
              </q-td>

              <!--權限等級-->
              <q-td key="role_id" :props="props">
                {{ getPermissionName(props.row.role_id) }}
              </q-td>
              <!--權限內容-->
              <q-td key="role_id" :props="props">
                <q-btn class="q-mr-xs btn-purple" outline @click="openPermissionDialog(props.row)">{{
                  props.row.role_id
                }}</q-btn>
              </q-td>
              <!-- 啟/停用 -->
              <q-td key="enabled" :props="props">
                <q-toggle
                  v-if="props.row.is_sub !== false"
                  v-model="props.row.enabled"
                  color="green"
                  :false-value="false"
                  :true-value="true"
                  :disable="true"
                  keep-color
                />
                <span v-else>--</span>
              </q-td>
              <!--狀態-->
              <q-td key="is_ban" :props="props">
                <div v-if="props.row.is_sub !== false">
                  <span v-if="props.row.is_ban === false" class="status_label status_unfrozen">{{
                    $t("common.un_frozen")
                  }}</span>
                  <span v-else class="status_label status_frozen">{{ $t("common.frozen") }}</span>
                </div>
                <span v-else>--</span>
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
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
  <!--<dialog-comp v-model="unbindDialog" :configs="dialogConfigs.unbind" :loading="unbindLoading">
    <template #mainContent>
      <div>
        {{ $t("table_header.unbind_account_content", { account: dialogData.unbind.member_account }) }}
      </div>
    </template>
  </dialog-comp>-->
  <!-- 刪除彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("table_header.delete_account_content") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAdminAccount, deleteAdminAccount, getAdminAccountPermission } from "@/api/adminAccount"
  import type { adminAccountPermissionItem } from "@/api/response.type"
  import type { GetAdminAccount } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"
  import PermissionDialog from "components/dialogs/PermissionDialog.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { format } from "date-fns"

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
    useFrozenStatus: true,
    usePermissionLevel: true,
    useName: true,
    usePhone: true,
    useEmail: true,
    customDateTimeLabelI18nKey: "query_params.date_time_range"
  })

  let { search, tableData, totalSize } = useSearch(getAdminAccount)
  const { genTimeFormat } = useCommon()

  let catchQueryForm: GetAdminAccount
  const permissionList: adminAccountPermissionItem[] = reactive([])

  async function onSubmit(queryForm: GetAdminAccount) {
    catchQueryForm = queryForm
    await search(queryForm)
  }
  onMounted(() => {
    //取得權限設定列表
    getPermissionList()
  })

  const getPermissionList = async () => {
    const sendData = { name: "", offset: 0, size: 100 }
    const { data } = await getAdminAccountPermission(sendData)

    if (!data || !Object.keys(data).length) {
      return
    }
    /* var test = [
      {
        id: 1,
        name: "finance13",
        perm_count: 1,
        status: 1,
        remark: "report only"
      }
    ]*/
    Object.assign(permissionList, data.list)
  }

  const getPermissionName = (roleId: number) => {
    const role = permissionList.find((item) => item.id === roleId)
    return role ? role.name : ""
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
      name: "account",
      label: t("table_header.account"),
      field: "account",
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
      name: "created_at",
      label: t("table_header.created_date"),
      field: "created_at",
      sortable: false,
      align: "center"
    },
    {
      name: "role_id",
      label: t("table_header.permission_level"),
      field: "role_id",
      sortable: false,
      align: "center"
    },
    {
      name: "role_id",
      label: t("table_header.permission_content"),
      field: "role_id",
      sortable: false,
      align: "center"
    },
    {
      name: "enabled",
      label: t("table_header.active_disabled"),
      field: "enabled",
      sortable: false,
      align: "center"
    },
    {
      name: "is_ban",
      label: t("table_header.status"),
      field: "is_ban",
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
    tableColumn = tableColumn.filter((item) => item.name !== "enabled" && item.name !== "display_target")
  }*/

  function onEdit(row: Response.adminAccountItem) {
    router.push({
      name: "BackofficeAccountListEdit",
      params: {
        id: row.id
      }
    })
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
    view: {
      type: DialogType.VIEW,
      useActions: false
    },
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })

  const dialogData = reactive<{
    remove: {
      id?: number
    }
    view: {
      permissionList: any[]
    }
  }>({
    remove: { id: 0 },
    view: { permissionList: [] }
  })

  const {
    dialog: removeDialog,
    openDialog: openRemoveDialog,
    loading: removeLoading,
    openLoading: openRemoveLoading,
    closeLoading: closeRemoveLoading,
    closeDialog: closeRemove
  } = useDialog()

  function onRemove(row: GetAdminAccount) {
    dialogData.remove.id = row.id
    openRemoveDialog(row.id)
  }

  async function handleRemove() {
    openRemoveLoading()

    const res = await deleteAdminAccount(dialogData.remove)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.delete_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
      closeRemoveLoading()
      closeRemove()
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 1000
      })
    }
  }
</script>
