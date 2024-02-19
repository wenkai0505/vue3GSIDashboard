<template>
  <div class="q-pa-md">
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
          <q-td key="sequence" :props="props">
            {{ props.row.sequence }}
          </q-td>
          <q-td key="type" :props="props">
            {{ t(SITE_MESSAGE_TYPE.I18nKeys[props.row.type as SITE_MESSAGE_TYPE.Enums]) }}
          </q-td>
          <q-td key="title" :props="props">
            {{ props.row.title }}
          </q-td>
          <q-td key="content" :props="props">
            {{ props.row.content }}
          </q-td>
          <q-td key="send_time" :props="props">
            {{ genTimeFormat(props.row.send_time) }}
          </q-td>
          <q-td key="status" :props="props">
            {{ props.row.status }}
          </q-td>
          <!-- 功能 -->
          <q-td key="actions" :props="props">
            <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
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

    <q-card-actions class="q-py-md" align="center">
      <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
        {{ $t("btn.cancel") }}
      </q-btn>
      <q-btn color="main-color" class="btnSubmit" :loading="isLoading">{{ $t("btn.check") }}</q-btn>
    </q-card-actions>
  </div>

  <!-- 編輯彈窗 -->
  <dialog-comp v-model="EditDialog" :configs="dialogConfigs.edit" :loading="editLoading">
    <template #label>
      <div>{{ $t("common.edit_site_message") }}</div>
    </template>
    <template #mainContent>
      <!-- 類別 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("table_header.type") }}</div>
        <div class="col-12 col-sm-9">
          <q-select v-model="dialogData.edit.type" :options="typeDropdownList" dense emit-value map-options outlined />
        </div>
      </div>
      <!-- 發送時間 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("edit_form.send_time") }}</div>
        <div class="col-12 col-sm-9">
          <q-input v-model="dialogData.edit.send_time" outlined>
            <template #prepend>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="dialogData.edit.send_time" mask="YYYY-MM-DD">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>
      </div>
      <!-- 標題 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("table_header.title") }}</div>
        <div class="col-12 col-sm-9">
          <q-input v-model="dialogData.edit.title" outlined />
        </div>
      </div>
      <!-- 內容 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("table_header.content") }}</div>
        <div class="col-12 col-sm-9">
          <Editor :model-value="dialogData.edit.content" @update:model-value="handelEditor" />
        </div>
      </div>
    </template>
  </dialog-comp>

  <!-- 新增彈窗 -->
  <dialog-comp v-model="addDialog" :configs="dialogConfigs.add" :loading="addLoading">
    <template #label>
      <div>{{ $t("common.edit_site_message") }}</div>
    </template>
    <template #mainContent>
      <!-- 類別 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("table_header.type") }}</div>
        <div class="col-12 col-sm-9">
          <q-select v-model="dialogData.add.type" :options="typeDropdownList" dense emit-value map-options outlined />
        </div>
      </div>
      <!-- 發送時間 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("edit_form.send_time") }}</div>
        <div class="col-12 col-sm-9">
          <q-input v-model="dialogData.add.send_time" outlined>
            <template #prepend>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="dialogData.add.send_time" mask="YYYY-MM-DD">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>
      </div>
      <!-- 標題 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("table_header.title") }}</div>
        <div class="col-12 col-sm-9">
          <q-input v-model="dialogData.add.title" outlined />
        </div>
      </div>
      <!-- 內容 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">*{{ $t("table_header.content") }}</div>
        <div class="col-12 col-sm-9">
          <Editor :model-value="dialogData.add.content" @update:model-value="handelAddEditor" />
        </div>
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
  import { useRouter } from "vue-router"
  import { CustomQTableProps, QTableProps, useQuasar } from "quasar"
  import { reactive, computed, ref, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { getMemberPrivateMessage } from "@/api/member"
  import type { MemberPrivateMessageItem } from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"

  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/siteMessageType"
  import { SITE_MESSAGE_TYPE } from "@/utils/constants"
  import Editor from "@/components/editor/Editor.vue"

  const { t } = useI18n()
  const router = useRouter()
  const isLoading = ref(false)
  const $q = useQuasar()

  const { search: searchRemarkList, tableData } = useSearch(getMemberPrivateMessage)

  const { genTimeFormat } = useCommon()
  onMounted(() => {
    searchRemarkList({})
  })
  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "sequence",
      label: t("table_header.sequence"),
      field: "sequence",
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
      name: "title",
      label: t("table_header.title"),
      field: "title",
      sortable: false,
      align: "center"
    },
    {
      name: "content",
      label: t("table_header.content"),
      field: "content",
      sortable: false,
      align: "center"
    },
    {
      name: "send_time",
      label: t("table_header.send_time"),
      field: "send_time",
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

  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
    edit: {
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleedit
    },
    add: {
      type: DialogType.ADD,
      useActions: true,
      submitFunction: handleAdd
    },
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })
  function onRemove(row: MemberPrivateMessageItem) {
    dialogData.remove = row
    openRemoveDialog(row)
  }
  const typeDropdownList = genEnumToDropdown(Enums, SITE_MESSAGE_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const dialogData = reactive<{
    edit: {
      id: number
      type: number
      send_time: any
      title: string
      content: string
    }
    remove: {}
    add: { id: number; type: number; send_time: any; title: string; content: string }
  }>({
    edit: {
      id: 0,
      type: 1,
      send_time: "",
      title: "",
      content: ""
    },
    remove: {},
    add: { id: 0, type: 1, send_time: "", title: "", content: "" }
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

  const {
    dialog: EditDialog,
    openDialog: openEditDialog,
    closeDialog: closeEditDialog,
    loading: editLoading,
    openLoading: openeditLoading,
    closeLoading: closeeditLoading
  } = useDialog()

  const onAction = (row: MemberPrivateMessageItem) => {
    dialogData.edit.id = row.id
    dialogData.edit.type = row.type
    dialogData.edit.send_time = genTimeFormat(row.send_time, "yyyy-MM-dd")
    dialogData.edit.title = row.title
    dialogData.edit.content = row.content
    openEditDialog()
  }

  // 編輯器
  const handelEditor = (value: string) => {
    dialogData.edit.content = value
  }

  function handleedit() {
    openeditLoading()

    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    closeeditLoading()
  }

  const {
    dialog: addDialog,
    openDialog: openAddDialog,
    loading: addLoading,
    openLoading: openAddLoading,
    closeLoading: closeAddLoading
  } = useDialog()

  // 編輯器
  const handelAddEditor = (value: string) => {
    dialogData.add.content = value
  }

  function onAdd() {
    openAddDialog()
  }
  function handleAdd() {
    openAddLoading()
    // call api
    $q.notify({
      type: "positive",
      message: t("message.add_success"),
      position: "top",
      timeout: 300
    })

    closeAddLoading()
  }

  function onCancel() {
    router.push({ name: "MemberList" })
  }
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
</style>
