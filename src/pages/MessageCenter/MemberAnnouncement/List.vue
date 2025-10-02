<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn @click="onAdd" v-if="permission.edit" class="btns btn-blue q-mr-sm">
            <q-icon class="q-mr-xs" size="xs" name="add" />
            {{ $t("btn.add") }}
          </q-btn>
        </div>
        <div class="table-container">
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
                <q-td key="announcement_type" :props="props">
                  {{
                    $t(
                      ANNOUNCEMENT_TYPE.I18nKeys[props.row.announcement_type as ANNOUNCEMENT_TYPE.Enums] ||
                        "common.unknow"
                    )
                  }}
                </q-td>
                <q-td key="title" :props="props">
                  {{ props.row.title }}
                </q-td>
                <q-td key="desc" :props="props">
                  <q-btn flat fab-mini color="blue" @click="onRemove(props.row)">
                    {{ props.row.desc }}
                  </q-btn>
                </q-td>
                <q-td key="time" :props="props">
                  {{ genTimeFormat(props.row.announcement_start_time) }} ~
                  {{ genTimeFormat(props.row.announcement_end_time) }}
                </q-td>
                <q-td key="action" :props="props">
                  <q-btn
                    flat
                    fab-mini
                    icon="settings"
                    color="secondary"
                    @click="onEdit(props.row)"
                    v-if="permission.edit"
                  >
                    <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                  </q-btn>
                  <q-btn flat fab-mini icon="delete" color="grey" @click="onRemove(props.row)" v-if="permission.edit">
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
        </div>
      </template>
    </query>
  </div>
  <!-- 刪除彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_delete_announcement") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { QTableProps, useQuasar } from "quasar"

  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { getMemberAnnouncementList, deleteAnnouncementDetail } from "@/api/announcement"
  import type { GetMemberAnnouncementList } from "@/api/request.type"
  import type { GetAnnouncementListDialog } from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { ANNOUNCEMENT_OBJECT, ANNOUNCEMENT_TYPE } from "@/utils/constants"
  import { useRoute, useRouter } from "vue-router"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { usePermission } from "@/hook/usePermission"

  const { permission } = usePermission()
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const $q = useQuasar()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useAnnouncementType: true,
    useDisplayObjectType: true,
    useKeyword: true,
    useDatePicker: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getMemberAnnouncementList)

  const { genTimeFormat } = useCommon()
  let catchQueryForm: GetMemberAnnouncementList
  async function onSubmit(queryForm: GetMemberAnnouncementList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => {
    const columns: QTableProps["columns"] = [
      {
        name: "announcement_type",
        label: t("table_header.type"),
        field: "announcement_type",
        sortable: false,
        align: "left"
      },
      {
        name: "title",
        label: t("table_header.title"),
        field: "title",
        sortable: false,
        align: "center"
      },
      {
        name: "desc",
        label: t("table_header.content"),
        field: "desc",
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
        name: "action",
        label: t("table_header.action"),
        field: "action",
        sortable: false,
        align: "center"
      }
    ]

    return permission.value.edit ? columns : columns.filter((column) => column.name !== "action")
  })

  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })
  async function onRemove(row: GetMemberAnnouncementList) {
    dialogData.remove.id = row.id
    openRemoveDialog(row)
  }

  const dialogData = reactive<{
    remove: []
  }>({
    remove: []
  })
  const {
    dialog: removeDialog,
    openDialog: openRemoveDialog,
    loading: removeLoading,
    openLoading: openRemoveLoading,
    closeLoading: closeRemoveLoading,
    closeDialog: closeRemove
  } = useDialog()

  async function handleRemove() {
    openRemoveLoading()

    const res = await deleteAnnouncementDetail(dialogData.remove)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.success"),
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
  function onEdit(row: GetMemberAnnouncementList) {
    const { start, end } = route.query
    router.push({
      name: "MemberAnnouncementEdit",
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
      name: "MemberAnnouncementAdd",
      query: {
        start,
        end
      }
    })
  }
</script>

<style lang="scss" scoped>
  .table-container {
    padding: 1rem;
    border-radius: 10px 10px 0 0;
    background-color: #fff;
  }
</style>
