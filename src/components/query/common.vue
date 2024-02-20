<template>
  <div>
    <div class="row q-mb-md custom-hide">
      <q-form class="col queryForm">
        <q-slide-transition>
          <div v-if="visible" class="row q-col-gutter-md">
            <!-- 開始時間至結束時間 -->
            <div v-if="configs.useDatePicker" class="col-12 col-sm-12 col-md-12 col-lg-2">
              <DateTimePicker
                :label="configs.customDateTimeLabelI18nKey"
                :date-time-model="dateTimeSelector"
                :on-update-date-time="onUpdateDateTime"
              />
            </div>

            <!-- 會員帳號 -->
            <div v-if="configs.useMemberAccount" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.member_account"
                name="member_account"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.member_account')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- IP -->
            <div v-if="configs.useIp" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.ip"
                name="ip"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                label="IP"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 總代帳號 -->
            <div v-if="configs.useGeneralAgentAccount" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.general_agent_account"
                name="general_agent_account"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.general_agent_account')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 標籤類型 -->
            <div v-if="configs.useMemberTagType" :class="initialEveryColumnClass">
              <memberTagTypeSelect v-model="queryForm.member_tag_type" name="member_tag_type" />
            </div>

            <!-- 啟/停用 -->
            <div v-if="configs.useStatus" :class="initialEveryColumnClass">
              <enableStatusSelect v-model="queryForm.status" name="status" />
            </div>

            <!-- 存款方式 -->
            <div v-if="configs.useDepositStatus" :class="initialEveryColumnClass">
              <depositStatusSelect v-model="queryForm.deposit_status" name="deposit_status" />
            </div>

            <!-- 取款方式 -->
            <div v-if="configs.useWithdrawStatus" :class="initialEveryColumnClass">
              <withdrawStatusSelect v-model="queryForm.withdraw_status" name="withdraw_status" />
            </div>

            <!-- 名稱 -->
            <div v-if="configs.useName" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.name"
                name="name"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.name')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 凍結狀態 -->
            <div v-if="configs.useMemberFrozenStatus" :class="initialEveryColumnClass">
              <frozenStatusSelect v-model="queryForm.member_frozen_status" name="member_frozen_status" />
            </div>

            <!-- 推薦人 -->
            <div v-if="configs.useRecommender" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.recommender"
                name="recommender"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.recommender')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 存款編號 -->
            <div v-if="configs.useDepositNumber" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.deposit_number"
                name="deposit_number"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.deposit_number')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 取款編號 -->
            <div v-if="configs.useWithdrawNumber" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.withdraw_number"
                name="withdraw_number"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.withdraw_number')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 會員層級 -->
            <div v-if="configs.useMemberLevel" :class="initialEveryColumnClass">
              <memberLevelSelect v-model="queryForm.member_level" name="member_level" />
            </div>

            <!-- 會員標籤 -->
            <div v-if="configs.useMemberTag" :class="initialEveryColumnClass">
              <memberTagSelect v-model="queryForm.member_tag" name="member_tag" />
            </div>

            <!-- Email -->
            <div v-if="configs.useEmail" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.email"
                name="email"
                type="email"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.email')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 調整類型 -->
            <div v-if="configs.useQuotaType" :class="initialEveryColumnClass">
              <quotaModifyTypeSelect v-model="queryForm.quotaType" name="quotaType" />
            </div>

            <!-- 異動原因 -->
            <div v-if="configs.useQuotaModifyReason" :class="initialEveryColumnClass">
              <quotaModifyReasonSelect v-model="queryForm.quotaModifyReason" name="quotaModifyReason" />
            </div>

            <!-- 幣別 -->
            <div v-if="configs.useCurrency" :class="initialEveryColumnClass">
              <currencySelect v-model="queryForm.currency" name="currency" />
            </div>

            <!-- 帳變類型 -->
            <div v-if="configs.useAccountFlowType" :class="initialEveryColumnClass">
              <accountFlowTypeSelect v-model="queryForm.account_flow_type" name="account_flow_type" />
            </div>

            <!-- 產品類型 -->
            <div v-if="configs.useProductType" :class="initialEveryColumnClass">
              <productTypeSelect v-model="queryForm.product_type" name="product_type" />
            </div>

            <!-- 偵查類型 -->
            <div v-if="configs.useMonitoringType" :class="initialEveryColumnClass">
              <monitoringTypeSelect v-model="queryForm.monitoring_type" name="monitoring_type" />
            </div>

            <!-- 產品 -->
            <div v-if="configs.useProduct" :class="initialEveryColumnClass">
              <productSelect v-model="queryForm.product" name="product" />
            </div>

            <!-- 派發方式 -->
            <div v-if="configs.useRewardType" :class="initialEveryColumnClass">
              <rewardTypeSelect v-model="queryForm.reward_type" name="reward_type" />
            </div>

            <!-- 頁 -->
            <div v-if="configs.usePagelog" :class="initialEveryColumnClass">
              <pageLogSelect v-model="queryForm.page_log_list" name="page_log_list" />
            </div>

            <!-- 權限等級 -->
            <div v-if="configs.usePermissionLevel" :class="initialEveryColumnClass">
              <permissionLevelSelect v-model="queryForm.permission_level" name="permission_level" />
            </div>

            <!-- 日期類型(申請日期/核准日期) -->
            <div v-if="configs.useDateType" class="col-12 col-sm-12 col-md-12 col-lg-auto q-flex">
              <DateTimePicker
                :label="configs.customDateTimeLabelI18nKey"
                :date-time-model="dateTimeSelector"
                :on-update-date-time="onUpdateDateTime"
              />
              <q-option-group
                v-model="queryForm.dateType"
                :options="dropdownData.dateTypeList"
                type="checkbox"
                color="primary"
                inline
              />
            </div>

            <!-- 單號 -->
            <div v-if="configs.useOrderNumber" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.orderNumber"
                name="orderNumber"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.order_number')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 遊戲名稱 -->
            <div v-if="configs.useGameName" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.gameName"
                name="gameName"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.game_name')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 手機 -->
            <div v-if="configs.usePhone" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.phone"
                name="phone"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.phone')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 關鍵字 -->
            <div v-if="configs.useKeyword" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.keyword"
                name="keyword"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.keyword')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 帳號狀態 -->
            <div v-if="configs.useAccountStatus" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.account_status"
                name="account_status"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.account_status')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 總代名稱 -->
            <div v-if="configs.useMasterAgentName" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.master_agent_name"
                name="master_agent_name"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.master_agent_name')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 代理 -->
            <div v-if="configs.useAgent" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.agent_account"
                name="agent_account"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.agent_account')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 前端狀態 -->
            <div v-if="configs.useFrontendStatus" :class="initialEveryColumnClass">
              <frontendStatusSelect v-model="queryForm.frontend_status" name="frontend_status" />
            </div>

            <!-- 代理端狀態 -->
            <div v-if="configs.useAgentStatus" :class="initialEveryColumnClass">
              <agentStatusSelect v-model="queryForm.agent_status" name="agent_status" />
            </div>

            <!-- 活動名稱 -->
            <div v-if="configs.useEventName" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.eventName"
                name="eventName"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.event_name')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 活動類型 -->
            <div v-if="configs.useEventType" :class="initialEveryColumnClass">
              <eventTypeSelect v-model="queryForm.eventType" name="eventType" />
            </div>

            <!-- 派發狀態 -->
            <div v-if="configs.useDistributionStatus" :class="initialEveryColumnClass">
              <distributionStatusSelect v-model="queryForm.distributionStatus" name="distributionStatus" />
            </div>

            <!-- 交易編號 -->
            <div v-if="configs.useTransactionNumber" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.transaction_number"
                name="transaction_number"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.transaction_number')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 站點營運 -->
            <div v-if="configs.useSiteOperation" :class="initialEveryColumnClass">
              <siteOperationTypeSelect v-model="queryForm.site_operation" name="site_operation" />
            </div>

            <!-- 總代帳號 -->
            <div v-if="configs.useGeneralAgent" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.general_agent"
                name="general_agent"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.general_agent')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 代理名稱 -->
            <div v-if="configs.useAgentName" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.agent_name"
                name="agent_name"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.agent_name')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 支付商名稱 -->
            <div v-if="configs.usePayerName" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.payer_name"
                name="payer_name"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.payer_name')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 金流類型 -->
            <div v-if="configs.useFundMethod" :class="initialEveryColumnClass">
              <fundMethodSelect v-model="queryForm.fund_method" name="fund_method" />
            </div>

            <!-- 服務 -->
            <div v-if="configs.useService" :class="initialEveryColumnClass">
              <serviceTypeSelect v-model="queryForm.service" name="service" />
            </div>

            <!-- 代理 -->
            <div v-if="configs.useAgents" :class="initialEveryColumnClass">
              <agentAccountSelect v-model="queryForm.agent_account" name="agent_account" />
            </div>

            <!-- 傭金名稱 -->
            <div v-if="configs.useCommissionName" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.commissionName"
                name="commissionName"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.commission_name')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 支付類型 -->
            <div v-if="configs.usePaymentType" :class="initialEveryColumnClass">
              <paymentTypeSelect v-model="queryForm.payment_type" name="payment_type" />
            </div>

            <!-- 存入狀態 -->
            <div v-if="configs.useSaveStatus" :class="initialEveryColumnClass">
              <saveStatusSelect v-model="queryForm.save_status" name="save_status" />
            </div>

            <!-- 首存 -->
            <div v-if="configs.useFirstDeposit" :class="initialEveryColumnClass">
              <firstDepositSelect v-model="queryForm.first_deposit" name="first_deposit" />
            </div>

            <!-- 存款時層級 -->
            <div v-if="configs.useTierWhenDepositing" :class="initialEveryColumnClass">
              <tierWhenDepositingSelect v-model="queryForm.first_deposit" name="first_deposit" />
            </div>

            <!-- 支付商 -->
            <div v-if="configs.usePayer" :class="initialEveryColumnClass">
              <payerSelect v-model="queryForm.payer" name="payer" />
            </div>

            <!-- 操作人 -->
            <div v-if="configs.useOperator" :class="initialEveryColumnClass">
              <operatorSelect v-model="queryForm.operator" name="operator" />
            </div>

            <!-- 出款編號 -->
            <div v-if="configs.useWithdrawalNumber" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.withdrawal_number"
                name="withdrawal_number"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('query_params.withdrawal_number')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 出款時層級 -->
            <div v-if="configs.useTierWhenWithdrawal" :class="initialEveryColumnClass">
              <tierWhenWithdrawalSelect v-model="queryForm.tier_when_withdrawal" name="tier_when_withdrawal" />
            </div>

            <!-- 帳號 -->
            <div v-if="configs.useAccount" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.account"
                name="account"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('table_header.account')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 注單編號 -->
            <div v-if="configs.useBetNumber" :class="initialEveryColumnClass">
              <queryInput
                v-model.trim="queryForm.bet_number"
                name="bet_number"
                type="text"
                class="queryInput"
                borderless
                clearable
                dense
                :label="$t('table_header.bet_number')"
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 傭金群組 -->
            <div v-if="configs.useCommissionGroup" :class="initialEveryColumnClass">
              <commissionGroupSelect v-model="queryForm.commission_group" name="commission_group" />
            </div>

            <!-- 重設 -->
            <div v-if="configs.useReset" class="col-6 col-sm-3 col-md-3 col-lg-1">
              <q-btn color="grey" class="full-width full-height" @click="onReset()">{{ $t("btn.reset") }}</q-btn>
            </div>

            <!-- 查詢 -->
            <div class="col-6 col-sm-3 col-md-3 col-lg-1">
              <q-btn color="success" class="full-width full-height" @click="onSubmit()">{{ $t("btn.search") }}</q-btn>
            </div>
          </div>
        </q-slide-transition>
      </q-form>

      <div class="col-auto" style="z-index: 2">
        <q-btn fab-mini flat color="dark" size="xs" class="q-px-md" @click="store.toggleVisible">
          {{ $t(`btn.${visible ? "hide" : "show"}`) }}
          <q-icon :name="visible ? 'expand_less' : 'expand_more'" class="q-ml-xs" />
        </q-btn>
      </div>
    </div>

    <slot name="mainContent"></slot>

    <Pagination v-if="configs.usePagination" v-bind="pagination" />
  </div>
</template>

<script lang="ts">
  import { type IQueryConfig, type IQueryParams } from "@/components/query/types/common"
  export { IQueryConfig }
</script>

<script lang="ts" setup>
  import { useCommon } from "@/hook/useCommon"
  import { useQueryStore } from "@/stores"
  import { storeToRefs } from "pinia"
  import { useQuasar } from "quasar"
  import { equals } from "ramda"
  import { PropType, defineProps, nextTick, onMounted, onUnmounted, reactive, ref, watchEffect, toRef } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { EventBusKey } from "@/symbols"
  import { injectStrict } from "@/utils/injectTyped"
  import queryInput from "@/components/query/input.vue"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import enableStatusSelect from "@/components/query/selects/enableStatus.vue"
  import frozenStatusSelect from "@/components/query/selects/frozenStatus.vue"
  import memberTagSelect from "@/components/query/selects/memberTag.vue"
  import commissionGroupSelect from "@/components/query/selects/commissionGroup.vue"
  import memberTagTypeSelect from "@/components/query/selects/memberTagType.vue"
  import depositStatusSelect from "@/components/query/selects/depositStatus.vue"
  import withdrawStatusSelect from "@/components/query/selects/withdrawStatus.vue"
  import memberLevelSelect from "@/components/query/selects/memberLevel.vue"
  import quotaModifyTypeSelect from "@/components/query/selects/quotaModifyType.vue"
  import quotaModifyReasonSelect from "@/components/query/selects/quotaModifyReason.vue"
  import currencySelect from "@/components/query/selects/currency.vue"
  import accountFlowTypeSelect from "@/components/query/selects/accountFlowType.vue"
  import productSelect from "@/components/query/selects/product.vue"
  import productTypeSelect from "@/components/query/selects/productType.vue"
  import monitoringTypeSelect from "@/components/query/selects/monitoringType.vue"
  import rewardTypeSelect from "@/components/query/selects/rewardType.vue"
  import pageLogSelect from "@/components/query/selects/pageLog.vue"
  import permissionLevelSelect from "@/components/query/selects/permissionLevel.vue"
  import frontendStatusSelect from "@/components/query/selects/frontendStatus.vue"
  import agentStatusSelect from "@/components/query/selects/agentStatus.vue"
  import eventTypeSelect from "@/components/query/selects/eventType.vue"
  import distributionStatusSelect from "@/components/query/selects/distributionStatus.vue"
  import siteOperationTypeSelect from "@/components/query/selects/siteOperationType.vue"
  import fundMethodSelect from "@/components/query/selects/fundMethod.vue"
  import serviceTypeSelect from "@/components/query/selects/serviceType.vue"
  import agentAccountSelect from "@/components/query/selects/agentAccount.vue"
  import paymentTypeSelect from "@/components/query/selects/paymentType.vue"
  import saveStatusSelect from "@/components/query/selects/saveStatus.vue"
  import firstDepositSelect from "@/components/query/selects/firstDeposit.vue"
  import tierWhenDepositingSelect from "@/components/query/selects/tierWhenDepositing.vue"
  import payerSelect from "@/components/query/selects/payer.vue"
  import operatorSelect from "@/components/query/selects/operator.vue"
  import tierWhenWithdrawalSelect from "@/components/query/selects/tierWhenWithdrawal.vue"
  import Pagination, {
    IPaginationResults,
    IPaginationSettings,
    allowPerPageList
  } from "@/components/query/pagination.vue"
  import * as CONSTANTS from "@/utils/constants"

  const $q = useQuasar()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat } = useCommon()
  const store = useQueryStore()
  const eventbus = injectStrict(EventBusKey)

  interface IDropdownItem<T> {
    label: string
    value: T
  }

  const props = defineProps({
    configs: {
      type: Object as PropType<IQueryConfig>,
      required: true,
      default: () => {}
    },
    /** 總筆數 */
    total: {
      type: [Number],
      required: false,
      default: 0
    }
  })

  const emit = defineEmits(["queryUpdate"])

  const queryForm = reactive<IQueryParams>({
    sort: "",
    sort_by: CONSTANTS.SORT_BY.Enums.ASC,
    ip: undefined,
    product_type: undefined,
    dateType: [],
    member_account: undefined,
    agent_account: undefined,
    general_agent_account: undefined,
    status: undefined,
    deposit_status: undefined,
    withdraw_status: undefined,
    account_flow_type: undefined,
    member_frozen_status: undefined,
    recommender: undefined,
    member_tag: undefined,
    member_tag_type: undefined,
    email: undefined,
    member_level: undefined,
    deposit_number: undefined,
    withdraw_number: undefined,
    start: undefined,
    end: undefined,
    currency: undefined,
    quotaType: undefined,
    orderNumber: undefined,
    quotaModifyReason: undefined,
    name: undefined,
    phone: undefined,
    permission_level: undefined,
    page_log_list: undefined,
    keyword: undefined,
    product: undefined,
    gameName: undefined,
    eventType: undefined,
    distributionStatus: undefined,
    monitoring_type: undefined,
    account: undefined,
    bet_number: undefined,
    commission_group: undefined
  })

  // 下拉選單資料
  let dropdownData = reactive({
    dateTypeList: [] as IDropdownItem<CONSTANTS.DATE_TYPE.Enums>[]
  })

  // 分頁資料
  const pagination = reactive<IPaginationSettings>({
    page: 1,
    perPage: 10,
    total: 0,
    onPagination
  })

  watchEffect(() => {
    pagination.total = props.total
  })

  let cacheQuery = {}

  function onSubmit() {
    if (props.configs.usePagination) {
      // 重新搜尋時，預設頁碼回到第1頁
      pagination.page = 1
    }

    handleSubmit()
  }

  async function handleSubmit() {
    if (props.configs.useDatePicker || props.configs.useDateType) {
      if (!dateTimeSelector.from || !dateTimeSelector.to) {
        return
      }
      queryForm.start = new Date(`${dateTimeSelector.from} 00:00:00.000`).valueOf()
      queryForm.end = new Date(`${dateTimeSelector.to} 23:59:59.999`).valueOf()
    }

    if (props.configs.useDateType && !queryForm.dateType.length) {
      $q.notify({
        type: "negative",
        message: t("error_msg.date_type_is_required"),
        position: "top",
        timeout: 300
      })
      return
    }

    // 過濾掉 undefined、空字串、0、null，或是空陣列 的參數
    const filterQueryForm = Object.keys(queryForm).reduce((queryItem: any, key: any) => {
      const _queryItem = queryItem
      if (
        (!!queryForm[key as keyof typeof queryForm] &&
          queryForm[key as keyof typeof queryForm] !== undefined &&
          queryForm[key as keyof typeof queryForm] !== "" &&
          queryForm[key as keyof typeof queryForm] !== "0" &&
          queryForm[key as keyof typeof queryForm] !== 0 &&
          queryForm[key as keyof typeof queryForm] !== null &&
          !Array.isArray(queryForm[key as keyof typeof queryForm])) ||
        (Array.isArray(queryForm[key as keyof typeof queryForm]) &&
          (queryForm[key as keyof typeof queryForm] as number[]).length > 0)
      ) {
        _queryItem[key] = queryForm[key as keyof typeof queryForm]
      }
      return _queryItem
    }, {})

    // 若 allowSameSubmit 為 false 時，比較 cacheQuery 與 filterQueryForm，相同則不送出
    if (!props.configs.allowSameSubmit && equals(cacheQuery, filterQueryForm)) {
      return
    }

    cacheQuery = filterQueryForm
    const _pagination = props.configs.usePagination
      ? {
          page: pagination.page,
          perPage: pagination.perPage
        }
      : undefined

    const location = {
      query: Object.assign({}, null, {
        ...cacheQuery,
        ..._pagination
      })
    }

    router.push(location).then(async () => {
      emit("queryUpdate", {
        ...cacheQuery,
        ..._pagination
      })
    })
  }

  const dateTimeSelector = reactive<{ from?: string; to?: string }>({
    from: undefined,
    to: undefined
  })
  const onUpdateDateTime = (newValue: { from: string; to: string }) => {
    if (!newValue) {
      dateTimeSelector.from = undefined
      dateTimeSelector.to = undefined
      return
    }
    dateTimeSelector.from = newValue.from
    dateTimeSelector.to = newValue.to
  }

  function onReset() {
    if (props.configs.useDatePicker || props.configs.useDateType) {
      let nowDate = genTimeFormat(new Date(), "yyyy/MM/dd")
      dateTimeSelector.from = nowDate
      dateTimeSelector.to = nowDate
    }

    if (props.configs.useMemberAccount) {
      queryForm.member_account = undefined
    }

    if (props.configs.useIp) {
      queryForm.ip = undefined
    }

    if (props.configs.useStatus) {
      queryForm.status = undefined
    }

    if (props.configs.useDepositStatus) {
      queryForm.deposit_status = undefined
    }

    if (props.configs.useWithdrawStatus) {
      queryForm.withdraw_status = undefined
    }

    if (props.configs.useMemberFrozenStatus) {
      queryForm.member_frozen_status = undefined
    }

    if (props.configs.useRecommender) {
      queryForm.recommender = undefined
    }

    if (props.configs.useMemberTag) {
      queryForm.member_tag = undefined
    }

    if (props.configs.useMemberTagType) {
      queryForm.member_tag_type = undefined
    }

    if (props.configs.useEmail) {
      queryForm.email = undefined
    }

    if (props.configs.useMemberLevel) {
      queryForm.member_level = undefined
    }

    if (props.configs.useDepositNumber) {
      queryForm.deposit_number = undefined
    }

    if (props.configs.useWithdrawNumber) {
      queryForm.withdraw_number = undefined
    }

    if (props.configs.useCurrency) {
      queryForm.currency = undefined
    }

    if (props.configs.useAccountFlowType) {
      queryForm.account_flow_type = undefined
    }

    if (props.configs.useProduct) {
      queryForm.product = undefined
    }

    if (props.configs.useRewardType) {
      queryForm.reward_type = undefined
    }

    if (props.configs.useQuotaType) {
      queryForm.quotaType = undefined
    }

    if (props.configs.useOrderNumber) {
      queryForm.orderNumber = undefined
    }

    if (props.configs.useQuotaModifyReason) {
      queryForm.quotaModifyReason = undefined
    }

    if (props.configs.useName) {
      queryForm.name = undefined
    }

    if (props.configs.usePhone) {
      queryForm.phone = undefined
    }

    if (props.configs.usePermissionLevel) {
      queryForm.permission_level = undefined
    }

    if (props.configs.usePagelog) {
      queryForm.page_log_list = undefined
    }

    if (props.configs.useKeyword) {
      queryForm.keyword = undefined
    }

    if (props.configs.useProductType) {
      queryForm.product_type = undefined
    }

    if (props.configs.useGameName) {
      queryForm.gameName = undefined
    }

    if (props.configs.useEventType) {
      queryForm.eventType = undefined
    }

    if (props.configs.useDistributionStatus) {
      queryForm.distributionStatus = undefined
    }

    if (props.configs.useMonitoringType) {
      queryForm.monitoring_type = undefined
    }

    if (props.configs.useSiteOperation) {
      queryForm.site_operation = undefined
    }

    if (props.configs.useFrontendStatus) {
      queryForm.frontend_status = undefined
    }

    if (props.configs.useAgentStatus) {
      queryForm.agent_status = undefined
    }

    if (props.configs.useFundMethod) {
      queryForm.fund_method = undefined
    }

    if (props.configs.useService) {
      queryForm.service = undefined
    }

    if (props.configs.useAgents) {
      queryForm.agents = undefined
    }

    if (props.configs.usePaymentType) {
      queryForm.payment_type = undefined
    }

    if (props.configs.useSaveStatus) {
      queryForm.save_status = undefined
    }

    if (props.configs.useFirstDeposit) {
      queryForm.first_deposit = undefined
    }

    if (props.configs.useTierWhenDepositing) {
      queryForm.tier_when_depositing = undefined
    }

    if (props.configs.usePayer) {
      queryForm.payer = undefined
    }

    if (props.configs.useOperator) {
      queryForm.operator = undefined
    }

    if (props.configs.useTierWhenWithdrawal) {
      queryForm.tier_when_withdrawal = undefined
    }

    if (props.configs.useCommissionGroup) {
      queryForm.commission_group = undefined
    }
  }

  // 變更頁碼
  async function onPagination(result: IPaginationResults) {
    pagination.page = result.page
    pagination.perPage = result.perPage

    const location = {
      query: Object.assign({}, null, {
        ...cacheQuery,
        page: pagination.page,
        perPage: pagination.perPage
      })
    }

    router.push(location).then(async () => {
      emit("queryUpdate", {
        ...cacheQuery,
        page: pagination.page,
        perPage: pagination.perPage
      })
    })
  }

  const initialEveryColumnClass = ref("col-12 col-sm-3 col-md-3 col-lg-1")
  const { visible } = storeToRefs(store)

  // 初始化元件
  onMounted(async () => {
    eventbus.on("toggleVisibles", () => {
      store.toggleVisible()
    })

    if (props.configs.everyColumnsClass) {
      initialEveryColumnClass.value = props.configs.everyColumnsClass
    }

    if (props.configs.usePagination && !!route.query.page && !!route.query.perPage) {
      const { page, perPage } = route.query
      if (typeof page === "string" && typeof perPage === "string") {
        pagination.page = parseInt(page)
        pagination.perPage = parseInt(perPage)
      }
      pagination.perPage =
        typeof perPage === "string" && allowPerPageList.includes(parseInt(perPage))
          ? parseInt(perPage)
          : allowPerPageList[0]
    }

    if (props.configs.useDatePicker || props.configs.useDateType) {
      const now = new Date()
      if (route.query.start) {
        try {
          const startDate = genTimeFormat(parseInt(route.query.start as string), "yyyy/MM/dd")
          dateTimeSelector.from = startDate
        } catch (e: any) {
          dateTimeSelector.from = genTimeFormat(now, "yyyy/MM/dd")
        }
      } else {
        dateTimeSelector.from = genTimeFormat(now, "yyyy/MM/dd")
      }

      if (route.query.end) {
        try {
          const endDate = genTimeFormat(parseInt(route.query.end as string), "yyyy/MM/dd")
          dateTimeSelector.to = endDate
        } catch (e: any) {
          dateTimeSelector.to = genTimeFormat(now, "yyyy/MM/dd")
        }
      } else {
        dateTimeSelector.to = genTimeFormat(now, "yyyy/MM/dd")
      }
    }

    if (props.configs.useDateType) {
      await store.getDateType()
      store.dateType.forEach((status) => {
        dropdownData.dateTypeList.push({
          label: t((CONSTANTS.DATE_TYPE.I18nKeys as any)[status] || "common.unknow"),
          value: status
        })
      })

      const { dateType } = route.query
      if (Array.isArray(dateType)) {
        dateType.forEach((queryItem) => {
          if (dropdownData.dateTypeList.find((dateTypeItem) => dateTypeItem.value === parseInt(queryItem as any))) {
            queryForm.dateType.push(parseInt(queryItem as any))
          }
        })
      } else if (
        typeof dateType === "string" &&
        dropdownData.dateTypeList.find((dateTypeItem) => dateTypeItem.value === parseInt(dateType))
      ) {
        queryForm.dateType.push(parseInt(dateType))
      } else {
        // 必填，初始時預設帶入第一個
        queryForm.dateType.push(dropdownData.dateTypeList[0].value)
      }
    }

    if (props.configs.submitOnLoaded) {
      nextTick(() => {
        handleSubmit()
      })
    }
  })

  onUnmounted(() => {
    eventbus.off("toggleVisibles")
  })
</script>

<style lang="scss" scoped>
  ::v-deep(.q-field__control),
  ::v-deep(.q-field__marginal) {
    height: unset !important;
  }
  ::v-deep(.q-field__control-container) {
    white-space: nowrap;
    overflow: hidden;
  }
  .absolute-right {
    bottom: auto;
  }
</style>
