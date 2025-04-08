<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <div class="msk" v-if="!permission.edit"></div>
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("menu.referral_commission_setup") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section>
          <EventInfo>
            <template #title>
              <div class="text-h5 text-bold text-dark">{{ $t("edit_form.promotion_edit_title") }}</div>
            </template>
          </EventInfo>
        </q-card-section>

        <q-card-section>
          <!--<MemberLevelTags :parent-value="formData.level_ids" @update:parentValue="handelMemberLevelTags" />-->
          <BlockTags
            :parent-value="form.label_ids"
            :showTitle="true"
            @update:labelValue="handelMergeTags"
            v-if="!spinShow"
          />
        </q-card-section>
        <q-separator class="q-my-md" />
        <DepositAmount />

        <q-card-actions class="q-py-md" align="center">
          <q-btn color="main-color" class="btnSubmit" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed, watch } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { useShareholderProxyStore } from "@/stores/shareholderProxyStore"
  import { storeToRefs } from "pinia"

  import { getReferralCommssionSetting, updateReferralCommssionSetting } from "@/api/commissionManagement"

  import { CURRENCY_TYPE, GAME_TYPE, LANGUAGE_TYPE, SETTLEMENT_CYCLE, SEND_TYPE } from "@/utils/constants"
  import BlockTags from "./component/BlockTags.vue"
  import EventInfo from "./component/EventInfo.vue"
  import DepositAmount from "./component/DepositAmount.vue"

  import { useCommon } from "@/hook/useCommon"
  import { useDecimal } from "@/hook/useDecimal"
  import { useSiteStore } from "@/stores/siteStore"
  import { getCurrencyList } from "@/api/common"
  import { useQueryStore } from "@/stores/queryStore"
  import type { GetReferralCommissionSettingList } from "@/api/request.type"
  import { usePermission } from "@/hook/usePermission"

  const { permission } = usePermission()
  const queryStore = useQueryStore()
  const { preciseAdd, preciseSubtract } = useDecimal()
  const shareholderProxyStore = useShareholderProxyStore()
  shareholderProxyStore.initProxyItem()
  const { proxyItem: form } = storeToRefs(shareholderProxyStore)

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const siteStore = useSiteStore()

  const $q = useQuasar()
  const isLoading = ref(false)
  const auditMultipleStep = 0.5
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
  }
  const generalOptions2 = {
    min: 0,
    minimumFractionDigits: "0"
  }

  const optionsLimit = {
    nullValue: ""
  }

  const { genWeeks, genMonths, genTimeFormat, numberEnumToArray } = useCommon()

  const languageList = computed(() => {
    const languageList = siteStore.langList
    return languageList.map((e) => {
      const label = e.label
      const value = e.value
      return {
        label,
        value
      }
    })
  })
  const language = ref({
    list: languageList,
    current: languageList?.value[0] ? languageList?.value[0].value : 0
  })

  // Watcher to log the selected filteredGameType and formatTableData
  /*watch(
    () => filteredGameType.current,
    (newVal, oldVal) => {
      console.log(`Selected filteredGameType: ${newVal}`)
      initTable()
      console.log("formatTableData:", formatTableData)
    }
  )*/
  // Set up init table columns
  type CurrencyRate = {
    rate: number
    currencyId: number
    product_code: number
  }
  type ResultItem = {
    currencyRate: CurrencyRate[]
  }
  type RebateRateConfig = {
    value: number
    game_type: number
    currencyRate: CurrencyRate[]
  }
  type DistributionThreshold = {
    currency_id: string
    currency_name: string
    threshold: number | string
  }

  type DispatchAmountLimit = {
    currency_id: string
    currency_name: string
    amount: number | string
  }
  const formatTableData = reactive({
    distributionThresholdList: [] as DistributionThreshold[],
    dispatchAmountLimitList: [] as DispatchAmountLimit[],
    rebateRateConfigList: [] as RebateRateConfig[]
  })

  interface newItemType {
    label?: string
    value?: number
  }
  const currencyDropdownList = reactive<newItemType[]>([])

  interface FormatResultItem {
    game_type: string
    product_id: number
    currency_id: number
    rate: string
  }

  const getCurrency = async () => {
    const { data } = await getCurrencyList()

    if (!data || !Object.keys(data).length) {
      currencyDropdownList.length = 0
      return
    }
    for (const [currency, value] of Object.entries(data)) {
      const newItem = {
        label: currency,
        value: value
      } as newItemType
      currencyDropdownList.push(newItem)
    }
  }

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getReferralCommssionSetting)

  onMounted(() => {
    Promise.all([search(), getCurrencyList()])
      .then(([listResponse, currency]) => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        } else {
          isLoading.value = true
          // 語系設定
          //const result = siteStore.langList
          // form.titles = result
          // form.period_type = tableData.value.period_type
        }
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        //goBack()
      })
  })

  const handelMergeTags = (value: never[]) => {
    form.label_ids = value
  }

  function onCancel() {
    router.push({ name: "CommissionSettingList" })
  }

  const onSubmit = async () => {
    //formData.days_of_week = cycleSettings.week === 7 ? 0 : cycleSettings.week

    try {
      const response = await updateReferralCommssionSetting(formData)

      if (response?.code === 0) {
        $q.notify({
          type: "positive",
          message: t("message.edit_success"),
          position: "top",
          timeout: 300
        })
        setTimeout(() => {
          location.reload()
          isLoading.value = false
        }, 500)
      } else {
        $q.notify({
          type: "negative",
          message: response.msg,
          position: "top",
          timeout: 300
        })
      }
    } catch (error) {
      // Log the error response
      console.log("Error Response:", error)
    }
  }
</script>

<style scoped>
  .radio-group {
    display: flex;
    flex-direction: column;
    width: 40%;
  }

  .radio-group > div {
    display: flex;
    margin-bottom: 0.8em;
  }

  .d-flex {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  }

  .direction {
    flex-direction: row !important;
    align-items: center !important;
  }

  .d-center {
    display: flex;
    justify-content: flex-start;
  }

  .container {
    flex-direction: column;
  }

  .other-group > * {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    margin: 1.8em 0;
  }

  .title {
    font-size: 14px;
  }

  .download {
    cursor: pointer;
    text-decoration: underline;
    color: #5298ff;
  }

  .bg-main-color {
    background: #6e39cb !important;
    color: white !important;
  }
  .tableWrapper {
    .q-tab--active {
      background: #6e39cb !important;
      color: white !important;
    }
  }
  .table-style {
    border: 1px solid grey;
    border-radius: 10px;
    padding: 25px;
    margin-bottom: 30px;
    p {
      font-weight: bolder;
      font-size: 16px;
      margin-top: 10px;
      margin-bottom: 10px;
    }
  }
  .b-radius-30 {
    border-radius: 30px;
  }
  ::v-deep(.q-field__control) {
    min-width: 80px;
  }
  .audit-multiple ::v-deep(.q-field__native) input {
    text-align: center;
  }
  ::v-deep(.q-tab__indicator) {
    display: none;
  }

  ::v-deep(.languageTab) {
    justify-content: left !important;
  }
  .msk {
    position: absolute;
    width: 100%;
    height: 100%;
    z-index: 99;
    cursor: not-allowed;
  }
  .audit-multiple-container {
    width: 165px;
    border: 0.0625rem solid #999;
    .q-btn {
      background-color: #f3f4ff;
      font-size: 0.625rem;
    }

    .audit-multiple {
      border-left: 0.0625rem solid #999;
      border-right: 0.0625rem solid #999;
      ::v-deep(input.q-field__input) {
        text-align: center;
      }
    }
  }
  .my-custom-input input[type="number"] {
    -moz-appearance: textfield;
  }
  .my-custom-input input[type="number"]::-webkit-outer-spin-button,
  .my-custom-input input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
</style>
