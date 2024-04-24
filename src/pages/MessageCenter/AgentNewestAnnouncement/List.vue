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
              <q-td key="title" :props="props">
                {{ props.row.title }}
              </q-td>
              <q-td key="content" :props="props">
                <q-btn flat fab-mini color="blue" @click="onRemove(props.row)">
                  {{ props.row.content }}
                </q-btn>
              </q-td>
              <q-td key="time" :props="props">
                {{ genTimeFormat(props.row.time) }}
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
    <template #label>
      <div>{{ $t("account_management.latest_annoucement") }}</div>
    </template>
    <template #mainContent>
      <div class="announcement-dialog q-px-sm">
        <div class="dialog-item">
          <span class="dialog-item-title">類型</span>
          <div class="dialog-item-content">遊戲消息</div>
        </div>
        <div class="dialog-item">
          <span class="dialog-item-title">公告時間</span>
          <div class="dialog-item-content">2023-01-01 13:59:11</div>
        </div>
        <div class="dialog-item">
          <span class="dialog-item-title">類型</span>
          <div class="dialog-item-content">08/22 WOW Gaming上線[OOOO]</div>
        </div>
        <div class="dialog-item">
          <span class="dialog-item-title">內容</span>
          <div class="dialog-item-content">
            08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW....08/22 WOW Gaming上線[OOOO]08/22 OW08/22 WOW
            Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW....08/22 WOW Gaming上線[OOOO]08/22 OW
          </div>
        </div>
      </div>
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
    { name: "id", label: t("table_header.id"), field: "id", sortable: true, align: "left" },
    { name: "type", label: t("table_header.type"), field: "type", sortable: true, align: "left" },
    { name: "title", label: t("table_header.title"), field: "title", sortable: false, align: "center" },
    { name: "content", label: t("table_header.content"), field: "content", sortable: false, align: "center" },
    {
      name: "time",
      label: t("table_header.announcement_time"),
      field: "Time",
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

<style lang="scss" scoped>
  .announcement-dialog {
    .dialog-item {
      padding: 0.5rem;
      display: flex;
      justify-content: space-between;
      &-title {
        margin-right: 2rem;
        width: 50%;
      }
      &-content {
        text-align: right;
      }
    }
  }
</style>
