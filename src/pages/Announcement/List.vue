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
              <q-td key="type" :props="props">
                {{ $t(ANNOUNCEMENT_TYPE.I18nKeys[props.row.type as ANNOUNCEMENT_TYPE.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="object" :props="props">
                {{ $t(ANNOUNCEMENT_OBJECT.I18nKeys[props.row.object as ANNOUNCEMENT_OBJECT.Enums] || "common.unknow") }}
              </q-td>

              <q-td key="title" :props="props">
                {{ props.row.title }}
              </q-td>
              <q-td key="content" :props="props">
                {{ props.row.content }}
              </q-td>
              <q-td key="time" :props="props">
                {{ genTimeFormat(props.row.time) }}
              </q-td>
              <q-td key="enable_disable" :props="props">
                <q-toggle v-model="props.row.enable_disable" color="green" />
              </q-td>
              <q-td key="action" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onEdit(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="delete" color="grey" @click="onRemove(props.row)">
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
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("table_header.delete_permission_content") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { QTableProps, useQuasar } from "quasar"
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"

  import { getAnnouncementList } from "@/api/announcement"
  import type { GetAnnouncementList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { ANNOUNCEMENT_OBJECT, ANNOUNCEMENT_TYPE } from "@/utils/constants"
  import { useRouter } from "vue-router"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const { t } = useI18n()
  const router = useRouter()
  const $q = useQuasar()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useAnnouncementType: true,
    useDisplayObjectType: true,
    useKeyword: true,
    useEnableStatus: true,
    useDatePicker: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getAnnouncementList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetAnnouncementList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    { name: "id", label: t("table_header.sequence"), field: "id", sortable: true, align: "left" },
    { name: "type", label: t("table_header.type"), field: "type", sortable: true, align: "left" },
    { name: "object", label: t("table_header.announcement_target"), field: "object", sortable: true, align: "left" },
    { name: "title", label: t("table_header.title"), field: "title", sortable: false, align: "center" },
    { name: "content", label: t("table_header.content"), field: "content", sortable: false, align: "center" },
    {
      name: "time",
      label: t("table_header.announcement_time"),
      field: "Time",
      sortable: false,
      align: "center"
    },
    {
      name: "enable_disable",
      label: t("table_header.active_disabled"),
      field: "enable_disable",
      sortable: false,
      align: "center"
    },
    {
      name: "action",
      label: t("table_header.action"),
      field: "action",
      sortable: false,
      align: "center"
    }
  ])
  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })
  function onRemove(row: GetAnnouncementList) {
    dialogData.remove = row
    openRemoveDialog(row)
  }
  const dialogData = reactive<{
    remove: {}
  }>({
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
  function onEdit(row: GetAnnouncementList) {
    router.push({
      name: "AnnouncementEdit",
      params: {
        id: row.id
      }
    })
  }
  function onAdd() {
    router.push({
      name: "AnnouncementAdd"
    })
  }
</script>
