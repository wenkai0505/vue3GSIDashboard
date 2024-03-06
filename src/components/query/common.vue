<template>
  <div>
    <div class="row q-mb-md custom-hide">
      <q-form class="col queryForm">
        <q-slide-transition>
          <div v-if="visible" class="row q-col-gutter-md">
            <template v-for="config in Object.keys(configs)">
              <div v-if="selectFields.includes(getComponentName(config))" :class="initialEveryColumnClass">
                <dynamicComponent
                  :componentName="getComponentName(config)"
                  :name="configToNameMap[config]"
                  v-model="queryForm[configToNameMap[config]]"
                />
              </div>
              <div v-else-if="config === 'useDatePicker'" class="datePickerWrapper">
                <DateTimePicker
                  :label="configs.customDateTimeLabelI18nKey"
                  :date-time-model="dateTimeSelector"
                  :on-update-date-time="onUpdateDateTime"
                />
              </div>
              <!-- 日期類型(申請日期/核准日期) -->
              <div v-else-if="config === 'useDateType'" class="col-12 col-sm-12 col-md-12 col-lg-auto q-flex">
                <q-option-group
                  v-model="queryForm.dateType"
                  :options="dropdownData.dateTypeList"
                  type="checkbox"
                  color="primary"
                  inline
                />
              </div>
              <div v-else-if="resetFields.includes(config)" :key="config" :class="initialEveryColumnClass">
                <queryInput
                  v-model.trim="queryForm[configToNameMap[config]]"
                  :name="configToNameMap[config]"
                  type="text"
                  class="queryInput"
                  borderless
                  clearable
                  dense
                  :label="config === 'useIp' ? 'IP' : $t('query_params.' + camelToSnake(config.substring(3)))"
                  :standout="standoutColor(camelToSnake(config.substring(3)))"
                  rounded
                />
              </div>
            </template>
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
  import dynamicComponent from "@/components/query/dynamicComponent.vue"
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
    page_log: undefined,
    keyword: undefined,
    product: undefined,
    gameName: undefined,
    eventType: undefined,
    distributionStatus: undefined,
    monitoring_type: undefined,
    account: undefined,
    bet_number: undefined,
    commission_group: undefined,
    announcement_type: undefined,
    document_type: undefined,
    display_object_type: undefined,
    trading_action_type: undefined
  })

  function standoutColor(c) {
    switch (c) {
      case "member_account":
        return "bg-white text-black"
      case "general_agent_account":
        return "bg-green text-white"
      // 其他情况，你可以根据需要添加更多的case
      default:
        return "bg-gray text-white" // 默认情况
    }
  }
  function camelToSnake(str: string): string {
    return str.replace(/[A-Z]/g, (letter, index) => (index === 0 ? letter.toLowerCase() : `_${letter.toLowerCase()}`))
  }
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
          offset: (pagination.page - 1) * pagination.perPage,
          size: pagination.perPage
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

  function getComponentName(cname) {
    return cname.substring(3).charAt(0).toLowerCase() + cname.substring(4)
  }

  const selectFields = [
    "enableStatus",
    "frozenStatus",
    "memberTag",
    "commissionGroup",
    "memberTagType",
    "depositStatus",
    "withdrawStatus",
    "memberLevel",
    "quotaModifyType",
    "quotaModifyReason",
    "currency",
    "accountFlowType",
    "product",
    "productType",
    "monitoringType",
    "rewardType",
    "pageLog",
    "permissionLevel",
    "frontendStatus",
    "agentStatus",
    "eventType",
    "distributionStatus",
    "siteOperationType",
    "fundMethod",
    "service",
    "agentAccount",
    "paymentType",
    "saveStatus",
    "firstDeposit",
    "tierWhenDepositing",
    "payer",
    "operator",
    "tierWhenWithdrawal",
    "announcementType",
    "documentType",
    "displayObjectType",
    "tradingActionType"
  ]
  const resetFields = [
    "useMemberAccount",
    "useIp",
    "useGeneralAgentAccount",
    "useEnableStatus",
    "useDepositStatus",
    "useWithdrawStatus",
    "useMemberFrozenStatus",
    "useRecommender",
    "useMemberTag",
    "useMemberTagType",
    "useEmail",
    "useMemberLevel",
    "useDepositNumber",
    "useWithdrawNumber",
    "useCurrency",
    "useProduct",
    "useProductType",
    "useDateType",
    "useQuotaType",
    "useOrderNumber",
    "useQuotaModifyReason",
    "useName",
    "usePhone",
    "usePermissionLevel",
    "usePageLog",
    "useKeyword",
    "useAccountStatus",
    "useMasterAgentName",
    "useGeneralAgent",
    "useAgent",
    "useFrontendStatus",
    "useAgentStatus",
    "useGameName",
    "useEventName",
    "useEventType",
    "useDistributionStatus",
    "useCommissionGroup",
    "useRewardType",
    "useMonitoringType",
    "useAccountFlowType",
    "useTransactionNumber",
    "useSiteOperationType",
    "useAgentName",
    "usePayerName",
    "useFundMethod",
    "useService",
    "useAgentAccount",
    "useCommissionName",
    "usePaymentType",
    "useSaveStatus",
    "useFirstDeposit",
    "useTierWhenDepositing",
    "usePayer",
    "useOperator",
    "useWithdrawalNumber",
    "useTierWhenWithdrawal",
    "useBetNumber",
    "useAnnouncementType",
    "useDocumentType",
    "useDisplayObjectType",
    "useTradingActionType"
  ]
  // 映射配置和相應的name值
  const configToNameMap: { [key: string]: string } = {
    useMemberAccount: "memberAccount",
    useIp: "ip",
    useGeneralAgentAccount: "display_name",
    useEnableStatus: "enabled",
    useDepositStatus: "depositStatus",
    useWithdrawStatus: "withdrawStatus",
    useMemberFrozenStatus: "memberFrozenStatus",
    useRecommender: "recommender",
    useMemberTag: "memberTag",
    useMemberTagType: "memberTagType",
    useEmail: "email",
    useMemberLevel: "memberLevel",
    useDepositNumber: "depositNumber",
    useWithdrawNumber: "withdrawNumber",
    useCurrency: "currency",
    useProduct: "product",
    useProductType: "productType",
    useDateType: "dateType",
    useQuotaType: "quotaType",
    useOrderNumber: "orderNumber",
    useQuotaModifyReason: "quotaModifyReason",
    useName: "name",
    usePhone: "mobile",
    usePermissionLevel: "permissionLevel",
    usePageLog: "pageLog",
    useKeyword: "keyword",
    useAccountStatus: "is_ban",
    useMasterAgentName: "title",
    useGeneralAgent: "generalAgent",
    useAgent: "agent",
    useFrontendStatus: "frontendStatus",
    useAgentStatus: "agentStatus",
    useGameName: "gameName",
    useEventName: "eventName",
    useEventType: "eventType",
    useDistributionStatus: "distributionStatus",
    useCommissionGroup: "commissionGroup",
    useRewardType: "rewardType",
    useMonitoringType: "monitoringType",
    useAccountFlowType: "accountFlowType",
    useTransactionNumber: "transactionNumber",
    useSiteOperationType: "siteOperation",
    useAgentName: "agentName",
    usePayerName: "payerName",
    useFundMethod: "fundMethod",
    useService: "service",
    useAgentAccount: "agentAccount",
    useCommissionName: "commissionName",
    usePaymentType: "paymentType",
    useSaveStatus: "saveStatus",
    useFirstDeposit: "firstDeposit",
    useTierWhenDepositing: "tierWhenDepositing",
    usePayer: "payer",
    useOperator: "operator",
    useWithdrawalNumber: "withdrawalNumber",
    useTierWhenWithdrawal: "tierWhenWithdrawal",
    useBetNumber: "betNumber",
    useAnnouncementType: "announcementType",
    useDocumentType: "documentType",
    useDisplayObjectType: "displayObjectType",
    useTradingActionType: "tradingActionType"
  }
  function onReset() {
    const nowDate = genTimeFormat(new Date(), "yyyy/MM/dd")
    const resetValues: Record<string, string | undefined> = {
      from: nowDate,
      to: nowDate
    }

    resetFields.forEach((field) => {
      if (props.configs[field]) {
        const fieldName = camelToSnake(field.substring(3)) // 刪除 "use" 前綴
        queryForm[fieldName] = resetValues[fieldName] !== undefined ? resetValues[fieldName] : undefined
      }
    })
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
