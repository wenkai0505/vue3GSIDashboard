<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md">
          <q-btn class="q-mr-auto" outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="archive" />
          </q-btn>
          <q-btn class="q-mr-md" color="positive" @click="handleOpenDialog(1)">
            {{ $t("btn.add_quota") }}
          </q-btn>
          <q-btn color="negative" @click="handleOpenDialog(2)">
            {{ $t("btn.remove_quota") }}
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
              <q-td key="code" :props="props">
                {{ props.row.code }}
              </q-td>
              <!--建立時間-->
              <q-td key="created_at" :props="props">
                {{ format(new Date(props.row.created_at), "yyyy-MM-dd HH:mm:ss") }}
              </q-td>
              <!--帳號-->
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <!--類型-->
              <q-td key="type" :props="props">
                {{ $t(AGENT_QUOTA_ADJUST_TYPE.I18nKeys[props.row.type as AGENT_QUOTA_ADJUST_TYPE.Enums]) }}
              </q-td>
              <!--幣別-->
              <q-td key="currency_id" :props="props">
                {{ CURRENCY_TYPE.Enums[props.row.currency_id as CURRENCY_TYPE.Enums] }}
              </q-td>
              <!--金額-->
              <q-td key="amount" :props="props">
                {{ moneyFormat(props.row.amount) }}
              </q-td>
              <!--建立者-->
              <q-td key="created_by_account" :props="props">
                {{ props.row.created_by_account }}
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
  <dialog-comp v-model="editDialog" :configs="dialogConfigs.edit" :loading="editLoading">
    <template #mainContent>
      <q-form @submit="handleSubmit" @reset="handleReset" class="q-gutter-md">
        <q-input
          outlined
          dense
          :hide-bottom-space="true"
          v-model="editData.member_account"
          :label="`${$t('query_params.account')} *`"
          :rules="[Rules.required()]"
          @blur="handleGetMemberAgentQuota"
          @focus="memberAgentQuota = null"
        />
        <currency
          class="required"
          outlined
          :rounded="false"
          dense
          v-model="editData.currency_id"
          :rules="[Rules.required()]"
          @blur="handleGetMemberAgentQuota"
          @focus="memberAgentQuota = null"
        />
        <span class="text-info" v-if="memberAgentQuota !== null">{{
          `${$t("table_header.level_quota")}: ${moneyFormat(memberAgentQuota)}`
        }}</span>
        <q-input
          outlined
          dense
          :hide-bottom-space="true"
          v-model="editData.amount"
          type="number"
          :label="`${$t('table_header.amount')} *`"
          :rules="[Rules.required()]"
        />
        <div class="row justify-end">
          <q-btn type="reset" outline color="primary" class="" :label="$t('btn.cancel')" />
          <q-btn type="submit" color="primary" class="q-ml-sm" :label="$t('btn.confirm')" />
        </div>
      </q-form>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, onMounted, watch } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar, Notify } from "quasar"
  import { useRouter, useRoute } from "vue-router"

  import { useRule } from "src/hook/useRule"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { useExport } from "@/hook/useExport"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import currency from "@/components/query/selects/currency.vue"
  import {
    getMemberAgentQuotaListExport,
    getMemberAgentQuotaList,
    getMemberAgentQuota,
    editMemberAgentQuota
  } from "@/api/member"
  import type { GetMemberAgentQuotaItem } from "@/api/response.type"
  import type { GetMemberAgentQuotaList } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { format } from "date-fns"

  import { CURRENCY_TYPE, AGENT_QUOTA_ADJUST_TYPE } from "@/utils/constants"

  interface MemberAgentQuotaResponse {
    data: {
      currency_id: number
      remain_quota_amount: number
    }
  }

  const { t } = useI18n()
  const $q = useQuasar()

  const Rules = useRule()
  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useAccount: true,
    useAgentQuotaAdjustType: true,
    useCurrency: true,
    useCode: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.date_time_range"
  })

  let { search, tableData, totalSize } = useSearch(getMemberAgentQuotaList)
  const { genTimeFormat, moneyFormat } = useCommon()

  let catchQueryForm: GetMemberAgentQuotaList

  async function onSubmit(queryForm: GetMemberAgentQuotaList) {
    const queryData = {
      ...queryForm,
      start: Math.floor(queryForm.start / 1000),
      end: Math.floor(queryForm.end / 1000)
    }
    catchQueryForm = queryData
    await search(queryData)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => {
    const columns: QTableProps["columns"] = [
      {
        name: "code",
        label: t("query_params.order_number"),
        field: "code",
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
        name: "member_account",
        label: t("table_header.account"),
        field: "member_account",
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
        name: "currency_id",
        label: t("table_header.currency"),
        field: "currency_id",
        sortable: false,
        align: "center"
      },
      {
        name: "amount",
        label: t("table_header.amount"),
        field: "amount",
        sortable: false,
        align: "center"
      },
      {
        name: "created_by_account",
        label: t("table_header.created_by_account"),
        field: "created_by_account",
        sortable: false,
        align: "center"
      }
    ]
    return columns
  })

  // 匯出
  const { getExportPath } = useExport()
  const onExport = async () => {
    const response = (await getMemberAgentQuotaListExport(catchQueryForm)) as {
      code: number
      data: { export_uuid: string }
      msg: string
    }
    console.log(response)
    if (response?.code === 0) {
      getExportPath(response.data.export_uuid)
    } else {
      Notify.create({
        type: "negative",
        position: "top",
        message: `${response.msg}${response.code ? " (" + response.code + ")" : ""}`,
        icon: "warning",
        timeout: 1000
      })
    }
  }

  const memberAgentQuota = ref<number | null>(null)

  const handleGetMemberAgentQuota = async () => {
    console.log("handleGetMemberAgentQuota")
    if (!editData.value.member_account || !editData.value.currency_id) return
    const response = (await getMemberAgentQuota({
      member_account: editData.value.member_account,
      currency_id: editData.value.currency_id as number
    })) as MemberAgentQuotaResponse
    if (response.data.currency_id === 0) {
      memberAgentQuota.value = null
    } else {
      memberAgentQuota.value = response.data.remain_quota_amount
    }
  }

  const editData = ref<{
    type: number
    currency_id: string | number | undefined
    amount: string | number | undefined
    member_account: string
  }>({
    type: 0,
    currency_id: undefined,
    amount: undefined,
    member_account: ""
  })

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    edit: {
      get dialogLabelI18nKey() {
        return `${AGENT_QUOTA_ADJUST_TYPE.I18nKeys[editData.value.type as AGENT_QUOTA_ADJUST_TYPE.Enums]}`
      },
      type: DialogType.EDIT,
      useActions: false,
      showLabelCloseBtn: true
    }
  })

  const {
    dialog: editDialog,
    openDialog: openEditDialog,
    loading: editLoading,
    openLoading: openEditLoading,
    closeLoading: closeEditLoading,
    closeDialog: closeEdit
  } = useDialog()

  const handleOpenDialog = (type: number) => {
    console.log(type)
    editData.value.type = type
    openEditDialog()
  }

  const handleSubmit = async () => {
    console.log("Submit form data:", editData.value)
    const response = await editMemberAgentQuota({
      member_account: editData.value.member_account,
      currency_id: editData.value.currency_id as number,
      type: editData.value.type,
      amount: editData.value.amount as number
    })
    console.log(response)
    if (response.code === 0) {
      Notify.create({
        type: "positive",
        position: "top",
        message: `${response.msg}${response.code ? " (" + response.code + ")" : ""}`,
        icon: "check",
        timeout: 1000
      })
      closeEdit()
      const newQueryForm = {
        ...catchQueryForm,
        start: Math.floor(catchQueryForm.start * 1000),
        end: Math.floor(catchQueryForm.end * 1000)
      }
      await onSubmit(newQueryForm)
      editData.value = {
        type: 0,
        currency_id: undefined,
        amount: undefined,
        member_account: ""
      }
      memberAgentQuota.value = null
    } else {
      Notify.create({
        type: "negative",
        position: "top",
        message: `${
          response.code === 301004
            ? t("message.agent_quota_error")
            : response.code === 331001
            ? t("message.agent_quota_no_balance") : response.msg + (response.code ? " (" + response.code + ")" : "")
        }`,
        icon: "warning",
        timeout: 1000
      })
    }
  }

  const handleReset = () => {
    editData.value = {
      type: 0,
      currency_id: undefined,
      amount: undefined,
      member_account: ""
    }
    memberAgentQuota.value = null
    closeEdit()
  }
</script>

<style style="scss" scoped>
  .custom-modal {
    box-shadow: none !important;
    width: 100%;
  }

  .custom-modal .title {
    color: #553b85;
  }

  .custom-modal label {
    color: #505050;
  }

  .one-col-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
    margin-bottom: 24px;
    margin-top: 24px;
  }

  .flex-column {
    display: flex;
    flex-direction: column;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
  }

  .custom-label {
    color: black;
  }

  .custom-box-label {
    font-family: Noto Sans TC;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0em;
    text-align: left;
  }

  .custom-box {
    border: none;
    border-radius: 0px;
    margin-bottom: 4px;
    padding: 2px 8px;
    text-align: left;
    padding-top: 7px;
    padding-bottom: 7px;
    padding-left: 15px;
    border-bottom: 1px solid #c2c2ca;
  }
  .custom-box:last-child {
    border-bottom: none;
  }
  .custom-edit {
    display: inline-block;
    float: right;
    span {
      margin-right: 12px;
    }
  }
  .btn_green {
    color: #26bf94;
  }
  .btn_red {
    color: #ff4343;
  }
  :deep(.q-scrollarea__content) {
    display: grid;
    align-items: start;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  :deep(.required) {
    .q-field__label {
      &::after {
        content: " *";
      }
    }
  }
</style>
