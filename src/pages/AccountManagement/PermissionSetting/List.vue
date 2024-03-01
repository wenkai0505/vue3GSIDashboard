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
              <!--名稱-->
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>

              <!--權限內容-->
              <q-td key="perm_count" :props="props">
                <q-btn class="q-mr-xs btn-purple" outline @click="openPermissionDialog(props.row)">{{
                  props.row.perm_count
                }}</q-btn>
              </q-td>
              <!-- 啟/停用 -->
              <q-td key="status" :props="props">
                <q-toggle
                  v-model="props.row.status"
                  color="green"
                  :false-value="0"
                  :true-value="1"
                  keep-color
                  @click="updateStatus(props.row)"
                />
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini color="blue" @click="onEdit(props.row)">
                  {{ $t("btn.edit") }}
                </q-btn>
                <q-btn flat fab-mini color="red" @click="onRemove(props.row)">
                  {{ $t("btn.remove") }}
                </q-btn>
                <q-btn flat fab-mini color="blue" @click="onCopy(props.row)">
                  {{ $t("btn.copy") }}
                </q-btn>
              </q-td>
              <!--備註-->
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
  <PermissionDialog v-model="openPermission" />
  <!-- 刪除彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("table_header.delete_permission_content") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { useRouter } from "vue-router"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAdminAccountPermission, UpdateAdminAccountPermissionStatue } from "@/api/adminAccount"
  import type { GetAdminAccountPermission } from "@/api/request.type"
  import type { adminAccountPermissionItem } from "@/api/response.type"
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
    useName: true
  })

  let { search, tableData, totalSize } = useSearch(getAdminAccountPermission)

  let catchQueryForm: GetAdminAccountPermission
  async function onSubmit(queryForm: GetAdminAccountPermission) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "name",
      label: t("table_header.name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "perm_count",
      label: t("table_header.permission_content"),
      field: "perm_count",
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
      label: t("table_header.function"),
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

  //判斷不同appMode哪些欄位顯示跟隱藏
  /*if (appMode != "admin") {
    queryConfigs.useStatus = false
    queryConfigs.useDatePicker = false
    tableColumn = tableColumn.filter((item) => item.name !== "enable_or_disable" && item.name !== "display_target")
  }*/

  function onCopy(row: adminAccountPermissionItem) {
    console.log("onCopy", row)
  }
  function onEdit(row: adminAccountPermissionItem) {
    console.log(row.id)
    router.push({
      name: "PermissionSettingListEdit",
      params: {
        id: row.id
      }
    })
  }
  function onRemove(row: GetAdminAccountPermission) {
    dialogData.remove = row
    openRemoveDialog(row)
  }
  function openPermissionDialog(item: GetAdminAccountPermission) {
    openPermission.value = true
  }
  function onAdd() {
    router.push({
      name: "PermissionSettingListAdd"
    })
  }

  const updateStatus = async (row: adminAccountPermissionItem) => {
    let sendData = {
      id: row.id,
      mode: ""
    }
    if (row.status === 0) {
      sendData.mode = "disable"
    } else {
      sendData.mode = "enable"
    }
    const res = await UpdateAdminAccountPermissionStatue(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })

  const dialogData = reactive({
    remove: {} as GetAdminAccountPermission
  })

  const {
    dialog: removeDialog,
    openDialog: openRemoveDialog,
    loading: removeLoading,
    openLoading: openRemoveLoading,
    closeLoading: closeRemoveLoading
  } = useDialog()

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
