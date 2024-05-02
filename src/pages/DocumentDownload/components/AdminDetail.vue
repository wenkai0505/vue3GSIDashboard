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

              <!-- 類型 -->
              <q-td key="file_type" :props="props">
                {{ $t(DOCUMENTDOWNLOAD_TYPE.I18nKeys[props.row.file_type] || "common.unknow") }}
              </q-td>
              <!-- 顯示對象 -->
              <q-td key="file_name" :props="props">
                {{ props.row.file_name }}
              </q-td>

              <!-- 標題 -->
              <q-td key="title" :props="props" @click="onDetail(props.row)">
                <q-btn flat fab-mini color="blue">
                  {{ props.row.title }}
                </q-btn>
              </q-td>

              <!-- 公告時間 -->
              <q-td key="time" :props="props">
                {{ genTimeFormat(props.row.file_start_time) }} ~ {{ genTimeFormat(props.row.file_end_time) }}
              </q-td>

              <!-- 啟/停用 -->
              <q-td key="enabled" :props="props">
                <q-toggle
                  v-if="props.row.enabled !== false"
                  v-model="props.row.enabled"
                  color="green"
                  :false-value="false"
                  :true-value="true"
                  :disable="true"
                  keep-color
                />
                <span v-else>--</span>
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="download" color="secondary" @click="onDownload(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.download") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onEdit(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="delete" color="grey" @click="onDownload(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.detail") }}</q-tooltip>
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
        <q-btn flat class="col-12 q-pa-xs flex" v-for="(item, index) in dialogData.view.file_list" :key="index">
          <div class="flex flex-row dw-left">
            <div class="q-pa-md">
              <span>{{ item }}</span>
            </div>
          </div>
          <q-btn flat icon="download" color="black" />
        </q-btn>
      </div>
    </template>
  </dialog-comp>
  <!-- 下載彈窗 -->
  <dialog-comp v-model="detailDialog" :configs="dialogConfigs.detail" :loading="detailLoading">
    <template #label>
      <div>{{ $t("account_management.file_download") }}</div>
    </template>
    <template #mainContent>
      <div>{{ $t("table_header.sure_download_document") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { CustomQTableProps, useQuasar } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { DOCUMENTDOWNLOAD_TYPE } from "@/utils/constants"
  import { getdocumentDownloadList } from "@/api/documentDownload"
  import type { GetdocumentDownloadList } from "@/api/request.type"
  import type { documentDownloadItem } from "@/api/response.type"
  import { useRoute, useRouter } from "vue-router"
  import { useEnv } from "src/hook/useEnv"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const $q = useQuasar()
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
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

  let tableColumn: CustomQTableProps["columns"] = [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "file_type",
      label: t("table_header.type"),
      field: "file_type",
      sortable: false,
      align: "center"
    },
    {
      name: "file_name",
      label: t("table_header.display_target"),
      field: "file_name",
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
      name: "enabled",
      label: t("table_header.enable_or_disable"),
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
  ]
  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
    view: {
      type: DialogType.VIEW,
      useActions: false
    },
    detail: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleDetail
    }
  })
  async function onDownload(row: documentDownloadItem) {
    dialogData.detail = row
    openDetailDialog(row)
  }
  const dialogData = reactive<{
    view: {
      file_list: any[]
    }
    detail: {}
  }>({
    view: {
      file_list: []
    },
    detail: {}
  })
  const {
    dialog: detailDialog,
    openDialog: openDetailDialog,
    loading: detailLoading,
    openLoading: openDetailLoading,
    closeLoading: closeDetailLoading,
    closeDialog: closeDetailDialog
  } = useDialog()

  async function handleDetail() {
    openDetailLoading()
    // 缺下載 api
    // const res = await downloadDocumentDownload()
    // if (res.code === 0) {
    $q.notify({
      type: "positive",
      message: t("message.download_successful"),
      position: "top",
      timeout: 300
    })
    closeDetailLoading()
    closeDetailDialog()
    // } else {
    //   $q.notify({
    //     type: "negative",
    //     message: res.msg,
    //     position: "top",
    //     timeout: 1000
    //   })
    // }
  }

  const { dialog: viewDialog, openDialog: openViewDialog, loading: viewLoading } = useDialog()

  const onDetail = (row: documentDownloadItem) => {
    dialogData.view.file_list = row.file_list
    openViewDialog()
  }
  function onEdit(row) {
    const { start, end } = route.query
    router.push({
      name: "DocumentDownloadEdit",
      params: {
        id: row.id
      },
      query: {
        start,
        end
      }
    })
  }
  function onAdd() {
    const { start, end } = route.query
    router.push({
      name: "DocumentDownloadAdd",
      query: {
        start,
        end
      }
    })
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
