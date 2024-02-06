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
              <q-input
                v-model.trim="queryForm.member_account"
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
              <q-input
                v-model.trim="queryForm.ip"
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
              <q-input
                v-model.trim="queryForm.general_agent_account"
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
              <q-select
                v-model="queryForm.member_tag_type"
                :options="dropdownData.memberTagTypeList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.member_tag_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 啟/停用 -->
            <div v-if="configs.useStatus" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.status"
                :options="dropdownData.statusList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.status')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 存款方式 -->
            <div v-if="configs.useDepositStatus" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.deposit_status"
                :options="dropdownData.depositStatusList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.deposit_status')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 取款方式 -->
            <div v-if="configs.useWithdrawStatus" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.withdraw_status"
                :options="dropdownData.withdrawStatusList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.withdraw_status')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 名稱 -->
            <div v-if="configs.useName" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.name"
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
              <q-select
                v-model="queryForm.member_frozen_status"
                :options="dropdownData.frozenStatusList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.member_frozen_status')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 推薦人 -->
            <div v-if="configs.useRecommender" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.recommender"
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
              <q-input
                v-model.trim="queryForm.deposit_number"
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
              <q-input
                v-model.trim="queryForm.withdraw_number"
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
              <q-select
                v-model="queryForm.member_level"
                :options="dropdownData.memberLevelList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.member_level')"
                :option-label="(item) => item.label"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 會員標籤 -->
            <div v-if="configs.useMemberTag" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.member_tag"
                :options="dropdownData.memberTagList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.member_tag')"
                :option-label="(item) => item.label"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- Email -->
            <div v-if="configs.useEmail" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.email"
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
              <q-select
                v-model="queryForm.quotaType"
                :options="dropdownData.quotaTypeList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.quota_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 異動原因 -->
            <div v-if="configs.useQuotaModifyReason" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.quotaModifyReason"
                :options="dropdownData.quotaModifyReasonList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.modify_reason')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 幣別 -->
            <div v-if="configs.useCurrency" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.currency"
                :options="dropdownData.currencyList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.currency')"
                :option-label="(item) => item.label"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <!-- 帳變類型 -->
            <div v-if="configs.useAccountFlowType" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.account_flow_type"
                :options="dropdownData.accountFlowTypeList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.account_flow_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <!-- 產品類型 -->
            <div v-if="configs.useProductType" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.product_type"
                :options="dropdownData.productTypeList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.product_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <!-- 偵查類型 -->
            <div v-if="configs.useMonitoringType" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.monitoring_type"
                :options="dropdownData.monitoringTypeList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.monitoring_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <!-- 產品 -->
            <div v-if="configs.useProduct" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.product"
                :options="dropdownData.productList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.product')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 派發方式 -->
            <div v-if="configs.useRewardType" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.reward_type"
                :options="dropdownData.rewardTypeList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('table_header.reward_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!--頁 -->
            <div v-if="configs.usePagelog" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.page_log_list"
                :options="dropdownData.pageLogList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.page')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 權限等級 -->
            <div v-if="configs.usePermissionLevel" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.permission_level"
                :options="dropdownData.permissionLevelList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.permission_level')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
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
              <q-input
                v-model.trim="queryForm.orderNumber"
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
              <q-input
                v-model.trim="queryForm.gameName"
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
              <q-input
                v-model.trim="queryForm.phone"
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
              <q-input
                v-model.trim="queryForm.keyword"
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
              <q-input
                v-model.trim="queryForm.account_status"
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
              <q-input
                v-model.trim="queryForm.master_agent_name"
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
              <q-input
                v-model.trim="queryForm.agent_account"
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
              <q-select
                v-model="queryForm.frontend_status"
                :options="dropdownData.frontendStatusList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.frontend_status')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 代理端狀態 -->
            <div v-if="configs.useAgentStatus" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.agent_status"
                :options="dropdownData.agentStatusList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.agent_status')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 活動名稱 -->
            <div v-if="configs.useEventName" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.eventName"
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
              <q-select
                v-model="queryForm.eventType"
                :options="dropdownData.eventTypeList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.event_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 派發方式 -->
            <div v-if="configs.useDistributionType" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.distributionType"
                :options="dropdownData.distributionTypeList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.distribution_type')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 派發狀態 -->
            <div v-if="configs.useDistributionStatus" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.distributionStatus"
                :options="dropdownData.distributionStatusList"
                class="queryInput"
                borderless
                clearable
                dense
                emit-value
                :label="$t('query_params.state')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 交易編號 -->
            <div v-if="configs.useTransactionNumber" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.transaction_number"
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
              <q-select
                v-model="queryForm.site_operation"
                :options="dropdownData.siteOperationTypeList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.site_operation')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 總代帳號 -->
            <div v-if="configs.useGeneralAgent" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.general_agent"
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
              <q-input
                v-model.trim="queryForm.agent_name"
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
              <q-input
                v-model.trim="queryForm.payer_name"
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
              <q-select
                v-model="queryForm.fund_method"
                :options="dropdownData.fund_methodList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.fund_method')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 服務 -->
            <div v-if="configs.useService" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.service"
                :options="dropdownData.serviceList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.services')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 代理 -->
            <div v-if="configs.useAgents" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.agent_account"
                :options="dropdownData.agentDropdownList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.agent')"
                :option-label="(item) => item.label"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 傭金名稱 -->
            <div v-if="configs.useCommissionName" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.commissionName"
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
              <q-select
                v-model="queryForm.payment_type"
                :options="dropdownData.paymentTypeList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.payment_types')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 存入狀態 -->
            <div v-if="configs.useSaveStatus" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.save_status"
                :options="dropdownData.saveStatusList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.save_status')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 首存 -->
            <div v-if="configs.useFirstDeposit" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.first_deposit"
                :options="dropdownData.firstDepositList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.first_deposit')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 存款時層級 -->
            <div v-if="configs.useTierWhenDepositing" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.tier_when_depositing"
                :options="dropdownData.tierWhenDepositingList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.tier_when_depositing')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 支付商 -->
            <div v-if="configs.usePayer" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.payer"
                :options="dropdownData.payerList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.payer')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 操作人 -->
            <div v-if="configs.useOperator" :class="initialEveryColumnClass">
              <q-select
                v-model="queryForm.operator"
                :options="dropdownData.operatorList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.operator')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 出款編號 -->
            <div v-if="configs.useWithdrawalNumber" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.withdrawal_number"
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
              <q-select
                v-model="queryForm.tier_when_withdrawal"
                :options="dropdownData.tierWhenWithdrawalList"
                class="queryInput"
                borderless
                dense
                emit-value
                :label="$t('query_params.tier_when_withdrawal')"
                :option-label="(item) => $t(item.label)"
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>

            <!-- 帳號 -->
            <div v-if="configs.useAccount" :class="initialEveryColumnClass">
              <q-input
                v-model.trim="queryForm.account"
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
              <q-input
                v-model.trim="queryForm.bet_number"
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

  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import Pagination, {
    IPaginationResults,
    IPaginationSettings,
    allowPerPageList
  } from "@/components/query/pagination.vue"
  import {
    ACCOUNT_FLOW_TYPE,
    DATE_TYPE,
    DEPOSIT_STATUS,
    DISTRIBUTION_STATUS,
    DISTRIBUTION_TYPE,
    EVENT_TYPE,
    FIRST_DEPOSIT_TYPE,
    FROZEN_STATUS,
    FUND_METHOD_TYPE,
    MEMBER_TAG_TYPE,
    MONITORING_TYPE,
    OPERATOR,
    PAGE_LOG_LIST,
    PAYER,
    PRODUCT_TYPE,
    QUOTA_MODIFY_REASON,
    QUOTA_TYPE,
    REWARD_TYPE,
    SAVE_STATUS_TYPE,
    SERVICE_TYPE,
    SITE_OPERATION,
    SORT_BY,
    STATUS,
    TIER_WHEN_DEPOSITING_TYPE,
    WITHDRAW_STATUS
  } from "@/utils/constants"

  const $q = useQuasar()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat } = useCommon()
  const store = useQueryStore()
  const eventbus = injectStrict(EventBusKey)

  export interface IQueryConfig {
    /** 每個篩選器的class，便於設定欲佔的尺寸 (預設為: "col-12 col-sm-3 col-md-3 col-lg-2") */
    everyColumnsClass?: string

    /** 首次進入頁面時是否自動查詢一次 */
    submitOnLoaded?: boolean

    /** 相同篩選條件是否允許重複送出 */
    allowSameSubmit?: boolean

    /** 是否啟用「重設」按鈕 */
    useReset?: boolean

    /** 是否啟用「頁碼」 */
    usePagination?: boolean

    /** 是否啟用「日期時間選擇器」 */
    useDatePicker?: boolean

    /** 日期時間選擇器的 label 名稱(i18n key) */
    customDateTimeLabelI18nKey?: string

    /** 是否啟用「會員帳號」 */
    useMemberAccount?: boolean

    /** 是否啟用「IP」 */
    useIp?: boolean

    /** 是否啟用「總代帳號」 */
    useGeneralAgentAccount?: boolean

    /** 是否啟用「狀態」 */
    useStatus?: boolean

    /** 是否啟用「存款方式」 */
    useDepositStatus?: boolean

    /** 是否啟用「取款方式」 */
    useWithdrawStatus?: boolean

    /** 是否啟用「凍結狀態」 */
    useMemberFrozenStatus?: boolean

    /** 是否啟用「推薦人」 */
    useRecommender?: boolean

    /** 是否啟用「會員標籤」 */
    useMemberTag?: boolean

    /** 是否啟用「會員標籤類型」 */
    useMemberTagType?: boolean

    /** 是否啟用「Email」 */
    useEmail?: boolean

    /** 是否啟用「會員層級」 */
    useMemberLevel?: boolean

    /** 是否啟用「存款編號」 */
    useDepositNumber?: boolean

    /** 是否啟用「取款編號」 */
    useWithdrawNumber?: boolean

    /** 是否啟用「幣別」 */
    useCurrency?: boolean

    /** 是否啟用「產品」 */
    useProduct?: boolean

    /** 是否啟用「產品類型」 */
    useProductType?: boolean

    /** 是否啟用「日期類型」 */
    useDateType?: boolean

    /** 是否啟用「調整類型」 */
    useQuotaType?: boolean

    /** 是否啟用「單號」 */
    useOrderNumber?: boolean

    /** 是否啟用「異動原因」 */
    useQuotaModifyReason?: boolean

    /** 是否啟用「名稱」 */
    useName?: boolean

    /** 是否啟用「手機」 */
    usePhone?: boolean

    /** 是否啟用「權限等級」 */
    usePermissionLevel?: boolean

    /** 是否啟用「頁面」 */
    usePagelog?: boolean

    /** 是否啟用「關鍵字」 */
    useKeyword?: boolean

    /** 是否啟用「帳號狀態」 */
    useAccountStatus?: boolean

    /** 是否啟用「總代名稱」 */
    useMasterAgentName?: boolean

    /** 是否啟用「總代」 */
    useGeneralAgent?: boolean

    /** 是否啟用「代理」 */
    useAgent?: boolean

    /** 是否啟用「前端狀態」 */
    useFrontendStatus?: boolean

    /** 是否啟用「代理端狀態」 */
    useAgentStatus?: boolean

    /** 是否啟用「遊戲名稱」 */
    useGameName?: boolean

    /** 是否啟用「活動名稱」 */
    useEventName?: boolean

    /** 是否啟用「活動類型」 */
    useEventType?: boolean

    /** 是否啟用「派發方式」 */
    useDistributionType?: boolean

    /** 是否啟用「派發狀態」 */
    useDistributionStatus?: boolean

    /** 是否啟用「佣金群組」 */
    useCommissionGroup?: boolean

    /** 是否啟用「派發方式」 */
    useRewardType?: boolean

    /** 是否啟用「偵查類型」 */
    useMonitoringType?: boolean

    /** 是否啟用「帳變類型」 */
    useAccountFlowType?: boolean

    /** 是否啟用「交易編號」 */
    useTransactionNumber?: boolean

    /** 是否啟用「站點營運」 */
    useSiteOperation?: boolean

    /** 是否啟用「代理名稱」 */
    useAgentName?: boolean

    /** 是否啟用「支付商名稱」 */
    usePayerName?: boolean

    /** 是否啟用「金流類型」 */
    useFundMethod?: boolean

    /** 是否啟用「服務」 */
    useService?: boolean

    /** 是否啟用「代理」 */
    useAgents?: boolean

    /** 是否啟用「傭金名稱」 */
    useCommissionName?: boolean

    /** 是否啟用「支付類型」 */
    usePaymentType?: boolean

    /** 是否啟用「存入狀態」 */
    useSaveStatus?: boolean

    /** 是否啟用「首存」 */
    useFirstDeposit?: boolean

    /** 是否啟用「存款時層級」 */
    useTierWhenDepositing?: boolean

    /** 是否啟用「支付商」 */
    usePayer?: boolean

    /** 是否啟用「操作人」 */
    useOperator?: boolean

    /** 是否啟用「出款編號」 */
    useWithdrawalNumber?: boolean

    /** 是否啟用「出款時層級」 */
    useTierWhenWithdrawal?: boolean

    /** 是否啟用「帳號」 */
    useAccount?: boolean

    /** 是否啟用「注單編號」 */
    useBetNumber?: boolean
  }

  export interface IQueryParams {
    sort: string
    sort_by: SORT_BY.Enums
    ip?: string
    product_name?: string
    product_type?: string
    dateType: DATE_TYPE.Enums[]
    member_account?: string
    general_agent_account?: string
    status?: STATUS.Enums
    deposit_status?: DEPOSIT_STATUS.Enums
    withdraw_status?: WITHDRAW_STATUS.Enums
    account_flow_type?: ACCOUNT_FLOW_TYPE.Enums
    member_frozen_status?: FROZEN_STATUS.Enums
    recommender?: string
    member_tag?: number
    member_tag_type?: number
    email?: string
    member_level?: number
    deposit_number?: string
    withdraw_number?: string
    start?: number
    end?: number
    types?: number[]
    currency?: string
    quotaType?: QUOTA_TYPE.Enums
    orderNumber?: string
    quotaModifyReason?: QUOTA_MODIFY_REASON.Enums
    name?: string
    phone?: string
    permission_level?: number
    page_log_list?: PAGE_LOG_LIST.Enums
    keyword?: string
    stop_or_enable?: number
    account_status?: string
    master_agent_name?: string
    general_agent?: string
    agent_account?: string
    frontend_status?: number
    agent_status?: number
    product?: string
    gameName?: string
    eventName?: string
    eventType?: EVENT_TYPE.Enums
    distributionType?: DISTRIBUTION_TYPE.Enums
    distributionStatus?: DISTRIBUTION_STATUS.Enums
    monitoring_type?: string
    reward_type?: number
    transaction_number?: string
    site_operation?: number
    agent_name?: string
    payer_name?: string
    fund_method?: number
    service?: number
    agents?: number
    commissionName?: string
    payment_type?: number
    save_status?: number
    first_deposit?: number
    tier_when_depositing?: number
    payer?: number
    operator?: number
    withdrawal_number?: string
    tier_when_withdrawal?: number
    account?: string
    bet_number?: number
  }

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
    sort_by: SORT_BY.Enums.ASC,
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
    distributionType: undefined,
    distributionStatus: undefined,
    monitoring_type: undefined,
    account: undefined,
    bet_number: undefined
  })

  // 下拉選單資料
  let dropdownData = reactive({
    agentDropdownList: [] as IDropdownItem<string>[],
    statusList: [] as IDropdownItem<STATUS.Enums>[],
    dateTypeList: [] as IDropdownItem<DATE_TYPE.Enums>[],
    accountFlowTypeList: [] as IDropdownItem<ACCOUNT_FLOW_TYPE.Enums>[],
    depositStatusList: [] as IDropdownItem<DEPOSIT_STATUS.Enums>[],
    withdrawStatusList: [] as IDropdownItem<WITHDRAW_STATUS.Enums>[],
    frozenStatusList: [] as IDropdownItem<FROZEN_STATUS.Enums>[],
    memberTagList: [] as IDropdownItem<number>[],
    memberLevelList: [] as IDropdownItem<number>[],
    currencyList: [] as IDropdownItem<string>[],
    productNameList: [] as IDropdownItem<string>[],
    quotaTypeList: [] as IDropdownItem<number>[],
    quotaModifyReasonList: [] as IDropdownItem<number>[],
    memberTagTypeList: [] as IDropdownItem<number>[],
    permissionLevelList: [] as IDropdownItem<number>[],
    pageLogList: [] as IDropdownItem<PAGE_LOG_LIST.Enums>[],
    productTypeList: [] as IDropdownItem<string>[],
    productList: [] as IDropdownItem<string>[],
    eventTypeList: [] as IDropdownItem<EVENT_TYPE.Enums>[],
    distributionTypeList: [] as IDropdownItem<DISTRIBUTION_TYPE.Enums>[],
    distributionStatusList: [] as IDropdownItem<DISTRIBUTION_STATUS.Enums>[],
    rewardTypeList: [] as IDropdownItem<REWARD_TYPE.Enums>[],
    monitoringTypeList: [] as IDropdownItem<string>[],
    siteOperationTypeList: [] as IDropdownItem<SITE_OPERATION.Enums>[],
    frontendStatusList: [] as IDropdownItem<STATUS.Enums>[],
    agentStatusList: [] as IDropdownItem<STATUS.Enums>[],
    fund_methodList: [] as IDropdownItem<FUND_METHOD_TYPE.Enums>[],
    serviceList: [] as IDropdownItem<SERVICE_TYPE.Enums>[],
    agentsList: [] as IDropdownItem<STATUS.Enums>[],
    paymentTypeList: [] as IDropdownItem<FUND_METHOD_TYPE.Enums>[],
    saveStatusList: [] as IDropdownItem<SAVE_STATUS_TYPE.Enums>[],
    firstDepositList: [] as IDropdownItem<FIRST_DEPOSIT_TYPE.Enums>[],
    tierWhenDepositingList: [] as IDropdownItem<TIER_WHEN_DEPOSITING_TYPE.Enums>[],
    payerList: [] as IDropdownItem<PAYER.Enums>[],
    operatorList: [] as IDropdownItem<OPERATOR.Enums>[],
    tierWhenWithdrawalList: [] as IDropdownItem<TIER_WHEN_DEPOSITING_TYPE.Enums>[]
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
    if (props.configs.useDatePicker) {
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
    if (props.configs.useDatePicker) {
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
      queryForm.status = dropdownData.statusList[0].value
    }

    if (props.configs.useDepositStatus) {
      queryForm.deposit_status = dropdownData.depositStatusList[0].value
    }

    if (props.configs.useWithdrawStatus) {
      queryForm.withdraw_status = dropdownData.withdrawStatusList[0].value
    }

    if (props.configs.useMemberFrozenStatus) {
      queryForm.member_frozen_status = dropdownData.frozenStatusList[0].value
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

    if (props.configs.useProduct) {
      queryForm.product = undefined
    }

    if (props.configs.useQuotaType) {
      queryForm.quotaType = dropdownData.quotaTypeList[0].value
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
      queryForm.product_type = dropdownData.productTypeList[0].value
    }
    if (props.configs.useProduct) {
      queryForm.product = dropdownData.productList[0].value
    }
    if (props.configs.useGameName) {
      queryForm.gameName = undefined
    }
    if (props.configs.useEventType) {
      queryForm.eventType = dropdownData.eventTypeList[0].value
    }
    if (props.configs.useDistributionType) {
      queryForm.distributionType = dropdownData.distributionTypeList[0].value
    }
    if (props.configs.useDistributionStatus) {
      queryForm.distributionStatus = dropdownData.distributionStatusList[0].value
    }
    if (props.configs.useMonitoringType) {
      queryForm.monitoring_type = dropdownData.monitoringTypeList[0].value
    }
    if (props.configs.useSiteOperation) {
      queryForm.site_operation = dropdownData.siteOperationTypeList[0].value
    }

    if (props.configs.useFrontendStatus) {
      queryForm.frontend_status = dropdownData.statusList[0].value
    }

    if (props.configs.useAgentStatus) {
      queryForm.agent_status = dropdownData.statusList[0].value
    }

    if (props.configs.useFundMethod) {
      queryForm.fund_method = dropdownData.fund_methodList[0].value
    }

    if (props.configs.useService) {
      queryForm.service = dropdownData.serviceList[0].value
    }

    if (props.configs.useAgents) {
      queryForm.agents = dropdownData.agentsList[0].value
    }

    if (props.configs.usePaymentType) {
      queryForm.payment_type = dropdownData.paymentTypeList[0].value
    }

    if (props.configs.useSaveStatus) {
      queryForm.save_status = dropdownData.saveStatusList[0].value
    }

    if (props.configs.useFirstDeposit) {
      queryForm.first_deposit = dropdownData.firstDepositList[0].value
    }

    if (props.configs.useTierWhenDepositing) {
      queryForm.tier_when_depositing = dropdownData.tierWhenDepositingList[0].value
    }

    if (props.configs.usePayer) {
      queryForm.payer = dropdownData.payerList[0].value
    }

    if (props.configs.useOperator) {
      queryForm.operator = dropdownData.operatorList[0].value
    }

    if (props.configs.useTierWhenWithdrawal) {
      queryForm.tier_when_withdrawal = dropdownData.tierWhenWithdrawalList[0].value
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

    if (props.configs.useDatePicker) {
      const now = new Date()
      if (route.query.start) {
        try {
          const startDate = genTimeFormat(parseInt(route.query.start as string), "yyyy/MM/dd")
          // console.log(`startDate: ${startDate}`)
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
          // console.log(`endDate: ${endDate}`)
          dateTimeSelector.to = endDate
        } catch (e: any) {
          dateTimeSelector.to = genTimeFormat(now, "yyyy/MM/dd")
        }
      } else {
        dateTimeSelector.to = genTimeFormat(now, "yyyy/MM/dd")
      }
    }

    if (props.configs.useMemberAccount && !!route.query.member_account) {
      const { member_account } = route.query
      if (typeof member_account === "string") {
        queryForm.member_account = member_account
      }
    }

    if (props.configs.useIp && !!route.query.ip) {
      const { ip } = route.query
      if (typeof ip === "string") {
        queryForm.ip = ip
      }
    }

    if (props.configs.useDepositNumber && !!route.query.deposit_number) {
      const { deposit_number } = route.query
      if (typeof deposit_number === "string") {
        queryForm.deposit_number = deposit_number
      }
    }

    if (props.configs.useWithdrawNumber && !!route.query.withdraw_number) {
      const { withdraw_number } = route.query
      if (typeof withdraw_number === "string") {
        queryForm.withdraw_number = withdraw_number
      }
    }

    if (props.configs.useStatus) {
      for (const id in STATUS.I18nKeys) {
        dropdownData.statusList.push({
          label: (STATUS.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.status = dropdownData.statusList[0].value
      const { status } = route.query

      if (typeof status === "string" && dropdownData.statusList.find((item) => item.value === (status as any))) {
        queryForm.status = status as any
      }
    }

    if (props.configs.useFrontendStatus) {
      for (const id in STATUS.I18nKeys) {
        dropdownData.frontendStatusList.push({
          label: (STATUS.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.frontend_status = dropdownData.frontendStatusList[0].value
      const { frontend_status } = route.query

      if (
        typeof frontend_status === "string" &&
        dropdownData.frontendStatusList.find((item) => item.value === (frontend_status as any))
      ) {
        queryForm.frontend_status = frontend_status as any
      }
    }

    if (props.configs.useAgentStatus) {
      for (const id in STATUS.I18nKeys) {
        dropdownData.agentStatusList.push({
          label: (STATUS.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.agent_status = dropdownData.agentStatusList[0].value
      const { agent_status } = route.query

      if (
        typeof agent_status === "string" &&
        dropdownData.agentStatusList.find((item) => item.value === (agent_status as any))
      ) {
        queryForm.agent_status = agent_status as any
      }
    }
    if (props.configs.useAccountFlowType) {
      for (const id in ACCOUNT_FLOW_TYPE.I18nKeys) {
        dropdownData.accountFlowTypeList.push({
          label: (ACCOUNT_FLOW_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.account_flow_type = dropdownData.accountFlowTypeList[0].value
      const { account_flow_type } = route.query

      if (
        typeof account_flow_type === "string" &&
        dropdownData.accountFlowTypeList.find((item) => item.value === (account_flow_type as any))
      ) {
        queryForm.account_flow_type = account_flow_type as any
      }
    }

    if (props.configs.useMemberFrozenStatus) {
      for (const id in FROZEN_STATUS.I18nKeys) {
        dropdownData.frozenStatusList.push({
          label: (FROZEN_STATUS.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.member_frozen_status = dropdownData.frozenStatusList[0].value
      const { member_frozen_status } = route.query

      if (
        typeof member_frozen_status === "string" &&
        dropdownData.frozenStatusList.find((item) => item.value === (member_frozen_status as any))
      ) {
        queryForm.member_frozen_status = member_frozen_status as any
      }
    }

    if (props.configs.useRecommender && !!route.query.recommender) {
      const { recommender } = route.query
      if (typeof recommender === "string") {
        queryForm.recommender = recommender
      }
    }

    if (props.configs.useMemberTag) {
      const { memberTag, getMemberTag } = store

      await store.getMemberTag()
      store.memberTag.forEach((tag) => {
        dropdownData.memberTagList.push({
          label: tag.toString(),
          value: tag
        })
      })

      const { member_tag } = route.query
      if (
        typeof member_tag === "string" &&
        dropdownData.memberTagList.find((item) => item.value === parseInt(member_tag))
      ) {
        queryForm.member_tag = parseInt(member_tag)
      }
    }

    if (props.configs.useMemberTagType) {
      await store.getMemberTagType()
      store.memberTagType.forEach((tagType) => {
        dropdownData.memberTagTypeList.push({
          label: (MEMBER_TAG_TYPE.I18nKeys as any)[tagType] || "common.unknow",
          value: tagType
        })
      })

      const { member_tag_type } = route.query
      if (
        typeof member_tag_type === "string" &&
        dropdownData.memberTagTypeList.find((item) => item.value === parseInt(member_tag_type))
      ) {
        queryForm.member_tag_type = parseInt(member_tag_type)
      }
    }

    if (props.configs.useEmail && !!route.query.email) {
      const { email } = route.query
      if (typeof email === "string") {
        queryForm.email = email
      }
    }
    if (props.configs.usePhone && !!route.query.phone) {
      const { phone } = route.query
      if (typeof phone === "string") {
        queryForm.phone = phone
      }
    }

    if (props.configs.useDateType) {
      await store.getDateType()
      store.dateType.forEach((status) => {
        dropdownData.dateTypeList.push({
          label: t((DATE_TYPE.I18nKeys as any)[status] || "common.unknow"),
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

    if (props.configs.useDepositStatus) {
      await store.getDepositStatus()
      store.depositStatus.forEach((status) => {
        dropdownData.depositStatusList.push({
          label: (DEPOSIT_STATUS.I18nKeys as any)[status] || "common.unknow",
          value: status
        })
      })

      const { deposit_status } = route.query
      if (
        typeof deposit_status === "string" &&
        dropdownData.depositStatusList.find((item) => item.value === parseInt(deposit_status))
      ) {
        queryForm.deposit_status = parseInt(deposit_status)
      }
    }

    if (props.configs.useWithdrawStatus) {
      await store.getWithdrawStatus()
      store.withdrawStatus.forEach((status) => {
        dropdownData.withdrawStatusList.push({
          label: (WITHDRAW_STATUS.I18nKeys as any)[status] || "common.unknow",
          value: status
        })
      })

      const { withdraw_status } = route.query
      if (
        typeof withdraw_status === "string" &&
        dropdownData.withdrawStatusList.find((item) => item.value === parseInt(withdraw_status))
      ) {
        queryForm.withdraw_status = parseInt(withdraw_status)
      }
    }

    if (props.configs.useMemberLevel) {
      await store.getMemberLevel()
      store.memberLevel.forEach((level) => {
        dropdownData.memberLevelList.push({
          label: level.toString(),
          value: level
        })
      })

      const { member_level } = route.query
      if (
        typeof member_level === "string" &&
        dropdownData.memberLevelList.find((item) => item.value === parseInt(member_level))
      ) {
        queryForm.member_level = parseInt(member_level)
      }
    }
    if (props.configs.usePermissionLevel) {
      await store.getPermissionLevel()
      store.permissionLevel.forEach((level) => {
        dropdownData.permissionLevelList.push({
          label: level === "All" ? "common.all" : level,
          value: level
        })
      })

      queryForm.permission_level = dropdownData.permissionLevelList[0].value
      const { permission_level } = route.query
      if (
        typeof permission_level === "string" &&
        dropdownData.permissionLevelList.find((item) => item.value === parseInt(permission_level))
      ) {
        queryForm.permission_level = parseInt(permission_level)
      }
    }
    if (props.configs.useProduct) {
      await store.getProduct()
      store.productList.forEach((pt) => {
        dropdownData.productList.push({
          label: pt === "All" ? "common.all" : pt,
          value: pt
        })
      })

      queryForm.product = dropdownData.productList[0].value
      const { product } = route.query
      if (typeof product === "string" && dropdownData.productList.find((item) => item.value === product)) {
        queryForm.product = product
      }
    }

    if (props.configs.useProductType) {
      for (const id in PRODUCT_TYPE.I18nKeys) {
        dropdownData.productTypeList.push({
          label: (PRODUCT_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.product_type = dropdownData.productTypeList[0].value
      const { product_type } = route.query

      if (
        typeof product_type === "string" &&
        dropdownData.productTypeList.find((item) => item.value === (product_type as any))
      ) {
        queryForm.product_type = product_type as any
      }
    }

    if (props.configs.useMonitoringType) {
      for (const id in MONITORING_TYPE.I18nKeys) {
        dropdownData.monitoringTypeList.push({
          label: (MONITORING_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.monitoring_type = dropdownData.monitoringTypeList[0].value
      const { monitoring_type } = route.query

      if (
        typeof monitoring_type === "string" &&
        dropdownData.monitoringTypeList.find((item) => item.value === (monitoring_type as any))
      ) {
        queryForm.product_type = monitoring_type as any
      }
    }

    if (props.configs.useSiteOperation) {
      for (const id in SITE_OPERATION.I18nKeys) {
        dropdownData.siteOperationTypeList.push({
          label: (SITE_OPERATION.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.site_operation = dropdownData.siteOperationTypeList[0].value
      const { site_operation } = route.query

      if (
        typeof site_operation === "string" &&
        dropdownData.siteOperationTypeList.find((item) => item.value === (site_operation as any))
      ) {
        queryForm.product_type = site_operation as any
      }
    }

    if (props.configs.useGameName && !!route.query.gameName) {
      const { gameName } = route.query
      if (typeof gameName === "string") {
        queryForm.gameName = gameName
      }
    }

    if (props.configs.usePagelog) {
      await store.getPageLogList()
      store.pageLogList.forEach((id) => {
        dropdownData.pageLogList.push({
          label: (PAGE_LOG_LIST.I18nKeys as any)[id] || "common.unknow",
          value: id
        })
      })
      queryForm.page_log_list = dropdownData.pageLogList[0].value

      const { page_log_list } = route.query
      if (
        typeof page_log_list === "string" &&
        dropdownData.pageLogList.find((item) => item.value === parseInt(page_log_list))
      ) {
        queryForm.page_log_list = parseInt(page_log_list)
      }
    }
    if (props.configs.useCurrency) {
      await store.getCurrencyList()
      store.currencyList.forEach((currency) => {
        dropdownData.currencyList.push({
          label: currency,
          value: currency
        })
      })

      const { currency } = route.query
      if (typeof currency === "string" && dropdownData.currencyList.find((item) => item.value === currency)) {
        queryForm.currency = currency
      }
    }

    if (props.configs.useQuotaType) {
      await store.getQuotaTypeList()
      store.quotaTypeList.forEach((quotaType) => {
        dropdownData.quotaTypeList.push({
          label: (QUOTA_TYPE.I18nKeys as any)[quotaType] || "common.unknow",
          value: quotaType
        })
      })

      const { quotaType } = route.query
      if (
        typeof quotaType === "string" &&
        dropdownData.quotaTypeList.find((item) => item.value === parseInt(quotaType))
      ) {
        queryForm.quotaType = parseInt(quotaType)
      } else {
        queryForm.quotaType = dropdownData.quotaTypeList[0].value
      }
    }

    if (props.configs.useOrderNumber && !!route.query.orderNumber) {
      const { orderNumber } = route.query
      if (typeof orderNumber === "string") {
        queryForm.orderNumber = orderNumber
      }
    }

    if (props.configs.useQuotaModifyReason) {
      await store.getQuotaModifyReasonList()
      store.quotaModifyReasonList.forEach((quotaModifyReason) => {
        dropdownData.quotaModifyReasonList.push({
          label: (QUOTA_MODIFY_REASON.I18nKeys as any)[quotaModifyReason] || "common.unknow",
          value: quotaModifyReason
        })
      })

      const { quotaModifyReason } = route.query
      if (
        typeof quotaModifyReason === "string" &&
        dropdownData.quotaModifyReasonList.find((item) => item.value === parseInt(quotaModifyReason))
      ) {
        queryForm.quotaModifyReason = parseInt(quotaModifyReason)
      }
    }

    if (props.configs.useName && !!route.query.name) {
      const { name } = route.query
      if (typeof name === "string") {
        queryForm.name = name
      }
    }

    if (props.configs.submitOnLoaded) {
      nextTick(() => {
        handleSubmit()
      })
    }

    if (props.configs.useEventName && !!route.query.eventName) {
      const { eventName } = route.query
      if (typeof eventName === "string") {
        queryForm.eventName = eventName
      }
    }

    if (props.configs.useEventType) {
      await store.getEventTypeList()
      store.eventTypeList.forEach((eventType) => {
        dropdownData.eventTypeList.push({
          label: (EVENT_TYPE.I18nKeys as any)[eventType] || "common.unknow",
          value: eventType
        })
      })

      const { eventType } = route.query
      if (
        typeof eventType === "string" &&
        dropdownData.eventTypeList.find((item) => item.value === parseInt(eventType))
      ) {
        queryForm.eventType = parseInt(eventType)
      }
    }

    if (props.configs.useDistributionType) {
      await store.getDistributionTypeList()
      store.distributionTypeList.forEach((distributionType) => {
        dropdownData.distributionTypeList.push({
          label: (DISTRIBUTION_TYPE.I18nKeys as any)[distributionType] || "common.unknow",
          value: distributionType
        })
      })

      const { distributionType } = route.query
      if (
        typeof distributionType === "string" &&
        dropdownData.distributionTypeList.find((item) => item.value === parseInt(distributionType))
      ) {
        queryForm.distributionType = parseInt(distributionType)
      }
    }

    if (props.configs.useDistributionStatus) {
      await store.getDistributionStatusList()
      store.distributionStatusList.forEach((distributionStatus) => {
        dropdownData.distributionStatusList.push({
          label: (DISTRIBUTION_STATUS.I18nKeys as any)[distributionStatus] || "common.unknow",
          value: distributionStatus
        })
      })

      const { distributionStatus } = route.query
      if (
        typeof distributionStatus === "string" &&
        dropdownData.distributionStatusList.find((item) => item.value === parseInt(distributionStatus))
      ) {
        queryForm.distributionStatus = parseInt(distributionStatus)
      } else {
        // queryForm.distributionStatus = dropdownData.distributionStatusList[0].value
      }
    }

    if (props.configs.useFundMethod) {
      for (const id in FUND_METHOD_TYPE.I18nKeys) {
        dropdownData.fund_methodList.push({
          label: (FUND_METHOD_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.fund_method = dropdownData.fund_methodList[0].value
      const { fund_method } = route.query

      if (
        typeof fund_method === "string" &&
        dropdownData.fund_methodList.find((item) => item.value === (fund_method as any))
      ) {
        queryForm.fund_method = fund_method as any
      }
    }

    if (props.configs.useService) {
      for (const id in SERVICE_TYPE.I18nKeys) {
        dropdownData.serviceList.push({
          label: (SERVICE_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }
      queryForm.service = dropdownData.serviceList[0].value
      const { service } = route.query

      if (typeof service === "string" && dropdownData.serviceList.find((item) => item.value === (service as any))) {
        queryForm.service = service as any
      }
    }
    if (props.configs.useAgents) {
      await store.getAgentDropdownList()
      store.agentDropdownList.forEach((agent) => {
        dropdownData.agentDropdownList.push({
          label: agent,
          value: agent
        })
      })

      const { agent_account } = route.query
      if (
        typeof agent_account === "string" &&
        dropdownData.agentDropdownList.find((item) => item.value === agent_account)
      ) {
        queryForm.agent_account = agent_account
      }
    }
    if (props.configs.usePaymentType) {
      for (const id in FUND_METHOD_TYPE.I18nKeys) {
        dropdownData.paymentTypeList.push({
          label: (FUND_METHOD_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.payment_type = dropdownData.paymentTypeList[0].value
      const { payment_type } = route.query

      if (
        typeof payment_type === "string" &&
        dropdownData.paymentTypeList.find((item) => item.value === (payment_type as any))
      ) {
        queryForm.payment_type = payment_type as any
      }
    }

    if (props.configs.useSaveStatus) {
      for (const id in SAVE_STATUS_TYPE.I18nKeys) {
        dropdownData.saveStatusList.push({
          label: (SAVE_STATUS_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.save_status = dropdownData.saveStatusList[0].value
      const { save_status } = route.query

      if (
        typeof save_status === "string" &&
        dropdownData.saveStatusList.find((item) => item.value === (save_status as any))
      ) {
        queryForm.save_status = save_status as any
      }
    }

    if (props.configs.useFirstDeposit) {
      for (const id in FIRST_DEPOSIT_TYPE.I18nKeys) {
        dropdownData.firstDepositList.push({
          label: (FIRST_DEPOSIT_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.first_deposit = dropdownData.firstDepositList[0].value
      const { first_deposit } = route.query

      if (
        typeof first_deposit === "string" &&
        dropdownData.firstDepositList.find((item) => item.value === (first_deposit as any))
      ) {
        queryForm.first_deposit = first_deposit as any
      }
    }

    if (props.configs.useTierWhenDepositing) {
      for (const id in TIER_WHEN_DEPOSITING_TYPE.I18nKeys) {
        dropdownData.tierWhenDepositingList.push({
          label: (TIER_WHEN_DEPOSITING_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.tier_when_depositing = dropdownData.tierWhenDepositingList[0].value
      const { tier_when_depositing } = route.query

      if (
        typeof tier_when_depositing === "string" &&
        dropdownData.tierWhenDepositingList.find((item) => item.value === (tier_when_depositing as any))
      ) {
        queryForm.tier_when_depositing = tier_when_depositing as any
      }
    }

    if (props.configs.usePayer) {
      for (const id in PAYER.I18nKeys) {
        dropdownData.payerList.push({
          label: (PAYER.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.payer = dropdownData.payerList[0].value
      const { payer } = route.query

      if (typeof payer === "string" && dropdownData.payerList.find((item) => item.value === (payer as any))) {
        queryForm.payer = payer as any
      }
    }

    if (props.configs.useOperator) {
      for (const id in OPERATOR.I18nKeys) {
        dropdownData.operatorList.push({
          label: (OPERATOR.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.operator = dropdownData.operatorList[0].value
      const { operator } = route.query

      if (typeof operator === "string" && dropdownData.operatorList.find((item) => item.value === (operator as any))) {
        queryForm.operator = operator as any
      }
    }

    if (props.configs.useTierWhenWithdrawal) {
      for (const id in TIER_WHEN_DEPOSITING_TYPE.I18nKeys) {
        dropdownData.tierWhenWithdrawalList.push({
          label: (TIER_WHEN_DEPOSITING_TYPE.I18nKeys as any)[id] || "common.unknow",
          value: id as any
        })
      }

      queryForm.tier_when_withdrawal = dropdownData.tierWhenWithdrawalList[0].value
      const { tier_when_withdrawal } = route.query

      if (
        typeof tier_when_withdrawal === "string" &&
        dropdownData.tierWhenWithdrawalList.find((item) => item.value === (tier_when_withdrawal as any))
      ) {
        queryForm.tier_when_withdrawal = tier_when_withdrawal as any
      }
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
