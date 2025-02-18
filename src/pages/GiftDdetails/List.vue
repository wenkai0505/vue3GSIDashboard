<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-end">
          <q-btn outline color="amber-9" class="q-ml-md" @click="onAdd()" v-if="permission.edit">
            {{ $t("btn.manual_deposit") }}
            <q-icon class="q-ml-xs" size="xs" name="savings" />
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
                {{ $t(GIFT_TYPE.I18nKeys[props.row.type as GIFT_TYPE.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(GIFT_RECEIVE_STATUS.I18nKeys[props.row.status as GIFT_RECEIVE_STATUS.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="created_at" :props="props">
                {{ format(new Date(props.row.created_at), "yyyy-MM-dd HH:MM:SS") }}
              </q-td>
              <q-td key="received_at" :props="props">
                <span v-if="props.row.status === 2">
                  {{ format(new Date(props.row.received_at), "yyyy-MM-dd HH:MM:SS") }}</span
                >
                <span v-else>-</span>
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("common.detail") }}</q-btn>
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
  <!-- 新增彈窗 -->
  <dialog-comp v-model="addDialog" :configs="dialogConfigs.add">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <div class="col-12 q-mb-sm">
          <div class="q-pb-md q-pt-md">{{ $t("common.cash_gift_distribution") }}</div>
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
        </div>
        <div class="col-12">
          <q-btn :outline="quotaModes !== 'single'" color="amber-9" @click="changeMode('single')">
            {{ $t("btn.single_adjustment") }}
          </q-btn>
          <q-btn :outline="quotaModes !== 'batch'" color="amber-9" class="q-ml-md" @click="changeMode('batch')">
            {{ $t("btn.batch_adjustment") }}
          </q-btn>
        </div>
        <!--上傳檔案-->
        <div class="col-12" v-if="quotaModes === 'batch'">
          <q-file
            ref="fileInput"
            outlined
            bottom-slots
            v-model="memberListCsv"
            :label="$t('btn.please_select_file')"
            max-files="1"
            accept=".csv"
            @update:model-value="handleFileUpload"
          >
            <template v-slot:append>
              <q-btn round dense flat icon="add" @click="triggerFileUpload" />
            </template>
          </q-file>
        </div>
        <div
          class="col-12"
          style="height: 200px; overflow-y: auto"
          v-if="quotaModes === 'batch' && csvResultData.length > 0"
        >
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="csvResultData"
            :columns="csvColumn"
            row-key="member_account"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr :props="props">
                <q-td key="member_account" :props="props"> {{ props.row.member_account }} </q-td>
                <q-td key="results" :props="props">
                  <q-icon v-if="props.row.results" name="check" color="green" size="20px" />
                  <q-icon v-else name="close" color="red" size="20px" />
                </q-td>
                <q-td key="amount" :props="props"> {{ props.row.amount }} </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>

        <!--會員帳號-->
        <div class="col-12" v-if="quotaModes === 'single'">
          <q-select
            v-model="dialogData.add.id"
            :options="accountOption"
            use-input
            emit-value
            map-options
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

        <div class="col-12" v-if="dialogMemberData[0].id !== 0 && quotaModes === 'single'">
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
                <q-td key="member_level" :props="props"> {{ getLevel(props.row.member_level) }} </q-td>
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
        <!--錢包類型-->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.wallet_type"
            :options="dropdownData.walletList"
            emit-value
            :label="`* ${$t('query_params.wallet_type')}`"
            map-options
            outlined
          />
        </div>
        <!-- 幣別 -->
        <div class="col-12">
          <q-select
            v-if="store.currencyList.length"
            v-model="dialogData.add.currency_id"
            :options="store.currencyList"
            emit-value
            :label="`* ${$t('common.currency')}`"
            map-options
            outlined
            :option-label="(item) => (item && item.label ? $t(`${item.label}`) : item.value)"
            @update:model-value="getMemberBalance(dialogData.add.id, dialogData.add.currency_id)"
          />
          <div class="q-mt-md q-ml-xs" v-if="quotaModes === 'single'">
            {{ $t("common.current_balance") }} : {{ balance }}
          </div>
        </div>
        <!-- 名稱 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.name"
            type="text"
            class=""
            outlined
            :label="`* ${$t('table_header.gift_type_name')}`"
          />
        </div>
        <!-- 金額 -->
        <div class="col-12" v-if="quotaModes === 'single'">
          <q-input
            v-model.trim="dialogData.add.amount"
            type="text"
            class=""
            outlined
            :label="`* ${$t('edit_form.distribution_amount')}`"
          />
        </div>
        <!-- 稽核倍數 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.rate"
            type="text"
            class=""
            outlined
            :label="`* ${$t('edit_form.audit_multiple')}`"
          />
        </div>
      </div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { QTableProps } from "quasar"
  import { reactive, onMounted, computed, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"

  import { getGiftDetailList, MemberCheckAccount, GiftDispatch, GiftDispatchBatch } from "@/api/giftDetail"
  import {
    getMemberQuotaMemberSearch,
    getMemberQuotaBalance,
    getMemberDetail,
    getMemberTagList,
    MemberQuotaCheckAccount
  } from "@/api/member"
  import type { GetGiftDetailList } from "@/api/request.type"
  import type { giftDetailItem, EditQuota, GiftQuota } from "@/api/response.type"
  import { GIFT_TYPE, GIFT_RECEIVE_STATUS, CURRENCY_TYPE, BONUS_WALLET_TYPE, ERROR_CODE } from "@/utils/constants"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useQueryStore } from "@/stores/queryStore"
  import { format } from "date-fns"
  import { usePermission } from "@/hook/usePermission"

  import { useWalletBouns } from "@/hook/useWalletBouns"
  import Papa from "papaparse"

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCurrency: true,
    useGiftName: true,
    useReceiveStatus: true,
    useDatePicker: true,
    useReceiveDateType: true
  })

  const { permission } = usePermission()
  const { t } = useI18n()
  const $q = useQuasar()
  const { walletSwitch } = useWalletBouns()
  const balance = ref(0)

  const dropdownData = reactive<{
    currencyList: {
      label: string
      value: number
    }[]
    walletList: {
      label: string
      value: number
    }[]
  }>({
    currencyList: [],
    walletList: []
  })

  const { genTimeFormat, moneyFormat, numberEnumToArray } = useCommon()

  const store = useQueryStore()

  onMounted(async () => {
    store.getCurrencyList()
    await store.getMemberLevel()

    //搜尋會員
    getMember("")
    //取得會員標籤
    getMemberTag()

    //錢包類型
    numberEnumToArray(BONUS_WALLET_TYPE.Enums).forEach((item) => {
      dropdownData.walletList.push({
        label: t(BONUS_WALLET_TYPE.I18nKeys[item as keyof typeof BONUS_WALLET_TYPE.I18nKeys]) || "common.unknow",
        value: item as number
      })
    })
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getGiftDetailList)
  let catchQueryForm: GetGiftDetailList

  async function onSubmit(queryForm: GetGiftDetailList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn: QTableProps["columns"] = [
    {
      name: "type",
      label: t("table_header.gift_type_name"),
      field: "type",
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
      name: "status",
      label: t("table_header.status"),
      field: "status",
      sortable: false,
      align: "center"
    },
    {
      name: "created_at",
      label: t("table_header.created_on"),
      field: "created_at",
      sortable: false,
      align: "center"
    },
    {
      name: "received_at",
      label: t("table_header.collection_time"),
      field: "received_at",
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
  const csvColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "results",
      label: t("table_header.comparison_results"),
      field: "results",
      sortable: false,
      align: "center"
    },
    {
      name: "amount",
      label: t("edit_form.distribution_amount"),
      field: "amount",
      sortable: false,
      align: "center"
    }
  ])
  interface Tag {
    id: number
  }
  const dialogMemberData = reactive([
    {
      id: 0,
      member_level: 0,
      enable: 0,
      member_tag: [] as Tag[],
      wallets: []
    }
  ])

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    add: {
      dialogLabelI18nKey: "",
      type: DialogType.ADD,
      useActions: true,
      submitFunction: handleAdd
    }
    /*edit: {
      dialogLabelI18nKey: "",
      type: DialogType.EDIT,
      useActions: false,
      submitFunction: handleEdit
    }*/
  })

  const dialogData = reactive({
    add: {} as GiftQuota,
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

  function onAdd() {
    dialogData.add.id = 0
    // dialogData.add.currency_id = 0
    dialogData.add.amount = 0
    dialogData.add.member_account_list = []
    dialogData.add.wallet_type = BONUS_WALLET_TYPE.Enums.GENERALLY
    dialogData.add.rate = 1
    dialogData.add.name = ""
    dialogData.add.dispatched_at = ""
    dialogData.add.expired_at = ""

    //會員詳細
    dialogMemberData[0].id = 0

    //餘額規0
    balance.value = 0

    //匯入重製
    quotaModes.value = "single"
    memberListCsv.value = null
    csvResultData.value = []

    openAddDialog()
  }

  async function handleAdd() {
    openAddLoading()

    const sendData = {
      id: dialogData.add.id,
      currency_id: dialogData.add.currency_id,
      wallet_type: dialogData.add.wallet_type,
      name: dialogData.add.name,
      amount: dialogData.add.amount,
      rate: dialogData.add.rate,
      dispatched_at: dialogData.add.dispatched_at,
      expired_at: dialogData.add.expired_at,
      list: csvResultData.value
        .filter((item: { member_account: string; results: number }) => item.results !== 0)
        .map((item: { member_account: string; results: number }) => item.member_account)
    }
    /*console.log(auditRate)
    return*/

    if (!sendData.id && quotaModes.value === "single") {
      errorMsg("error_msg.please_select_member_account")
      return
    } else if (sendData.amount <= 0) {
      errorMsg("error_msg.the_amount_greater_than_0")
      return
    }
    let res
    if (quotaModes.value === "single") {
      res = await GiftDispatch(sendData)
    } else {
      res = await GiftDispatchBatch(sendData)
    }
    if (res?.code === 0) {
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
      if (res?.code === ERROR_CODE.Enums.INSUFFICIENT_BALANCE) {
        $q.notify({
          type: "negative",
          message: `${t(res.msg.split(":")[0])}${t("error_msg.insufficient_balance")}`,
          position: "top",
          timeout: 300
        })
      } else {
        $q.notify({
          type: "negative",
          message: res.msg,
          position: "top",
          timeout: 300
        })
      }

      closeAddLoading()
    }
  }

  const quotaModes = ref("single")
  const fileInput = ref(null)
  const memberListCsv = ref(null)
  const csvResultData = ref([])
  const changeMode = (modes: string) => {
    quotaModes.value = modes
  }
  const triggerFileUpload = () => {
    fileInput.value?.pickFiles()
  }
  const handleFileUpload = (file: File | null) => {
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: handleParsedData,
        error: handleParseError
      })
    }
  }
  const handleParsedData = async (result: Papa.ParseResult<unknown>) => {
    const sendData = {
      member_account_list: result.data.map((item: {}) => Object.values(item)[0])
    }

    const res = await MemberQuotaCheckAccount(sendData)
    openAddLoading()
    if (res?.code === 0) {
      const members = res.data as GiftQuota

      csvResultData.value = result.data.map((member: { account: string; amount: number }) => {
        const account = member.account
        return {
          member_account: account,
          results: members.includes(account) ? 0 : 1,
          amount: member.amount
        }
      })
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
  const handleParseError = (error: Papa.ParseError) => {
    console.error("Error parsing CSV:", error.message)
  }

  const errorMsg = (msg: string) => {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 2000
    })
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
      type: 1,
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
  const turnover = ref(0)
  const audit_turnover = ref(0)
  const setAccount = async (value: string) => {
    const member = accountOption.value.find((item: { label: string; value: number }) => item.label === value)
    if (member !== undefined) {
      getMemberBalance(member["value"], dialogData.add.currency_id)
      const sendData = {
        id: member["value"]
      }

      const res = await getMemberDetail(sendData)
      Object.assign(memberData, res.data)
      console.log(memberData)
      console.log(dialogData.add.currency_id)

      dialogMemberData[0].id = memberData.id
      dialogMemberData[0].member_level = memberData.member_level
      dialogMemberData[0].enable = memberData.enabled
      dialogMemberData[0].wallets = memberData.wallets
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

    const currencys = store.currencyList.find((item) => item.value === currency)
    if (currency) {
      const wallets = dialogMemberData[0].wallets.find(
        (item: { currency: string; audit_turnover: number; turnover: number }) =>
          item.currency === currencys?.label.split(".")[1]
      ) as { currency: string; audit_turnover: number; turnover: number } | undefined

      audit_turnover.value = wallets?.audit_turnover || 0
      turnover.value = wallets?.turnover || 0
    }
    //getPromotion(currency)
  }
  //取得該會員的詳細
  const memberData = reactive({ id: 0, member_level: 0, enabled: 0, labels: [], wallets: [] })

  let memberFilterTag: Tag[]
  const getMemberInfo = async (mode: string) => {
    let id = 0
    if (mode === "add") {
      id = dialogData.add.id
    } else if (mode === "edit") {
      id = dialogData.edit.id
    }
    const sendData = {
      id: id
    }
    const res = await getMemberDetail(sendData)
    Object.assign(memberData, res.data)
    dialogMemberData[0].id = memberData.id
    dialogMemberData[0].member_level = memberData.member_level
    dialogMemberData[0].enable = memberData.enabled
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
  }

  function getLevel(memberLevel: number) {
    for (const item of store.memberLevel) {
      if (item.value === memberLevel) {
        return item.label
      }
    }
    return ""
  }
</script>
