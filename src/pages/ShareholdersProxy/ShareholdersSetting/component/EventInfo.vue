<template>
  <div>
    <!-- 前端資訊tabs -->
    <q-card-section>
      <div class="row q-col-gutter-md">
        <!-- 結算開關-->
        <div class="col-3">
          <div class="q-pb-xs">{{ $t("edit_form.settlement_switch") }}</div>
          <q-btn-toggle
            v-model="form.settlement_enabled"
            toggle-color="primary"
            text-color="primary"
            size="16px"
            :false-value="false"
            :true-value="true"
            :options="[
              { label: $t('common.enable'), value: true },
              { label: $t('common.disable'), value: false }
            ]"
          />
        </div>
        <!-- 代理詳情路口-->
        <div class="col-3">
          <div class="q-pb-xs">{{ $t("edit_form.agent_details_entry") }}</div>
          <q-btn-toggle
            v-model="form.show_agent_details"
            toggle-color="primary"
            text-color="primary"
            size="16px"
            :false-value="false"
            :true-value="true"
            :options="[
              { label: $t('edit_form.show'), value: true },
              { label: $t('edit_form.do_not_show'), value: false }
            ]"
          />
        </div>
      </div>
    </q-card-section>
    <!-- 活動資訊 -->
    <q-card-section class="q-pt-s">
      <div class="row q-col-gutter-md q-mt-md">
        <!-- 結算週期 -->
        <div class="col-4">
          <div class="q-pb-xs">{{ $t("table_header.settle_cycle") }}</div>
          <div class="q-pt-sm">
            <div class="row items-center col-12">
              <q-radio v-model="form.settlement_cycle" :val="1" :label="$t('settlement_cycle.daily')" />
              <div class="q-ml-md">
                <q-icon name="schedule" class="q-mr-xs" />
                00:00
                <span class="q-mx-sm">-</span>
                <q-icon name="schedule" class="q-mr-xs" />
                23:59
              </div>
            </div>
            <div class="row items-center col-12">
              <q-radio v-model="form.settlement_cycle" :val="2" :label="$t('settlement_cycle.weekly')" />
              <div class="q-ml-md row items-center">
                <span class="">{{ $t("common.every_week") }}</span>
                <q-select
                  v-model="form.settlement_day"
                  :options="weekDropdownList"
                  class="edit-input q-ml-md"
                  borderless
                  dense
                  emit-value
                  map-options
                  standout="bg-white text-black"
                  rounded
                />
              </div>
            </div>
            <div class="row items-center col-12">
              <q-radio v-model="form.settlement_cycle" :val="3" :label="$t('settlement_cycle.monthly')" />
            </div>
          </div>
        </div>
        <!-- 派發方式 -->
        <div class="col-3">
          <div>{{ $t("query_params.distribution_type") }}</div>
          <div class="q-pt-sm">
            <q-option-group v-model="form.payout_method" :options="autoPayoutOptions" color="primary" inline />
          </div>
        </div>
        <!-- 流水倍數 -->
        <div class="col-3">
          <div>{{ $t("table_header.turnover") }}</div>
          <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
            <q-btn size="md" square flat @click="subStep">-</q-btn>
            <q-number
              v-model="form.turnover_rate"
              :options="generalOptions"
              dense
              borderless
              square
              class="audit-multiple"
            />
            <q-btn size="md" square flat @click="addStep">+</q-btn>
          </div>
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pb-xs">
      <div class="row q-col-gutter-md">
        <div class="col-11">
          <div class="tab-container" style="width: 50%">
            <q-tabs v-model="language.current" class="justify-start">
              <q-tab v-for="(lang, key) in language.list" :key="key" :name="lang.label" :label="lang.label" />
            </q-tabs>
          </div>
          <q-tab-panels v-model="language.current" animated class="q-mt-md">
            <q-tab-panel v-for="item in form.i18n" :name="item.language" class="q-px-none">
              <div class="row q-col-gutter-xl">
                <div class="col-12">
                  <div>{{ $t("edit_form.detailed_description_page") }}</div>
                  <div>
                    <Editor :model-value="item.description_page" @update:model-value="handelEditor($event, item)" />
                  </div>
                </div>
              </div>
            </q-tab-panel>
          </q-tab-panels>
        </div>
      </div>
    </q-card-section>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, useSlots, watch, onMounted, watchEffect } from "vue"
  import { useShareholderProxyStore } from "@/stores/shareholderProxyStore"
  import { storeToRefs } from "pinia"
  import { useLanguageStore } from "src/stores/languageStore"
  import { useI18n } from "vue-i18n"
  import { format } from "date-fns"
  import { useQuasar } from "quasar"
  import { useImage } from "@/hook/useImage"
  import { useDecimal } from "@/hook/useDecimal"
  import { useCommon } from "@/hook/useCommon"
  import { useWalletBouns } from "@/hook/useWalletBouns"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { getPromotionList, getPromotionDetail } from "@/api/promotion"
  import { getCurrencyList } from "@/api/common"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import {
    EVENT_TYPE,
    PROMO_TIME,
    LANGUAGE_TYPE,
    CATEGORY_TYPE,
    CURRENCY_TYPE,
    PROMOTION_REWARD_TYPE,
    BONUS_WALLET_TYPE
  } from "@/utils/constants"
  import Editor from "@/components/editor/Editor.vue"
  import { useSiteStore } from "@/stores/siteStore"
  import { useEnv } from "src/hook/useEnv"

  const slots = useSlots()
  const { t } = useI18n()
  const $q = useQuasar()
  const { preciseAdd, preciseSubtract } = useDecimal()
  const { genWeeks, numberEnumToArray } = useCommon()
  const siteStore = useSiteStore()
  const languageStore = useLanguageStore()
  const shareholderProxyStore = useShareholderProxyStore()
  const { walletSwitch } = useWalletBouns()
  const { proxyItem: form } = storeToRefs(shareholderProxyStore)
  const { envData } = useEnv()
  const { VITE_APP_BASE_API } = envData()
  // 沿用設定

  const weekDropdownList = computed(() => {
    const weeks = genWeeks()
    return weeks.map((e) => {
      const label = t(e.label)
      return {
        label,
        value: e.value
      }
    })
  })

  // 多語系（套用）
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

  const language = reactive({
    list: languageList,
    current: languageList?.value[0] ? languageList?.value[0].label : 0,
    apply: languageList?.value[0] ? languageList?.value[0].value : 0
  })

  // 上傳圖片
  const { promotionEventBanner } = useImage()
  const updateImgUrl = (value: string, item: Request.PromotionInfo) => {
    item.image = value
  }
  const deleteImage = (item: Request.PromotionInfo) => {
    item.image = ""
  }
  // 編輯器
  const handelEditor = (value: string, item: Request.ShareholderInfo) => {
    item.description_page = value
  }

  // 自動派發
  const autoPayoutOptions = computed(() => [
    {
      label: t("reward_type.auto"),
      value: 1
    },
    {
      label: t("reward_type.manual"),
      value: 2
    }
  ])

  // 稽核倍數
  const auditMultipleStep = 0.5
  const generalOptions = {
    min: 0,
    precision: "2",
    nullValue: 0
  }
  function addStep() {
    form.value.turnover_rate = preciseAdd(form.value.turnover_rate, auditMultipleStep)
  }
  function subStep() {
    if (form.value.turnover_rate) {
      form.value.turnover_rate = preciseSubtract(form.value.turnover_rate, auditMultipleStep)
    }
  }
  // 派發金額
  const reward = reactive<{
    currency: string
    amount: string
  }>({ currency: "", amount: "0" })
  const currencyDropdown = reactive<{
    list: {
      label: string
      value: string
    }[]
  }>({
    list: []
  })

  async function getCurrencyDropdown() {
    const { data } = await getCurrencyList()
    if (!data || !Object.keys(data).length) {
      currencyDropdown.list.length = 0
      return
    }
    Object.keys(data).forEach((key) => {
      currencyDropdown.list.push({
        label: t(CURRENCY_TYPE.I18nKeys[data[key] as keyof typeof CURRENCY_TYPE.I18nKeys] ?? key),
        value: key
      })
    })
  }
  // 間聽清零
  watch(
    () => reward.amount,
    (newValue) => {
      if (newValue) {
        reward.amount = newValue.replace(/^0+/, "") || "0"
      }
    }
  )

  watch(languageList, (newValue) => {
    language.current = newValue[0].label
    language.apply = newValue[0].value
  })

  onMounted(async () => {
    await getCurrencyDropdown()
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/setting.scss";
</style>
