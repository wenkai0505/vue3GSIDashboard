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
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!-- NO. -->
              <q-td key="id" :props="props">
                {{ props.row.id }}
              </q-td>

              <!-- 類型 -->
              <q-td key="type" :props="props">
                {{ $t(DOCUMENTDOWNLOAD_TYPE.I18nKeys[props.row.type] || "common.unknow") }}
              </q-td>

              <!-- 顯示對象 -->
              <q-td key="display_target" :props="props">
                {{ props.row.display_target }}
              </q-td>
              <!-- 標題 -->
              <q-td key="title" :props="props" @click="onDownload(props.row)">
                <q-btn flat fab-mini color="blue">
                  {{ props.row.title }}
                </q-btn>
              </q-td>

              <!-- 公告時間 -->
              <q-td key="time" :props="props">
                {{ genTimeFormat(props.row.announcement_time) }}
              </q-td>
              <!-- 啟/停用 -->
              <q-td key="enable_or_disable" :props="props">
                <q-toggle
                  v-model="props.row.enable_or_disable"
                  color="green"
                  disable
                  :false-value="0"
                  :true-value="1"
                  keep-color
                />
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="download" color="secondary" @click="onDownload(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.download") }}</q-tooltip>
                </q-btn>
                <q-btn
                  v-if="appMode == 'admin'"
                  flat
                  fab-mini
                  icon="settings"
                  color="secondary"
                  @click="onDownload(props.row)"
                >
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn v-if="appMode == 'admin'" flat fab-mini icon="delete" color="grey" @click="onRemove(props.row)">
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
  <!-- 彈窗 -->
  <dialog-comp v-model="viewDialog" :configs="dialogConfigs.view" :loading="viewLoading">
    <template #label>
      <div>{{ $t("dialog.file_download") }}</div>
    </template>
    <template #mainContent>
      <!-- 內容 -->
      <div class="row">
        <q-btn flat class="col-12 q-pa-xs flex" v-for="(item, index) in dialogData.view.download_list" :key="index">
          <div class="flex flex-row dw-left">
            <q-btn flat icon="description" class="icon" />
            <div class="q-pa-md">
              <span>{{ item.title }}</span>
            </div>
          </div>
          <q-btn flat icon="download" color="black" />
        </q-btn>
      </div>
    </template>
  </dialog-comp>
  <!-- 刪除彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("table_header.delete_permission_content") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { DOCUMENTDOWNLOAD_TYPE } from "@/utils/constants"
  import { getdocumentDownloadList } from "@/api/documentDownload"
  import type { GetdocumentDownloadList } from "@/api/request.type"
  import type { documentDownloadItem } from "@/api/response.type"

  import { useEnv } from "src/hook/useEnv"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const $q = useQuasar()
  const { t } = useI18n()
  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDocumentType: true,
    useDisplayObjectType: true,
    useKeyword: true,
    useEnableStatus: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.date_time_range"
  })

  let { search, tableData, totalSize } = useSearch(getdocumentDownloadList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetdocumentDownloadList) {
    await search(queryForm)
  }

  let tableColumn: QTableProps["columns"] = [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "type",
      label: t("table_header.type"),
      field: "type",
      sortable: false,
      align: "center"
    },
    {
      name: "display_target",
      label: t("table_header.display_target"),
      field: "type",
      sortable: false,
      align: "center"
    },
    {
      name: "title",
      label: t("table_header.title"),
      field: "title",
      sortable: false,
      align: "center"
    },
    {
      name: "time",
      label: t("table_header.announcement_time"),
      field: "time",
      sortable: false,
      align: "center"
    },
    {
      name: "enable_or_disable",
      label: t("table_header.enable_or_disable"),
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
  ]
  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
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
  function onRemove(row: documentDownloadItem) {
    dialogData.remove = row
    openRemoveDialog(row)
  }
  const dialogData = reactive<{
    view: {
      download_list: any[]
    }
    remove: {}
  }>({
    view: {
      download_list: []
    },
    remove: {}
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
    //onSubmit(catchQueryForm)
    $q.notify({
      type: "positive",
      message: t("message.delete_success"),
      position: "top",
      timeout: 300
    })
    closeRemoveLoading()
  }

  const { dialog: viewDialog, openDialog: openViewDialog, loading: viewLoading } = useDialog()

  const onDownload = (row: documentDownloadItem) => {
    dialogData.view.download_list = row.download_list
    openViewDialog()
  }
</script>
<style scoped>
  .dw-left {
    width: 270px;
    .icon {
      width: 10px;
    }
  }
</style>
