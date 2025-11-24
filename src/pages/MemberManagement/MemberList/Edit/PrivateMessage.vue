<template>
  <q-card class="q-pa-md no-shadow editWrapper_v2">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn @click="onAdd" class="btns btn-blue">
            <q-icon class="q-mr-xs" size="xs" name="add" />
            {{ $t("btn.add") }}
          </q-btn>
        </div>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          class="table_v2"
        >
          <template #body="props">
            <q-tr>
              <q-td key="index" :props="props">
                {{ props.row.index }}
              </q-td>
              <q-td key="mail_type" :props="props">
                {{ t(SITE_MESSAGE_TYPE.I18nKeys[props.row.mail_type as SITE_MESSAGE_TYPE.Enums]) }}
              </q-td>
              <q-td key="mail_title" :props="props">
                {{ props.row.mail_title }}
              </q-td>
              <q-td key="mail_body" :props="props">
                <div v-html="truncatedHtmlContent(props.row.mail_body)" class="centered-content"></div>
              </q-td>
              <q-td key="send_at" :props="props">
                {{ genTimeFormat(props.row.send_at, "yyyy-MM-dd HH:mm") }}
              </q-td>
              <q-td key="created_at" :props="props">
                {{ genTimeFormat(props.row.created_at, "yyyy-MM-dd HH:mm") }}
              </q-td>
              <q-td key="updated_at" :props="props">
                {{ genTimeFormat(props.row.updated_at, "yyyy-MM-dd HH:mm") }}
              </q-td>
              <q-td key="status" :props="props">
                <span v-if="props.row.status === 1">{{ $t("common.unread") }}</span>
                <span v-else>{{ $t("common.have_read") }}</span>
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="edit" class="edit_pen" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>

                <q-btn flat fab-mini icon="delete" class="del q-mr-xs" @click="onRemove(props.row)">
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
  </q-card>

  <!-- 編輯彈窗 -->
  <Teleport to="body">
    <div class="q-dialog__inner--minimized q-dialog__inner msg_dialog" v-if="editDialog">
      <div class="mks" @click="closeDialog"></div>
      <div class="q-card">
        <div class="q-card__section q-card__section--vert">
          <div class="row justify-between">
            <div class="dialog_title">{{ $t("common.edit_site_message") }}</div>
            <q-icon size="sm" name="close" color="grey" @click="closeDialog" class="cursor-pointer" />
          </div>
        </div>
        <div class="q-card__section q-card__section--vert scroll dialogMainWrapper">
          <!-- 類別 -->
          <div class="items-baseline q-mb-md">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("table_header.type") }}</div>
            <div class="col-12 col-sm-9">
              <q-select
                v-model="dialogData.edit.type"
                :options="typeDropdownList"
                dense
                emit-value
                map-options
                outlined
                class="default-input"
              />
            </div>
          </div>
          <div class="items-baseline q-mb-md">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("edit_form.send_time") }}</div>
            <div class="col-12 col-sm-9">
              <q-input v-model="dialogData.edit.send_time" outlined class="default-input">
                <template v-slot:prepend>
                  <q-icon name="event" class="cursor-pointer">
                    <!-- <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                      <q-date v-model="dialogData.edit.send_time" mask="YYYY-MM-DD HH:mm">
                        <div class="row items-center justify-end">
                          <q-btn v-close-popup label="Close" color="primary" flat></q-btn>
                        </div>
                      </q-date>
                      <q-time v-model="dialogData.edit.send_time" mask="YYYY-MM-DD HH:mm" format24h>
                        <div class="row items-center justify-end">
                          <q-btn v-close-popup label="Close" color="primary" flat style="height: 56px"></q-btn></div
                      ></q-time>
                    </q-popup-proxy> -->
                  </q-icon>
                </template>
                <q-menu fit anchor="bottom middle" self="top middle" class="inbox-menu">
                  <q-date v-model="dialogData.edit.send_time" mask="YYYY-MM-DD HH:mm">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat></q-btn>
                    </div>
                  </q-date>
                  <q-time v-model="dialogData.edit.send_time" mask="YYYY-MM-DD HH:mm" format24h>
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat></q-btn></div
                  ></q-time>
                </q-menu>
              </q-input>
            </div>
          </div>
          <div class="items-baseline q-mb-md">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("table_header.title") }}</div>
            <div class="col-12 col-sm-9">
              <q-input v-model="dialogData.edit.title" outlined class="default-input" />
            </div>
          </div>
          <div class="items-baseline q-mb-md">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("table_header.content") }}</div>
            <div class="col-12 col-sm-9">
              <Editor :model-value="dialogData.edit.content" @update:model-value="handelEditor" />
            </div>
          </div>
        </div>
        <!--q-card__section-->
        <q-card-actions align="right">
          <q-btn
            v-close-popup
            outline
            :label="$t('btn.cancel')"
            color="primary"
            @click="closeDialog"
            class="btns detail-btn"
          />
          <q-btn
            :label="$t('btn.check')"
            color="primary"
            :loading="addLoading"
            @click="handleEdit"
            class="btns btn-blue"
          />
        </q-card-actions>
      </div>
      <!--qcard-->
    </div>
  </Teleport>

  <!-- 新增彈窗 -->
  <Teleport to="body">
    <div class="q-dialog__inner--minimized q-dialog__inner msg_dialog" v-if="addDialog">
      <div class="mks" @click="closeDialog"></div>
      <div class="q-card" style="max-width: 600px">
        <div class="q-card__section q-card__section--vert">
          <div class="row justify-between">
            <div class="dialog_title">{{ $t("common.edit_site_message") }}</div>
            <q-icon size="sm" name="close" color="grey" @click="closeDialog" class="cursor-pointer" />
          </div>
        </div>

        <div class="q-card__section q-card__section--vert scroll dialogMainWrapper">
          <!-- 類別 -->
          <div class="items-baseline q-mb-md">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("table_header.type") }}</div>
            <div class="col-12 col-sm-9">
              <q-select
                v-model="dialogData.add.type"
                :options="typeDropdownList"
                dense
                emit-value
                map-options
                outlined
                class="default-input"
              />
            </div>
          </div>
          <!-- 發送時間 -->
          <div class="items-baseline q-mb-md">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("edit_form.send_time") }}</div>
            <div class="col-12 col-sm-9">
              <q-input v-model="dialogData.add.send_time" outlined class="default-input">
                <template v-slot:prepend>
                  <q-icon name="event" class="cursor-pointer">
                    <!-- <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                      <q-date v-model="dialogData.add.send_time" mask="YYYY-MM-DD HH:mm">
                        <div class="row items-center justify-end">
                          <q-btn v-close-popup label="Close" color="primary" flat></q-btn>
                        </div>
                      </q-date>
                      <q-time v-model="dialogData.add.send_time" mask="YYYY-MM-DD HH:mm" format24h>
                        <div class="row items-center justify-end">
                          <q-btn v-close-popup label="Close" color="primary" flat style="height: 56px"></q-btn></div
                      ></q-time>
                    </q-popup-proxy> -->
                  </q-icon>
                </template>
                <q-menu fit anchor="bottom middle" self="top middle" class="inbox-menu">
                  <q-date v-model="dialogData.add.send_time" mask="YYYY-MM-DD HH:mm">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat></q-btn>
                    </div>
                  </q-date>
                  <q-time v-model="dialogData.add.send_time" mask="YYYY-MM-DD HH:mm" format24h>
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat></q-btn></div
                  ></q-time>
                </q-menu>
              </q-input>
            </div>
          </div>
          <!-- 標題 -->
          <div class="items-baseline q-mb-md">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("table_header.title") }}</div>
            <div class="col-12 col-sm-9">
              <q-input v-model="dialogData.add.title" outlined class="default-input" />
            </div>
          </div>
          <!-- 內容 -->
          <div class="items-baseline q-mb-sm">
            <div class="col-12 col-sm-3 dialog_title2">*{{ $t("table_header.content") }}</div>
            <div class="col-12 col-sm-9">
              <Editor :model-value="dialogData.add.content" @update:model-value="handelAddEditor" />
            </div>
          </div>
        </div>
        <q-card-actions align="right">
          <q-btn outline :label="$t('btn.cancel')" color="success" @click="closeDialog" class="detail-btn" />
          <q-btn
            :label="$t('btn.check')"
            color="primary"
            :loading="addLoading"
            @click="handleAdd"
            class="btns btn-blue"
          />
        </q-card-actions>
      </div>
      <!--qcard-->
    </div>
  </Teleport>

  <!-- 刪除彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading" max-width="600px">
    <template #mainContent>
      <div class="text-red q-mb-lg">{{ $t("table_header.delete_permission_content") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { useRoute, useRouter } from "vue-router"
  import { CustomQTableProps, QTableProps, useQuasar } from "quasar"
  import { reactive, computed, ref, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import {
    getMemberPrivateMessage,
    addMemberPrivateMessage,
    MemberPrivateMessageDetail,
    updatePrivateMessage,
    delMemberPrivateMessage
  } from "@/api/member"
  import type { MemberPrivateMessageItem, GetMemberPrivateMessage } from "@/api/response.type"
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

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    useSubmit: false,
    usePagination: true
  })
  const { t } = useI18n()
  const router = useRouter()
  const route = useRoute()

  const isLoading = ref(false)
  const $q = useQuasar()
  let catchQueryForm: MemberPrivateMessageItem

  let { search, tableData, totalSize } = useSearch(getMemberPrivateMessage)
  let memberId = 0
  async function onSubmit(queryForm: MemberPrivateMessageItem) {
    memberId = parseInt(route.params.id as string)

    queryForm.id = memberId
    catchQueryForm = queryForm

    await search(queryForm)
  }
  const { genTimeFormat } = useCommon()

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "index",
      label: t("table_header.sequence"),
      field: "index",
      sortable: false,
      align: "center"
    },
    {
      name: "mail_type",
      label: t("table_header.type"),
      field: "mail_type",
      sortable: false,
      align: "center"
    },
    {
      name: "mail_title",
      label: t("table_header.title"),
      field: "mail_title",
      sortable: false,
      align: "center"
    },
    {
      name: "mail_body",
      label: t("table_header.content"),
      field: "mail_body",
      sortable: false,
      align: "center"
    },
    {
      name: "send_at",
      label: t("table_header.send_time"),
      field: "send_at",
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
      name: "updated_at",
      label: t("table_header.edit_time"),
      field: "updated_at",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.read_status"),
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
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      showLabelCloseBtn: true,
      submitFunction: handleRemove
    }
  })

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
    remove: { id: number }
    add: { id: number; type: number; send_time: any; title: string; content: string }
  }>({
    edit: {
      id: 0,
      type: 1,
      send_time: "",
      title: "",
      content: ""
    },
    remove: { id: 0 },
    add: { id: 0, type: 1, send_time: "", title: "", content: "" }
  })
  const {
    dialog: removeDialog,
    openDialog: openRemoveDialog,
    closeDialog: closeRemoveDialog,
    loading: removeLoading,
    openLoading: openRemoveLoading,
    closeLoading: closeRemoveLoading
  } = useDialog()

  function onRemove(row: MemberPrivateMessageItem) {
    dialogData.remove = row
    openRemoveDialog(row)
  }
  async function handleRemove() {
    openRemoveLoading()

    const sendData = {
      id: dialogData.remove.id,
      member_id: memberId
    }

    const res = await delMemberPrivateMessage(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.delete_success"),
        position: "top",
        timeout: 300
      })
      closeRemoveDialog()
      onSubmit(catchQueryForm)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }

    closeRemoveLoading()
  }

  const editDialog = ref(false)
  const onAction = async (row: MemberPrivateMessageItem) => {
    dialogData.edit.id = row.id
    const res = await MemberPrivateMessageDetail(memberId, row.id)
    if (res.code === 0) {
      dialogData.edit.type = res.data.mail_type
      dialogData.edit.send_time = genTimeFormat(res.data.send_at, "yyyy-MM-dd HH:mm:ss", false)
      dialogData.edit.title = res.data.mail_title
      dialogData.edit.content = res.data.mail_body
      editDialog.value = true
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
  }

  // 編輯器
  const handelEditor = (value: string) => {
    dialogData.edit.content = value
  }

  async function handleEdit() {
    if (dialogData.edit.send_time === "") {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_enter_date"),
        position: "top",
        timeout: 1000
      })
      return
    } else if (dialogData.edit.title === "") {
      $q.notify({
        type: "negative",
        message: t("common.please_enter_title"),
        position: "top",
        timeout: 1000
      })
      return
    } else if (dialogData.edit.content === "") {
      $q.notify({
        type: "negative",
        message: t("common.please_enter_content"),
        position: "top",
        timeout: 1000
      })
      return
    }
    addLoading.value = true

    const sendData = {
      id: dialogData.edit.id,
      member_id: memberId,
      mail_type: dialogData.edit.type,
      mail_title: dialogData.edit.title,
      mail_body: dialogData.edit.content,
      send_at: genTimeFormat(dialogData.edit.send_time, "yyyy-MM-dd HH:mm:ss", false)
    }

    const res = await updatePrivateMessage(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
      closeDialog()
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
  }

  // 編輯器
  const handelAddEditor = (value: string) => {
    dialogData.add.content = value
  }
  const addDialog = ref(false)
  const addLoading = ref(false)

  function onAdd() {
    dialogData.add.type = 1
    dialogData.add.title = ""
    dialogData.add.content = ""
    dialogData.add.send_time = ""
    addDialog.value = true
  }
  function closeDialog() {
    addDialog.value = false
    editDialog.value = false
    addLoading.value = false
  }

  async function handleAdd() {
    if (dialogData.add.send_time === "") {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_enter_date"),
        position: "top",
        timeout: 1000
      })
      return
    } else if (dialogData.add.title === "") {
      $q.notify({
        type: "negative",
        message: t("common.please_enter_title"),
        position: "top",
        timeout: 1000
      })
      return
    } else if (dialogData.add.content === "") {
      $q.notify({
        type: "negative",
        message: t("common.please_enter_content"),
        position: "top",
        timeout: 1000
      })
      return
    }
    addLoading.value = true

    const sendData = {
      member_id: memberId,
      mail_type: dialogData.add.type,
      mail_title: dialogData.add.title,
      mail_body: dialogData.add.content,
      send_at: genTimeFormat(dialogData.add.send_time, "yyyy-MM-dd HH:mm:ss", false)
    }

    const res = await addMemberPrivateMessage(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
      addLoading.value = false
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
    closeDialog()
  }
  function truncatedHtmlContent(str, maxLength = 30) {
    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = str || ""

    let truncatedContent = ""
    let length = 0

    function traverseNodes(node) {
      if (length >= maxLength) {
        return
      }

      if (node.nodeType === Node.TEXT_NODE) {
        const remainingLength = maxLength - length
        truncatedContent += node.textContent.substring(0, remainingLength)
        length += node.textContent.length
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const tagName = node.tagName.toLowerCase()
        truncatedContent += `<${tagName}`

        for (let attr of node.attributes) {
          truncatedContent += ` ${attr.name}="${attr.value}"`
        }
        truncatedContent += ">"

        for (let child of node.childNodes) {
          traverseNodes(child)
          if (length >= maxLength) {
            break
          }
        }

        truncatedContent += `</${tagName}>`
      }
    }

    for (let child of tempDiv.childNodes) {
      traverseNodes(child)
      if (length >= maxLength) {
        break
      }
    }

    // Add ellipsis if content is truncated
    if (length > maxLength) {
      truncatedContent += "..."
    }

    return truncatedContent
  }

  function onCancel() {
    router.push({ name: "MemberList" })
  }
  function formatDateString(dateString: string) {
    const formattedString = dateString.replace("T", " ").replace("Z", "")
    return formattedString
  }
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
  ::v-deep(.custom-hide) {
    display: none;
  }

  ::v-deep(.q-td) {
    display: table-cell;
    vertical-align: middle;
    text-align: center;
    p {
      margin: 0;
    }
  }
  .centered-content {
    display: inline-block;
    vertical-align: middle;
  }

  .msg_dialog {
    display: flex;
    flex-wrap: wrap;
    padding: 24px;
    outline: 0;
    justify-content: center;
    align-items: center;
    pointer-events: none !important;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;

    z-index: 6000;
    .mks {
      background: rgba(0, 0, 0, 0.5);
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0px;
      left: 0px;
      max-width: 100% !important;
      max-height: 100% !important;
    }
    .q-card {
      width: 50vw;
      max-width: 53.5rem;

      @include pad-width {
        width: 80vw;
        max-width: 26.75rem;
      }
    }
    .dialogMainWrapper {
      max-height: 80vh;
    }
  }
</style>

<style lang="scss">
  @import "../../../../css/_variable.sass";
  .inbox-menu {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;

    @include phone-width {
      top: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      left: 0 !important;
      width: 100vw !important;
      max-width: 100vw !important;
      height: 100vh !important;
      max-height: 100vh !important;
      background: transparent;
    }
  }
</style>
