<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="file_upload" />
          </q-btn>

          <q-btn outline color="amber-9" class="q-ml-md" @click="onAdd('deposit')">
            {{ $t("btn.manual_deposit") }}
            <q-icon class="q-ml-xs" size="xs" name="savings" />
          </q-btn>

          <q-btn outline color="pink-6" class="q-ml-md" @click="onAdd('Withdraw')">
            {{ $t("btn.manual_withdraw") }}
            <q-icon class="q-ml-xs" size="xs" name="money_off" />
          </q-btn>
        </div>

        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="trans_code"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!-- 單號 -->
              <q-td key="trans_code" :props="props">
                <span class="order_btn" @click="onEdit(props.row)">{{ props.row.trans_code }}</span>
              </q-td>

              <!-- 異動時間 -->
              <q-td key="created_at" :props="props">
                {{ format(new Date(props.row.created_at), "yyyy-MM-dd HH:mm:ss") }}
              </q-td>

              <!-- 會員帳號 -->
              <q-td key="account" :props="props">
                {{ props.row.account }}
              </q-td>

              <!-- 調整類型 -->
              <q-td key="action_type" :props="props">
                {{ t(QUOTA_TYPE.I18nKeys[props.row.action_type as QUOTA_TYPE.Enums]) }}
              </q-td>

              <!-- 幣別 -->
              <q-td key="currency_id" :props="props">
                {{
                  dropdownData.currencyList
                    .find((item) => item.value === props.row.currency_id)
                    ?.label.replace("currency.", "")
                }}
              </q-td>

              <!-- 異動原因 -->
              <q-td key="reason_id" :props="props">
                {{ t(QUOTA_MODIFY_REASON.I18nKeys[props.row.reason_id as QUOTA_MODIFY_REASON.Enums]) }}
              </q-td>

              <!-- 異動金額 -->
              <q-td key="amount" :props="props">
                {{ moneyFormat(props.row.amount, 2) }}
              </q-td>

              <!-- 稽核 -->
              <!--<q-td key="check_amount" :props="props">
                {{ moneyFormat(props.row.check_amount) }}
              </q-td>-->

              <!-- 操作人 -->
              <q-td key="updated_by" :props="props">
                {{ props.row.updated_by }}
              </q-td>

              <!-- 備註 -->
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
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

  <!-- 編輯彈窗 -->
  <dialog-comp v-model="editDialog" :configs="dialogConfigs.edit" :loading="editLoading">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <div class="col-12 q-mb-sm">
          <div class="q-pb-md q-pt-md">{{ $t("table_header.order_number") }} {{ dialogData.edit.trans_code }}</div>
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
        </div>

        <!--會員帳號-->
        <div class="col-12">
          <!--<q-select
            v-model="dialogData.edit.member_id"
            :options="accountOption"
            use-input
            hide-selected
            fill-input
            input-debounce="0"
            @filter="filterAccount"
            @input-value="setAccount"
            :label="`* ${$t('query_params.member_account')}`"
            outlined
          />-->
          <q-input
            v-model.trim="dialogData.edit.account"
            type="text"
            class=""
            outlined
            disable
            :label="`* ${$t('table_header.member_account')}`"
          />
        </div>

        <div class="col-12">
          <q-table
            square
            hide-pagination
            :rows="dialogMemberData"
            :columns="dialogAccountColumn"
            row-key="trans_code"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <!-- 會員層級 -->
                <q-td key="member_level" :props="props"> VIP {{ props.row.member_level }} </q-td>
                <!-- 啟/停用 -->
                <q-td key="enable_or_disable" :props="props">
                  <span v-if="props.row.enable_or_disable === 0">{{ $t("common.enable") }}</span>
                  <span v-else>{{ $t("common.disable") }}</span>
                </q-td>
                <!--會員標籤-->
                <q-td key="member_tag" :props="props">
                  <div class="q-pt-md">
                    <p v-if="props.row.member_tag[0] !== 0" class="color_blue">{{ $t("common.deposit_prohibited") }}</p>
                    <p v-if="props.row.member_tag[1] !== 0" class="color_blue">
                      {{ $t("common.withdrawal_prohibite") }}
                    </p>
                    <p v-if="props.row.member_tag[2] !== 0" class="color_blue">{{ $t("common.receiving_offers") }}</p>
                  </div>
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>
        <!-- 幣別 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.edit.currency_id"
            :options="dropdownData.currencyList"
            :option-label="(item) => (item && item.label ? $t(item.label) : item.value)"
            emit-value
            :label="`* ${$t('common.currency')}`"
            map-options
            outlined
            @update:model-value="getMemberBalance(dialogData.edit.member_id, dialogData.edit.currency_id)"
          />
          <div class="q-mt-md">{{ $t("common.current_balance") }} : {{ balance }}</div>
        </div>

        <!-- 異動原因 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.edit.reason_id"
            :options="dropdownData.modifyReason"
            :option-label="(item) => (item && item.label ? $t(item.label) : item.value)"
            emit-value
            :label="`* ${$t('table_header.modify_reason')}`"
            map-options
            outlined
          />
        </div>
        <!-- 異動金額 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.edit.amount"
            type="text"
            class=""
            outlined
            :label="`* ${$t('table_header.modify_amount')}`"
          />
        </div>

        <!--活動-->
        <!---<div class="col-12">
          <q-select
            v-model="dialogData.edit.promotion_id"
            :options="promotionDropdownList"
            emit-value
            :label="`* ${$t('common.matching_offer')}`"
            map-options
            outlined
          />
        </div>-->
        <!-- 備註 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.edit.remark"
            type="text"
            class=""
            outlined
            :label="`${$t('table_header.remark')}`"
          />
        </div>
        <!--佔無資料 隱藏-->
        <!--
        <div class="col-12 q-mb-sm">
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
          <div class="q-pb-md q-pt-md">{{ $t("btn.modify_detail") }}</div>

          <q-table
            square
            hide-pagination
            :rows="dialogModifyData"
            :columns="dialogModifyColumn"
            row-key="id"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <q-td key="deposit_project" :props="props"> {{ props.row.deposit_project }} </q-td>
                <q-td key="deposits" :props="props"> {{ props.row.deposits }} </q-td>
                <q-td key="audit_multiple" :props="props"> {{ props.row.audit_multiple }} </q-td>
                <q-td key="audit" :props="props"> {{ props.row.audit }} </q-td>
              </q-tr>
            </template>
            <template #bottom-row="props">
              <q-tr :props="props">
                <q-td v-for="col in dialogModifyColumn" :key="col.name">
                  {{ isTotalColumn(col.name) ? sumTotal(col.name) : $t("common.total") }}
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>-->
      </div>
    </template>
  </dialog-comp>

  <!-- 新增彈窗 -->
  <dialog-comp v-model="addDialog" :configs="dialogConfigs.add">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <div class="col-12 q-mb-sm">
          <div v-if="dialogData.add.type === 'deposit'" class="q-pb-md q-pt-md">{{ $t("btn.manual_deposit") }}</div>
          <div v-else class="q-pb-md q-pt-md">{{ $t("btn.manual_withdraw") }}</div>
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
        </div>
        <!--會員帳號-->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.member_id"
            :options="accountOption"
            use-input
            hide-selected
            fill-input
            input-debounce="0"
            @filter="filterAccount"
            @input-value="setAccount"
            @update:model-value="getMemberInfo('add')"
            :label="`* ${$t('query_params.member_account')}`"
            outlined
          />
        </div>

        <div class="col-12" v-if="dialogMemberData[0].id !== 0">
          <q-table
            square
            hide-pagination
            :rows="dialogMemberData"
            :columns="dialogAccountColumn"
            row-key="trans_code"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <!-- 會員層級 -->
                <q-td key="member_level" :props="props"> VIP {{ props.row.member_level }} </q-td>
                <!-- 啟/停用 -->
                <q-td key="enable" :props="props">
                  <span v-if="props.row.enable == 1">{{ $t("common.enable") }}</span>
                  <span v-else>{{ $t("common.disable") }}</span>
                </q-td>
                <!--會員標籤-->
                <q-td key="member_tag" :props="props">
                  <div class="q-pt-md">
                    <p v-for="(item, Index) in props.row.member_tag" :key="item.id">
                      {{ item.name }}
                    </p>
                  </div>
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>
        <!-- 幣別 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.currency_id"
            :options="dropdownData.currencyList"
            :option-label="(item) => (item && item.label ? $t(item.label) : item.value)"
            emit-value
            :label="`* ${$t('common.currency')}`"
            map-options
            outlined
            @update:model-value="getMemberBalance(dialogData.add.member_id['value'], dialogData.add.currency_id)"
          />
          <div class="q-mt-md">{{ $t("common.current_balance") }} : {{ balance }}</div>
        </div>

        <!-- 異動原因 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.reason_id"
            :options="dropdownData.modifyReason"
            :option-label="(item) => (item && item.label ? $t(item.label) : item.value)"
            emit-value
            :label="`* ${$t('table_header.modify_reason')}`"
            map-options
            outlined
          />
        </div>
        <!-- 異動金額 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.amount"
            type="text"
            class=""
            outlined
            :label="`* ${$t('table_header.modify_amount')}`"
          />
        </div>

        <!--活動-->
        <div class="col-12" v-if="dialogData.add.type === 'deposit'">
          <q-select
            v-model="dialogData.add.promotion_id"
            :options="dropdownData.promotions"
            :label="`${$t('common.matching_offer')}`"
            emit-value
            map-options
            outlined
            @update:model-value="getPromotionInfo()"
          />
        </div>
        <!-- 備註 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.remark"
            type="text"
            class=""
            outlined
            :label="`${$t('table_header.remark')}`"
          />
        </div>
        <div class="col-12 q-mb-sm">
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
          <div class="q-pb-md q-pt-md">{{ $t("btn.modify_detail") }}</div>

          <q-table
            square
            hide-pagination
            :rows="dialogModifyData"
            :columns="dialogModifyColumn"
            row-key="id"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <q-td key="deposit_project" :props="props"> {{ props.row.deposit_project }} </q-td>
                <q-td key="deposits" :props="props"> {{ props.row.deposits }} </q-td>
                <q-td key="audit_multiple" :props="props"> {{ props.row.audit_multiple }} </q-td>
                <q-td key="audit" :props="props"> {{ props.row.audit }} </q-td>
              </q-tr>
            </template>
            <template #bottom-row="props">
              <q-tr :props="props">
                <q-td v-for="col in dialogModifyColumn" :key="col.name">
                  {{ isTotalColumn(col.name) ? sumTotal(col.name) : $t("common.total") }}
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>
      </div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, computed, ref, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"
  import { useQueryStore } from "@/stores"
  import { useQuasar } from "quasar"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { QUOTA_TYPE, QUOTA_MODIFY_REASON, CURRENCY_TYPE } from "@/utils/constants"
  import {
    getMemberQuotaList,
    getMemberQuotaMemberSearch,
    getMemberQuotaReason,
    getMemberQuotaBalance,
    MemberQuotaDeposit,
    MemberQuotaWithdraw,
    getMemberDetail,
    getMemberTagList,
    getPromotionList,
    getPromotionDetail
  } from "@/api/member"

  import { getCurrencyList } from "@/api/common"
  //import { getPromotionList } from "@/api/promotion"
  import type { GetMemberQuota } from "@/api/request.type"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import DialogComp from "@/components/dialogs/index.vue"
  import type { MemberQuotaItem, EditQuota, generalPromotionListItem, I18nTab } from "@/api/response.type"
  import { format } from "date-fns"
  import { useLanguageStore } from "src/stores/languageStore"

  const { t } = useI18n()
  const store = useQueryStore()
  const $q = useQuasar()
  const languageStore = useLanguageStore()
  type i18nKeys = keyof I18nTab<undefined>
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useQuotaType: true,
    useCurrency: true,
    useQuotaModifyReason: true,
    useOrderNumber: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.modify_time"
  })

  const balance = ref(0)
  const tableTotal = reactive({ total_deposit: 1537.44, total_entry_exit: 1537.44, total_withdrawal_amount: 1537.44 })

  const { genTimeFormat, moneyFormat } = useCommon()

  const { search, tableData, totalSize } = useSearch(getMemberQuotaList)
  let catchQueryForm: GetMemberQuota

  async function onSubmit(queryForm: GetMemberQuota) {
    catchQueryForm = queryForm

    await search(queryForm)
  }

  const dialogMemberData = reactive([
    {
      id: 0,
      member_level: 0,
      enable: 0,
      member_tag: [] as Tag[]
    }
  ])

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "trans_code",
      label: t("table_header.order_number"),
      field: "trans_code",
      sortable: false,
      align: "center"
    },
    {
      name: "created_at",
      label: t("table_header.modify_time"),
      field: "created_at",
      sortable: false,
      align: "center"
    },
    {
      name: "account",
      label: t("table_header.member_account"),
      field: "account",
      sortable: false,
      align: "center"
    },
    {
      name: "action_type",
      label: t("table_header.modify_type"),
      field: "action_type",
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
      name: "reason_id",
      label: t("table_header.modify_reason"),
      field: "reason_id",
      sortable: false,
      align: "center"
    },
    {
      name: "amount",
      label: t("table_header.modify_amount"),
      field: "amount",
      sortable: false,
      align: "right"
    },
    /* {
      name: "check_amount",
      label: t("table_header.check_amount"),
      field: "check_amount",
      sortable: false,
      align: "center"
    },*/
    {
      name: "updated_by",
      label: t("table_header.operator"),
      field: "updated_by",
      sortable: false,
      align: "center"
    },
    {
      name: "remark",
      label: t("table_header.remark"),
      field: "remark",
      sortable: false,
      align: "center"
    }
  ])
  const dialogAccountColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "member_level",
      label: t("table_header.member_level"),
      field: "member_level",
      sortable: false,
      align: "center"
    },
    {
      name: "enable",
      label: t("table_header.enable_or_disable"),
      field: "enable",
      sortable: false,
      align: "center"
    },
    {
      name: "member_tag",
      label: t("table_header.member_tag"),
      field: "member_tag",
      sortable: false,
      align: "center"
    }
  ])
  const dialogModifyColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "deposit_project",
      label: t("table_header.deposit_project"),
      field: "deposit_project",
      sortable: false,
      align: "center"
    },
    {
      name: "deposits",
      label: t("table_header.deposits"),
      field: "deposits",
      sortable: false,
      align: "center"
    },
    {
      name: "audit_multiple",
      label: t("edit_form.audit_multiple"),
      field: "audit_multiple",
      sortable: false,
      align: "center"
    },
    {
      name: "audit",
      label: t("table_header.audit"),
      field: "audit",
      sortable: false,
      align: "center"
    }
  ])

  const dialogModifyData = ref([
    {
      id: 1,
      deposit_project: t("common.abnormal_compensation"),
      deposits: 1000,
      audit_multiple: 1.0,
      audit: 1200
    },
    {
      id: 2,
      deposit_project: t("common.abnormal_compensation"),
      deposits: 1300,
      audit_multiple: 1.0,
      audit: 1400
    }
  ])

  const dropdownData = reactive<{
    currencyList: {
      label: string
      value: number
    }[]
    modifyReason: {
      label: string
      value: number
    }[]
    promotions: {
      label: string
      value: number
    }[]
  }>({
    currencyList: [],
    modifyReason: [],
    promotions: [{ label: "", value: 0 }]
  })

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    add: {
      dialogLabelI18nKey: "",
      type: DialogType.ADD,
      useActions: true,
      submitFunction: handleAdd
    },
    edit: {
      dialogLabelI18nKey: "",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleEdit
    }
  })

  onMounted(() => {
    // 活動
    //searchPromotionList()
    //取得幣別
    getCurrency()
    //取得異動原因
    getReason()
    //搜尋會員
    getMember("")
    //取得會員標籤
    getMemberTag()
  })

  const errorMsg = (msg: string) => {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 2000
    })
  }

  const dialogData = reactive({
    add: {} as EditQuota,
    edit: {} as EditQuota
  })
  const {
    dialog: addDialog,
    openDialog: openAddDialog,
    loading: addLoading,
    openLoading: openAddLoading,
    closeLoading: closeAddLoading,
    closeDialog: closeAddDialog
  } = useDialog()

  function onAdd(mode: string) {
    dialogData.add.type = mode
    //dialogData.add.trans_code = ""
    dialogData.add.member_id = 0
    dialogData.add.currency_id = 2
    dialogData.add.reason_id = 1
    dialogData.add.amount = 0
    dialogData.add.promotion_id = 0
    dialogData.add.remark = ""
    dialogMemberData[0].id = 0
    openAddDialog()
  }

  //搜尋會員

  async function handleAdd() {
    openAddLoading()
    const sendData = {
      member_id: dialogData.add.member_id["value"],
      currency_id: dialogData.add.currency_id,
      reason_id: dialogData.add.reason_id,
      amount: dialogData.add.amount,
      //promotion_id: dialogData.add.promotion_id,
      remark: dialogData.add.remark
      //trans_code: ""
    }
    if (!sendData.member_id) {
      errorMsg("error_msg.please_select_member_account")
      return
    } else if (sendData.amount <= 0) {
      errorMsg("error_msg.the_amount_greater_than_0")
      return
    }

    const res =
      dialogData.add.type === "deposit" ? await MemberQuotaDeposit(sendData) : await MemberQuotaWithdraw(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
      closeAddLoading()
      closeAddDialog()
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
      closeAddLoading()
    }
  }

  const {
    dialog: editDialog,
    openDialog: openEditDialog,
    loading: editLoading,
    openLoading: openEditLoading,
    closeLoading: closeEditLoading,
    closeDialog: closeEditDialog
  } = useDialog()

  async function onEdit(item: EditQuota) {
    dialogData.edit.trans_code = item.trans_code
    dialogData.edit.account = item.account
    dialogData.edit.member_id = item.member_id
    dialogData.edit.currency_id = item.currency_id
    dialogData.edit.reason_id = item.reason_id
    dialogData.edit.amount = item.amount
    dialogData.edit.promotion_id = item.promotion_id
    dialogData.edit.remark = item.remark
    getMemberBalance(item.member_id, item.currency_id)
    dialogMemberData[0].id = 0
    openEditDialog(item)
  }

  const sumTotal = (columnName: string) => {
    // 在這裡計算總和
    return dialogModifyData.value.reduce((sum, rows: any) => sum + rows[columnName], 0)
  }

  const isTotalColumn = (columnName: string) => {
    // 檢查是否是要加總的列
    return ["deposits", "audit_multiple", "audit"].includes(columnName)
  }
  function handleEdit() {
    openEditLoading()
    // call api
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    closeEditLoading()
  }

  const accountOption = ref([])
  //const stringOptions = ref([])

  const filterAccount = (val: string, update: Function, abort: Function) => {
    update(() => {
      const needle = val.toLowerCase()
      getMember(needle)
      //accountOption.value = stringOptions.value.filter((v) => v.toLowerCase().indexOf(needle) > -1)
    })
  }
  //搜尋會員
  const getMember = async (name: string | "") => {
    const sendData = {
      account: name + "%",
      offset: 0,
      size: 100
    }
    const { data } = await getMemberQuotaMemberSearch(sendData)
    if (!data || !Object.keys(data).length) {
      accountOption.value.length = 0
      return
    }
    accountOption.value.length = 0
    data.list.forEach((item: any) => {
      const newItem = {
        label: item.account,
        value: item.id
      }
      // 将新对象添加到 accountOption 数组中
      accountOption.value.push(newItem as never)
    })
  }
  //取得幣別
  const getCurrency = async () => {
    const { data } = await getCurrencyList()

    if (!data || !Object.keys(data).length) {
      dropdownData.currencyList.length = 0
      return
    }
    for (const [currency, value] of Object.entries(data)) {
      const newItem = {
        label: CURRENCY_TYPE.I18nKeys[currency as keyof typeof CURRENCY_TYPE.I18nKeys] ?? currency,
        value: value
      }
      dropdownData.currencyList.push(newItem as never)
    }
  }
  //取得異動原因
  const getReason = async () => {
    const { data } = await getMemberQuotaReason()
    if (!data || !Object.keys(data).length) {
      dropdownData.modifyReason.length = 0
      return
    }

    for (const [reason, value] of Object.entries(data)) {
      const newItem = {
        label: QUOTA_MODIFY_REASON.I18nKeys[value.id as keyof typeof QUOTA_MODIFY_REASON.value.id] ?? value.desc,
        value: value.id
      }
      dropdownData.modifyReason.push(newItem as never)
    }
  }

  const setAccount = (value: string) => {
    const member = accountOption.value.find((item: { label: string; value: number }) => item.label === value)
    if (member !== undefined) {
      getMemberBalance(member["value"], dialogData.add.currency_id)
    }
  }
  //取得會員餘額
  const getMemberBalance = async (id: number, currency: number) => {
    if (!id || !currency) {
      return
    }
    const sendData = {
      member_id: id,
      currency_id: currency
    }
    const res = await getMemberQuotaBalance(sendData)
    balance.value = res.code === 0 ? res.data.balance : 0
    getPromotion(currency)
  }

  //取得活動列表
  const getPromotion = async (currency: number) => {
    const sendData = {
      currency: currency
      /*enable:true,
      start: "2024-01-01",
      end: format(new Date(), "yyyy-MM-dd")*/
    }
    const { data } = await getPromotionList(sendData)

    if (!data || !Object.keys(data).length) {
      return
    }
    dropdownData.promotions.length = 0
    dropdownData.promotions.push({ label: "", value: 0 })
    data.list.forEach((item) => {
      const newItem = {
        label: item.title[languageStore.currentLanguage.toLowerCase()],
        value: item.id
      }
      dropdownData.promotions.push(newItem)
    })
  }

  //取得活動的稽核倍數
  const audit_rate = ref(0)
  const getPromotionInfo = async () => {
    const sendData = {
      id: dialogData.add.promotion_id
    }
    const { data } = await getPromotionDetail(sendData)
    audit_rate.value = data.audit_rate
    console.log(audit_rate.value)
  }

  const totalCalculation = () => {}
  //取得該會員的詳細
  const memberData = reactive({ id: 0, member_level: 0, enable: 0, labels: [] })
  interface Tag {
    id: number
  }

  let memberFilterTag: Tag[]
  const getMemberInfo = async (mode: string) => {
    let id = 0
    if (mode === "add") {
      id = dialogData.add.member_id["value"]
    }
    const sendData = {
      id: id
    }
    const res = await getMemberDetail(sendData)
    Object.assign(memberData, res.data)
    dialogMemberData[0].id = memberData.id
    dialogMemberData[0].member_level = memberData.member_level
    dialogMemberData[0].enable = memberData.enable
    const memberTagIds = memberData.labels ? (memberData.labels as number[]) : []

    //會員標籤
    memberFilterTag = memberTag.filter((tag) => memberTagIds.includes(tag.id))
    dialogMemberData[0].member_tag = memberFilterTag
  }

  //取得所有會員標籤

  const memberTag: Tag[] = reactive([])

  const getMemberTag = async () => {
    const sendData = {
      enableStatus: true,
      offset: 0,
      size: 100
    }
    const res = await getMemberTagList(sendData)

    Object.assign(memberTag, res.data.list)
    console.log(memberTag)
  }

  function onExport() {
    console.log("export")
  }

  function onDeposit() {
    console.log("deposit")
  }

  function onWithdraw() {
    console.log("withdraw")
  }
</script>
<style>
  .order_btn {
    cursor: pointer;
    color: #1673d0;
  }
</style>
