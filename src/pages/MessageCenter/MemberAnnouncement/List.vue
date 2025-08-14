<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onAdd" v-if="permission.edit">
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
              <q-td key="type" :props="props">
                {{
                  $t(
                    ANNOUNCEMENT_MEMBER_TYPE.I18nKeys[props.row.type as ANNOUNCEMENT_MEMBER_TYPE.Enums] ||
                      "common.unknow"
                  )
                }}
              </q-td>
              <q-td key="detail" :props="props">
                {{ getDynamicLangTitleValue(props.row.detail) }}
              </q-td>
              <q-td key="detail" :props="props">
                <div
                  @click="onEdit(props.row)"
                  v-html="truncatedHtmlContent(props.row.detail)"
                  class="centered-content"
                ></div>
              </q-td>
              <q-td key="start_time" :props="props">
                {{ format(fromUnixTime(props.row.start_time), "yyyy-MM-dd HH:mm:ss") }} ~
                {{ format(fromUnixTime(props.row.end_time), "yyyy-MM-dd HH:mm:ss") }}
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
  import { getMemberAnnouncementList, deleteAnnouncementDetail, deleteMemberAnnouncement } from "@/api/announcement"
  import { fromUnixTime, format } from "date-fns"
  import type { GetMemberAnnouncementList } from "@/api/request.type"
  import type * as Response from "@/api/response.type"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { ANNOUNCEMENT_MEMBER_TYPE, LANGUAGE_TYPE } from "@/utils/constants"
  import { useRoute, useRouter } from "vue-router"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { usePermission } from "@/hook/usePermission"
  import { useLanguageStore } from "@/stores/languageStore"

  const { permission } = usePermission()
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const $q = useQuasar()
  const languageStore = useLanguageStore()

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
        name: "type",
        label: t("table_header.type"),
        field: "type",
        sortable: false,
        align: "center"
      },
      {
        name: "detail",
        label: t("table_header.title"),
        field: "detail",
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
        name: "start_time",
        label: t("table_header.announcement_time"),
        field: "start_time",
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
  const dialogData = reactive<{
    remove: {
      id: number
    }
  }>({
    remove: { id: 0 }
  })
  async function onRemove(row: GetMemberAnnouncementList) {
    dialogData.remove.id = row.id
    openRemoveDialog(row)
  }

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

    const res = await deleteMemberAnnouncement(dialogData.remove.id)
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
  function getDynamicLangTitleValue(data: { title: string }[]) {
    const currentLang = languageStore.currentLanguage.toLowerCase()

    const langValue = data[currentLang]

    if (langValue?.title) {
      return langValue.title
    }

    const firstLang = Object.values(data)[0]
    return firstLang?.title || ""
  }

  function truncatedHtmlContent(data: any, maxLength = 30) {
    if (data === null || data === "") {
      return ""
    }
    const currentLang = languageStore.currentLanguage.toLowerCase()

    let langValue

    if (data[currentLang]?.content) {
      langValue = data[currentLang]
    } else {
      langValue = Object.values(data)[0]
    }

    //return langValue.content || ""
    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = langValue.content || ""

    let truncatedContent = ""
    let length = 0

    function traverseNodes(node: any) {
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
</script>
<style lang="scss" scoped>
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
    color: blue;
    cursor: pointer;
  }
</style>
