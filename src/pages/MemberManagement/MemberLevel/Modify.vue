<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start" v-if="permission.edit">
          <q-btn outline color="main-color" :disable="!selection.list || !selection.list.length" @click="onBatchEdit">
            {{ $t("btn.batch_edit") }}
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
        >
          <!-- 勾選框 -->
          <template #header-cell-checkbox v-if="permission.edit">
            <q-th class="text-center">
              <q-checkbox v-model="isSelectedAll" dense dark />
            </q-th>
          </template>

          <template #body="props">
            <q-tr>
              <!-- 勾選框 -->
              <q-td style="width: 4rem" v-if="permission.edit">
                <q-checkbox v-model="selection.list" :val="props.row" dense color="main-color" />
              </q-td>

              <!-- 會員帳號 -->
              <q-td key="member_account" :props="props">
                {{ props.row.account }}
              </q-td>

              <!-- 推薦人 -->
              <q-td key="recommender" :props="props">
                {{ props.row.ref_account === null || props.row.ref_account === "" ? "-" : props.row.ref_account }}
              </q-td>

              <q-td key="member_level_id" :props="props">
                {{ props.row.member_level_id }}
              </q-td>

              <!-- 會員層級 -->
              <q-td key="member_level" :props="props">
                {{ getDynamicLangValue(props.row.member_level) }}
              </q-td>

              <!-- 生日 -->
              <q-td key="birthday" :props="props">
                {{ props.row.date_of_birth ? format(new Date(props.row.date_of_birth), "yyyy-MM-dd") : "-" }}
              </q-td>

              <!-- 會員標籤 -->
              <q-td key="member_tag" :props="props">
                {{ props.row.labels }}
              </q-td>

              <!-- 啟/停用 -->
              <q-td key="member_status" :props="props">
                <!-- <q-btn v-if="props.row.enabled === STATUS.Enums.Enable" flat color="positive" :ripple="false">
                  {{ $t("common.enable") }}
                </q-btn>
                <q-btn
                  v-else-if="props.row.member_status === STATUS.Enums.Disable"
                  flat
                  color="negative"
                  :ripple="false"
                >
                  {{ $t("common.disable") }}
                </q-btn> -->
                {{
                  props.row.enabled === true
                    ? $t(STATUS.I18nKeys[STATUS.Enums.Enable as STATUS.Enums])
                    : $t(STATUS.I18nKeys[STATUS.Enums.Disable as STATUS.Enums])
                }}
              </q-td>

              <!-- 調整層級 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onSingleEdit(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit_level") }}</q-tooltip>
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

  <!-- 單一編輯彈窗 -->
  <dialog-comp v-model="singleEditDialog" :configs="dialogConfigs.singleEdit" :loading="singleEditLoading">
    <template #label>
      <div>{{ $t("btn.edit_level") }} {{ dialogData.singleEdit.account }}</div>
    </template>
    <template #mainContent>
      <!-- 當前層級 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-6">* {{ $t("table_header.current_level") }}</div>
        <!--<div class="col-12 col-sm-6">
          {{
            dialogData.singleEdit.originLevel
              ? $t(MEMBER_LEVEL.I18nKeys[dialogData.singleEdit.originLevel] || "common.unknow")
              : $t("common.unknow")
          }}

        </div>-->
        <div class="col-12 col-sm-6">
          {{ getDynamicLangValue(dialogData.singleEdit.originLevel) }}
        </div>
      </div>

      <!-- 異動原因 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-6">* {{ $t("table_header.modify_reason") }}</div>
        <div class="col-12 col-sm-6">
          <q-input v-model="dialogData.singleEdit.reason" type="textarea" class="" outlined />
        </div>
      </div>

      <!-- 異動層級 -->
      <div class="row q-col-gutter-md items-baseline">
        <div class="col-12 col-sm-6">* {{ $t("common.modify_selected_member") }}</div>
        <div class="col-12 col-sm-6">
          <q-select
            v-model="dialogData.singleEdit.level"
            :options="queryStore.memberLevel"
            dense
            outlined
            emit-value
            map-options
            color="primary"
          />
        </div>
      </div>
    </template>
  </dialog-comp>

  <!-- 批量編輯彈窗 -->
  <dialog-comp v-model="batchEditDialog" :configs="dialogConfigs.batchEdit" :loading="batchEditLoading">
    <template #mainContent>
      <!-- 異動原因 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-6">* {{ $t("table_header.modify_reason") }}</div>
        <div class="col-12 col-sm-6">
          <q-input v-model="dialogData.batchEdit.reason" type="textarea" class="" outlined />
        </div>
      </div>

      <!-- 已選會員異動 -->
      <div class="row q-col-gutter-md items-center q-mb-md">
        <div class="col-12 col-sm-6">
          <q-radio
            v-model="dialogData.batchEdit.batchEditType"
            :val="BATCH_EDIT_TYPE.Selection"
            :label="$t('common.modify_selected_member')"
          />
        </div>
        <div v-if="modifyMemberList && modifyMemberList.length" class="col-12 col-sm-6">
          <q-select
            v-model="dialogData.batchEdit.selectedEditMember"
            :options="queryStore.memberLevel"
            dense
            outlined
            emit-value
            map-options
            color="primary"
            :disable="dialogData.batchEdit.batchEditType !== BATCH_EDIT_TYPE.Selection"
          />
        </div>
      </div>

      <!-- 上傳異動名單 -->
      <!--<div class="row q-col-gutter-md items-baseline">
        <div class="col-12 col-sm-6">
          <q-radio
            v-model="dialogData.batchEdit.batchEditType"
            :val="BATCH_EDIT_TYPE.CustomUpload"
            :label="$t('common.upload_change_list')"
          />
        </div>
        <div class="col-12 col-sm-6 fileSelector">
          <q-input
            type="file"
            class=""
            outlined
            accept=".xlsx"
            input-style="margin: auto"
            :disable="dialogData.batchEdit.batchEditType !== BATCH_EDIT_TYPE.CustomUpload"
            @update:model-value="
              (val) => {
                dialogData.batchEdit.files = val[0]
                filesChange()
              }
            "
          />

          <q-btn dense class="q-my-xs" color="blue-7" flat label="下載範例檔案" />
          <div class="text-red-13">上傳檔案請使用xlsx檔案</div>
        </div>
      </div>-->

      <!-- 按鈕組 -->
      <div class="row items-center justify-end q-mt-md">
        <q-btn
          style="min-width: 6rem"
          outline
          :label="$t('btn.cancel')"
          color="primary"
          class="col-auto"
          @click="closeBatchEditDialog"
        />
        <q-btn
          style="min-width: 6rem"
          :label="$t('btn.save')"
          color="primary"
          :loading="batchEditLoading"
          class="col-auto q-ml-md"
          :disable="!filesStatus"
          @click="handleBatchEdit"
        />
      </div>

      <!-- 會員清單 -->
      <div v-if="dialogData.batchEdit.uploadList && dialogData.batchEdit.uploadList.length" class="q-mt-md">
        <q-separator />
        <div v-if="!filesStatus" class="text-red-13 q-mt-md">上傳檔案格式有誤</div>
        <q-table
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="dialogData.batchEdit.uploadList"
          :columns="uploadTableColumn"
          row-key="field"
          class="q-mt-md"
        >
          <template #body="props">
            <q-tr :props="props">
              <!-- 會員帳號 -->
              <q-td>{{ props.row.memberAccount }}</q-td>

              <!-- 檢查狀況 -->
              <q-td>
                <q-icon v-if="props.row.status" size="xs" color="positive" name="check_circle" />
                <q-icon v-else color="red-13" size="xs" name="cancel" />
              </q-td>

              <!-- 說明 -->
              <q-td>{{ props.row.direction || "-" }}</q-td>
            </q-tr>
          </template>
        </q-table>
      </div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"

  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { STATUS, MEMBER_LEVEL, LANGUAGE_TYPE } from "@/utils/constants"

  import { getMemberLevelModify, updateMemberLevelModify } from "@/api/member"
  import type { GetMemberLevelModify } from "@/api/request.type"
  import type { MemberLevelModifyItem } from "@/api/response.type"
  import { useQueryStore } from "@/stores/queryStore"
  import { usePermission } from "@/hook/usePermission"
  import { useLanguageStore } from "@/stores/languageStore"
  import { format } from "date-fns"

  enum BATCH_EDIT_TYPE {
    /** 已選會員異動 */
    Selection = 1,

    /** 上傳異動名單 */
    CustomUpload
  }

  const { t } = useI18n()
  const { enumToArray } = useCommon()

  const queryStore = useQueryStore()
  const { permission } = usePermission()

  const languageStore = useLanguageStore()

  onMounted(async () => {
    await queryStore.getMemberLevel()
  })

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useRecommender: true,
    useMemberLevel: true,
    useMemberTag: true,
    useEnableStatus: true,
    everyColumnsClass: "col-12 col-sm-6 col-md-6 col-lg-2"
  })

  let { search, tableData, totalSize } = useSearch(getMemberLevelModify)
  let catchQueryForm: GetMemberLevelModify

  async function onSubmit(queryForm: GetMemberLevelModify) {
    catchQueryForm = queryForm
    await search(queryForm)

    // Log the tableData after fetching
    console.log("Table Data:", tableData.value)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => {
    const columns: QTableProps["columns"] = [
      {
        name: "checkbox",
        label: "",
        field: "checkbox",
        sortable: false,
        align: "center"
      },
      {
        name: "member_account",
        label: t("table_header.member_account"),
        field: "member_account",
        sortable: false,
        align: "center"
      },
      {
        name: "recommender",
        label: t("table_header.recommender"),
        field: "recommender",
        sortable: false,
        align: "center"
      },
      {
        name: "member_level_id",
        label: t("table_header.member_level_id"),
        field: "member_level_id",
        sortable: false,
        align: "center"
      },
      {
        name: "member_level",
        label: t("table_header.member_level"),
        field: "member_level",
        sortable: false,
        align: "center"
      },
      {
        name: "birthday",
        label: t("table_header.birthday"),
        field: "birthday",
        sortable: false,
        align: "center"
      },
      {
        name: "member_tag",
        label: t("table_header.member_tag"),
        field: "member_tag",
        sortable: false,
        align: "center"
      },
      {
        name: "member_status",
        label: t("table_header.enable_or_disable"),
        field: "member_status",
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
    // 如果無編輯權限 就把 action+checkbox 移除
    return permission.value.edit
      ? columns
      : columns.filter((column) => column.name !== "actions" && column.name !== "checkbox")
  })

  const selection = reactive<{
    list: MemberLevelModifyItem[]
  }>({
    list: []
  })

  const isSelectedAll = computed({
    get() {
      return tableData.value.every((tableItem: any) =>
        selection.list.some((selectionItem) => selectionItem.id === tableItem.id)
      )
    },
    set(value) {
      if (!value) {
        selection.list = []
        return
      }
      selection.list = tableData.value.map((item: MemberLevelModifyItem) => item)
    }
  })

  const {
    dialog: batchEditDialog,
    openDialog: openBatchEditDialog,
    closeDialog: closeBatchEditDialog,
    loading: batchEditLoading,
    openLoading: openBatchEditLoading,
    closeLoading: closeBatchEditLoading
  } = useDialog()

  const dialogConfigs = reactive<{ batchEdit: IDialogConfig; singleEdit: IDialogConfig }>({
    batchEdit: {
      dialogLabelI18nKey: "btn.batch_edit",
      type: DialogType.EDIT,
      useActions: false
    },
    singleEdit: {
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleSingleEdit
    }
  })

  const dialogData = reactive<{
    batchEdit: {
      id: number
      reason: string
      batchEditType: BATCH_EDIT_TYPE
      selectedEditMember: string | number
      files: any[]
      uploadList: { memberAccount: string; status: boolean; direction: string }[]
    }
    singleEdit: {
      id: number
      account: string
      reason: string
      originLevel: number
      level: number
    }
  }>({
    batchEdit: {
      id: 0,
      reason: "",
      batchEditType: BATCH_EDIT_TYPE.Selection,
      selectedEditMember: 0,
      files: [],
      uploadList: []
    },
    singleEdit: {
      id: 0,
      account: "",
      reason: "",
      originLevel: 0,
      level: 0
    }
  })

  const modifyMemberList = computed(() => {
    // 不確定清單裡會有什麼，暫無清單
    return [
      {
        label: t("table_header.please_select"),
        value: 0
      }
    ]
  })

  const $q = useQuasar()
  function onBatchEdit() {
    if (!selection.list || !selection.list.length) {
      return
    }

    dialogData.batchEdit.reason = ""
    dialogData.batchEdit.files = []
    dialogData.batchEdit.selectedEditMember = queryStore.memberLevel[0].value
    dialogData.batchEdit.batchEditType = BATCH_EDIT_TYPE.Selection
    dialogData.batchEdit.uploadList = []

    openBatchEditDialog()
  }

  async function handleBatchEdit() {
    if (!dialogData.batchEdit.reason.trim()) {
      $q.notify({
        type: "negative",
        message: t("error_msg.modify_reason_is_required"),
        position: "top",
        timeout: 300
      })
      return
    }

    const ids = selection.list.map((item) => item.id)

    openBatchEditLoading()

    const sendData = {
      member_ids: ids,
      level_id: dialogData.batchEdit.selectedEditMember,
      reason: dialogData.batchEdit.reason
    }

    const res = await updateMemberLevelModify(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      closeBatchEditDialog()
      onSubmit(catchQueryForm)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
    closeBatchEditLoading()
  }

  const uploadTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "memberAccount",
      label: t("table_header.member_account"),
      field: "memberAccount",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.check_status"),
      field: "status",
      sortable: false,
      align: "center"
    },
    {
      name: "direction",
      label: t("table_header.direction"),
      field: "direction",
      sortable: false,
      align: "center"
    }
  ])

  const filesStatus = computed(() => {
    return (
      (dialogData.batchEdit.batchEditType === BATCH_EDIT_TYPE.CustomUpload &&
        dialogData.batchEdit.uploadList.every((item) => item.status)) ||
      dialogData.batchEdit.batchEditType !== BATCH_EDIT_TYPE.CustomUpload
    )
  })

  function filesChange() {
    // 暫時寫死，之後改為從xlsx檔案裡提取資料
    dialogData.batchEdit.uploadList = [
      {
        memberAccount: "Jack001",
        status: true,
        direction: ""
      },
      {
        memberAccount: "Jack002",
        status: false,
        direction: "查無此會員"
      },
      {
        memberAccount: "Jack003",
        status: true,
        direction: ""
      }
    ]
  }

  const {
    dialog: singleEditDialog,
    openDialog: openSingleEditDialog,
    closeDialog: closeSingleEditDialog,
    loading: singleEditLoading,
    openLoading: openSingleEditLoading,
    closeLoading: closeSingleEditLoading
  } = useDialog()

  const levelList = computed(() =>
    enumToArray(MEMBER_LEVEL.Enums).map((item) => ({
      label: MEMBER_LEVEL.I18nKeys[MEMBER_LEVEL.Enums[item as keyof typeof MEMBER_LEVEL.Enums]]
        ? t(MEMBER_LEVEL.I18nKeys[MEMBER_LEVEL.Enums[item as keyof typeof MEMBER_LEVEL.Enums]])
        : t("common.unknow"),
      value: MEMBER_LEVEL.Enums[item as keyof typeof MEMBER_LEVEL.Enums]
    }))
  )

  const onSingleEdit = (row: MemberLevelModifyItem) => {
    dialogData.singleEdit.id = row.id
    dialogData.singleEdit.account = row.member_account
    dialogData.singleEdit.originLevel = row.member_level
    dialogData.singleEdit.level = row.member_level_id
    dialogData.singleEdit.reason = ""
    console.log(dialogData)
    openSingleEditDialog()
  }

  async function handleSingleEdit() {
    if (!dialogData.singleEdit.reason.trim()) {
      $q.notify({
        type: "negative",
        message: t("error_msg.modify_reason_is_required"),
        position: "top",
        timeout: 300
      })
      return
    }

    openSingleEditLoading()

    const sendData = {
      member_ids: [dialogData.singleEdit.id],
      level_id: dialogData.singleEdit.level,
      reason: dialogData.singleEdit.reason
    }

    const res = await updateMemberLevelModify(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      closeSingleEditDialog()
      onSubmit(catchQueryForm)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }

    closeSingleEditLoading()
  }

  function getDynamicLangValue(data: Response.MemberLevelLangTitle): string {
    if (!data || typeof data !== "object") {
      console.error("Invalid data format:", data) // Log error
      return ""
    }

    const nowLang = languageStore.currentLanguageOption.backendKey as LANGUAGE_TYPE.Enums
    if (nowLang in data) {
      return data[nowLang]
    } else {
      // Log to check the available keys
      console.log("Available keys in data:", Object.keys(data))
      // If the specific language key is not found, return the first value
      for (const key in data) {
        return data[key as LANGUAGE_TYPE.Enums]
      }
    }
    return "N/A" // Default value if no valid key found
  }
</script>

<style lang="scss" scoped>
  :deep(.fileSelector) {
    .q-field__control {
      height: 2.5rem;
    }
  }
</style>
