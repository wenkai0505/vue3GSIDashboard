<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <!-- 沿用設定 -->
        <q-card-section>
          <div class="row items-center q-col-gutter-md">
            <div>{{ $t("edit_form.inherit_settings") }}</div>
            <div class="col-3">
              <q-select
                v-model="form.inheritEventId"
                :options="promotionDropdownList"
                class="edit-input"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <div>
              <!-- 複製內容到當前form -->
              <q-btn color="primary" size="16px" @click="copyPromotion">{{ $t("btn.copy") }}</q-btn>
            </div>
          </div>
        </q-card-section>
        <!-- title -->
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("edit_form.promotion_edit_title") }}</div>
        </q-card-section>
        <q-separator class="q-my-md" />
        <!-- 前端資訊tabs -->
        <q-card-section class="q-pb-xs">
          <div class="row tab-container">
            <div class="col-6">
              <q-tabs v-model="form.tab">
                <q-tab v-for="item in languageTabs" :key="item" :name="item" :label="$t(`common.${item}`)"></q-tab>
              </q-tabs>
            </div>

            <div class="q-pl-lg col-6 row items-center q-col-gutter-md">
              <span>{{ $t("edit_form.apply_to_other_languages") }}</span>
              <div class="col-4">
                <q-select
                  v-model="form.applyLanguage"
                  :options="languageDropdownList"
                  class="edit-input"
                  borderless
                  dense
                  emit-value
                  map-options
                  standout="bg-white text-black"
                />
              </div>
              <div>
                <q-btn color="primary" size="16px" outline @click="applyToOtherLanguage">{{ $t("btn.apply") }}</q-btn>
              </div>
            </div>
          </div>
          <q-tab-panels v-model="form.tab" animated class="q-mt-md">
            <q-tab-panel v-for="item in languageTabs" :name="item">
              <div class="row q-col-gutter-xl">
                <div class="col-6">
                  <div>{{ $t("query_params.event_name") }}</div>
                  <q-input v-model="form.event_info[item].event_name" square borderless class="edit-input" />
                  <div class="row no-wrap">
                    <div class="q-pt-xs preview-image col-9">
                      <img :src="form.event_info[item].img_url" alt="" />
                    </div>
                    <div class="col-3">
                      <div class="column justify-end q-pl-md fit">
                        <q-btn color="primary" @click="selectFile">{{ $t("btn.preview") }}</q-btn>
                        <q-btn class="q-mt-xs" color="red-5" @click="deleteFile">{{ $t("common.delete") }}</q-btn>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div>{{ $t("edit_form.detailed_description_page") }}</div>
                  <div>
                    <Editor :modelValue="form.event_info[item].description" @update:modelValue="handelEditor" />
                  </div>
                </div>
              </div>
            </q-tab-panel>
          </q-tab-panels>
          <q-file ref="imgFileRef" v-model="imgFile" style="display: none" @update:model-value="handleImgUpload()" />
        </q-card-section>
        <q-separator class="q-my-md" />
        <!-- 活動資訊 -->
        <q-card-section class="q-pt-s">
          <div class="row q-col-gutter-md">
            <!-- 活動類型 -->
            <div class="col-4">
              <div class="q-pb-xs">{{ $t("query_params.event_type") }}</div>
              <q-select
                v-model="form.event_type"
                :options="eventTypeDropdownList"
                class="edit-input"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                square
              />
            </div>
            <!-- 會員端分類 -->
            <div class="col-4">
              <div class="q-pb-xs">{{ $t("edit_form.front_end_type") }}</div>
              <q-select
                v-model="form.rewardType"
                :options="frontEndRewardDropdownList"
                class="edit-input"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <!-- 前端顯示 -->
            <div class="col-2" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
              <div class="q-pb-xs">{{ $t("edit_form.front_end_display") }}</div>
              <q-btn-toggle
                v-model="form.frentEndDisplay"
                toggle-color="primary"
                text-color="primary"
                :options="[
                  { label: $t('edit_form.show'), value: true },
                  { label: $t('edit_form.do_not_show'), value: false }
                ]"
              />
            </div>
          </div>
          <div class="row q-col-gutter-md q-mt-md">
            <!-- 活動日期 -->
            <div class="col-4">
              <div class="q-pb-xs">{{ $t("edit_form.event_date") }}</div>
              <DateTimePicker
                class="edit-input"
                label=""
                :date-time-model="dateTimeSelector"
                :on-update-date-time="onUpdateDateTime"
                :withOutlined="false"
                :withBorderless="true"
              />
            </div>
            <!-- 優惠次數 -->
            <div class="col-4" v-if="form.event_type === EVENT_TYPE.Enums.DepositBonus">
              <div class="q-pb-xs">{{ $t("promo_time.promo_time_title") }}</div>
              <q-select
                v-model="form.promoTime"
                :options="PromoTimeDropdownList"
                class="edit-input"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <!-- 前端顯示 -->
            <div class="col-2" v-if="form.event_type === EVENT_TYPE.Enums.CustomizeBonus">
              <div class="q-pb-xs">{{ $t("edit_form.front_end_display") }}</div>
              <q-btn-toggle
                v-model="form.frentEndDisplay"
                toggle-color="primary"
                text-color="primary"
                :options="[
                  { label: $t('edit_form.show'), value: true },
                  { label: $t('edit_form.do_not_show'), value: false }
                ]"
              />
            </div>
            <!-- 派發方式 -->
            <div class="col-2" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
              <div>{{ $t("query_params.distribution_type") }}</div>
              <div>
                <q-radio v-model="form.distribution_type" :val="1" :label="$t('reward_type.auto')" />
                <q-radio v-model="form.distribution_type" :val="2" :label="$t('reward_type.manual')" />
              </div>
            </div>

            <!-- 稽核倍數 -->
            <div class="col-2" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
              <div>{{ $t("edit_form.audit_multiple") }}</div>
              <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
                <q-btn size="md" square flat @click="form.auditMultiple -= auditMultipleStep">-</q-btn>
                <q-number
                  v-model="form.auditMultiple"
                  :options="generalOptions"
                  dense
                  borderless
                  square
                  class="audit-multiple"
                />
                <q-btn size="md" square flat @click="form.auditMultiple += auditMultipleStep">+</q-btn>
              </div>
            </div>
          </div>
        </q-card-section>
        <q-separator class="q-my-md" />
        <!-- 勾選標籤 -->
        <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
          <!-- 阻擋派發標籤 -->
          <div class="text-subtitle2 text-bold">{{ $t("edit_form.block_dispatch_tag_title") }}</div>
          <SelectAllOptionGroup
            :parentValue="form.blockDepositTags"
            :group-options="depositTags"
            @update:parentValue="handelBlockDepositTags"
            :selectAllLabel="$t('member_tag_type.deposit')"
          />
          <SelectAllOptionGroup
            :parentValue="form.blockWithdrawalTags"
            :group-options="withdrawalTags"
            @update:parentValue="handelBlockWithDrawalTags"
            :selectAllLabel="$t('member_tag_type.withdraw')"
          />
          <SelectAllOptionGroup
            :parentValue="form.blockPromotionTags"
            :group-options="promotionTags"
            @update:parentValue="handelBlockPromotionTags"
            :selectAllLabel="$t('member_tag_type.promotion')"
          />
          <!-- 綁定會員層級 -->
          <div class="text-subtitle2 text-bold q-mt-md">{{ $t("edit_form.bind_membership_level") }}</div>
          <SelectAllOptionGroup
            :parentValue="form.memberLevelTags"
            :group-options="memberLevelTags"
            @update:parentValue="handelMemberLevelTags"
          />
          <!-- 可開幣別 -->
          <div class="text-subtitle2 text-bold q-mt-md">{{ $t("common.available_currencies") }}</div>
          <SelectAllOptionGroup
            :parentValue="form.currency"
            :group-options="currencyTags"
            @update:parentValue="handelCurrencyTags"
            :selectAllLabel="'All'"
          />
          <!-- 入款方式 -->
          <div class="text-subtitle2 text-bold q-mt-md">{{ $t("edit_form.deposit_method") }}</div>
          <SelectAllOptionGroup
            :parentValue="form.bankCardTags"
            :group-options="bankCardTags"
            @update:parentValue="handelBankCardTags"
            :selectAllLabel="$t('table_header.bank_card')"
          />
          <SelectAllOptionGroup
            :parentValue="form.electronicWallet"
            :group-options="electronicWalletTags"
            @update:parentValue="handelElectronicWalletTags"
            :selectAllLabel="$t('table_header.electronic_wallet')"
          />
          <SelectAllOptionGroup
            :parentValue="form.thirdPayment"
            :group-options="thirdPaymentTags"
            @update:parentValue="handelThirdPaymentTags"
            :selectAllLabel="$t('table_header.third_party_payment')"
          />
        </q-card-section>
        <!-- 單次存款門檻 -->
        <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
          <div class="text-subtitle2 text-bold">{{ $t("edit_form.single_deposit_threshold") }}</div>
          <q-markup-table square separator="none">
            <thead class="bg-success">
              <tr>
                <th v-for="item in currencyList">{{ item }}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td v-for="item in currencyList">
                  <q-number
                    v-model="form.singleDepositThreshold[item].money"
                    :options="generalOptions"
                    dense
                    borderless
                    square
                  />
                </td>
              </tr>
            </tbody>
          </q-markup-table>
        </q-card-section>
        <!-- 優惠金額設定 -->
        <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
          <div class="text-subtitle2 text-bold">{{ $t("edit_form.siscount_amount_setting") }}</div>
          <!-- 固定金額 -->
          <q-radio v-model="form.promotionAmountType" val="money" :label="$t('edit_form.fixed_amount')" />
          <q-markup-table square separator="none">
            <thead class="bg-success">
              <tr>
                <th v-for="item in currencyList">{{ item }}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td v-for="item in currencyList">
                  <q-number
                    v-model="form.promotionAmount[item].money"
                    :options="generalOptions"
                    dense
                    borderless
                    square
                  />
                </td>
              </tr>
            </tbody>
          </q-markup-table>
          <!-- 依倍率計算 -->
          <q-radio
            v-model="form.promotionAmountType"
            val="multiple"
            :label="$t('edit_form.calculated_based_on_magnification')"
          />
          <q-markup-table square separator="none">
            <thead class="bg-success">
              <tr>
                <th width="80px"></th>
                <th v-for="item in currencyList">{{ item }}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{{ $t("edit_form.magnification") }}</td>
                <td v-for="item in currencyList">
                  <q-number
                    v-model="form.promotionAmount[item].multiple"
                    :options="optionsParcent"
                    dense
                    borderless
                    square
                  />
                </td>
              </tr>
              <tr>
                <td>{{ $t("edit_form.upper_limit") }}</td>
                <td v-for="item in currencyList">
                  <q-number
                    v-model="form.promotionAmount[item].max"
                    :options="generalOptions"
                    dense
                    borderless
                    square
                    :placeholder="$t('edit_form.max_input_placeholder')"
                  />
                </td>
              </tr>
            </tbody>
          </q-markup-table>
        </q-card-section>

        <q-card-actions class="q-mt-xl q-py-md" align="center">
          <q-btn outline color="main-color" class="btnCancel q-mr-md col-3" size="20px" @click="onCancel">
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="btnSubmit col-3" size="20px" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, Ref, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar, QFile } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { getPromotionList, getPromotionDetail } from "@/api/promotion"
  import { EVENT_TYPE, FRONT_END_REWARD_TYPE, PROMO_TIME } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import type { generalPromotionListItem, I18nTab, CurrencyAmount } from "@/api/response.type"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import Editor from "@/components/editor/Editor.vue"
  import { useLanguageStore } from "src/stores/languageStore"
  const languageStore = useLanguageStore()

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const promotionDropdownList = computed(() => {
    return promotionList.value.map((e: generalPromotionListItem) => {
      const languageKey = languageStore.currentLanguageOption.i18nKey as i18nKeys
      const value = e.id
      const label = e.event_info[languageKey].event_name
      return {
        value,
        label
      }
    })
  })
  const eventTypeDropdownList = computed(() =>
    genEnumToDropdown(EVENT_TYPE.Enums, EVENT_TYPE.I18nKeys).map((e) => {
      e.label = t(e.label)
      return e
    })
  )
  const frontEndRewardDropdownList = computed(() =>
    genEnumToDropdown(FRONT_END_REWARD_TYPE.Enums, FRONT_END_REWARD_TYPE.I18nKeys).map((e) => {
      e.label = t(e.label)
      return e
    })
  )
  const PromoTimeDropdownList = computed(() =>
    genEnumToDropdown(PROMO_TIME.Enums, PROMO_TIME.I18nKeys).map((e) => {
      e.label = t(e.label)
      return e
    })
  )
  type i18nKeys = keyof I18nTab<undefined>
  const languageTabs: i18nKeys[] = ["english", "thai", "india", "vietnam", "simple", "traditional"]
  const languageDropdownList = computed(() =>
    languageTabs.map((e) => {
      const label = t(`common.${e}`)
      const value = e
      return {
        label,
        value
      }
    })
  )

  const imgFileRef = ref() as Ref<QFile>
  const imgFile = ref<File>()
  const selectFile = () => {
    imgFileRef.value.pickFiles()
  }
  const deleteFile = () => {
    imgFile.value = undefined
    form.event_info[form.tab].img_url = ""
  }
  const handleImgUpload = () => {
    if (imgFile.value) {
      form.event_info[form.tab].img_url = URL.createObjectURL(imgFile.value)
    }
  }

  const dateTimeSelector = reactive<{ from?: string; to?: string }>({
    from: undefined,
    to: undefined
  })

  const handelEditor = (value: string) => {
    form.event_info[form.tab].description = value
  }

  const depositTags = computed(() => [
    { label: t("block_dispatch_tag.deposit_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.deposit_prohibited_apay"), value: 1 },
    { label: t("block_dispatch_tag.deposit_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.deposit_prohibited_help2"), value: 3 }
  ])
  const withdrawalTags = computed(() => [
    { label: t("block_dispatch_tag.withdrawal_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_bank_card"), value: 1 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_help2"), value: 3 }
  ])
  const promotionTags = computed(() => [
    { label: t("block_dispatch_tag.distribution_prohibited_rebate"), value: 0 },
    { label: t("block_dispatch_tag.distribution_prohibited_referral"), value: 1 },
    { label: t("block_dispatch_tag.distribution_prohibited_promotions"), value: 2 },
    { label: t("block_dispatch_tag.distribution_prohibited_vip_upgrade"), value: 3 },
    { label: t("block_dispatch_tag.distribution_prohibited_relief_funds"), value: 4 }
  ])
  const memberLevelTags = computed(() => [
    { label: t("membership_level.general_member"), value: 0 },
    { label: t("membership_level.bronze_vip"), value: 1 },
    { label: t("membership_level.silver_vip"), value: 2 },
    { label: t("membership_level.gold_vip"), value: 3 },
    { label: t("membership_level.platinum_vip"), value: 4 },
    { label: t("membership_level.diamond_vip"), value: 5 }
  ])

  type currencyKeys = keyof CurrencyAmount<undefined>
  const currencyList: currencyKeys[] = ["PHP", "KVND", "SGD", "MYR", "CNY", "THB", "USD", "KRW", "HKD", "IDR"]
  const currencyTags = computed(() =>
    currencyList.map((e) => {
      const label = e
      const value = e
      return { label, value }
    })
  )
  const bankCardTags = computed(() => [
    { label: t("bank_card.farmers"), value: 0 },
    { label: t("bank_card.hsbc"), value: 1 },
    { label: t("bank_card.mega"), value: 2 },
    { label: t("bank_card.tcb"), value: 3 },
    { label: t("bank_card.rakuten"), value: 4 },
    { label: t("bank_card.international"), value: 5 }
  ])
  const electronicWalletTags = computed(() => [
    { label: t("electronic_wallet.gc"), value: 0 },
    { label: t("electronic_wallet.btc"), value: 1 },
    { label: t("electronic_wallet.go"), value: 2 },
    { label: t("electronic_wallet.alipay"), value: 3 },
    { label: t("electronic_wallet.line"), value: 4 },
    { label: t("electronic_wallet.tg"), value: 5 },
    { label: t("electronic_wallet.ul"), value: 6 }
  ])
  const thirdPaymentTags = computed(() => [
    { label: "GC PAY", value: 0 },
    { label: "BTC PAY", value: 1 },
    { label: "GO PAY", value: 2 },
    { label: "A+ PAY", value: 3 },
    { label: "LINE PAY", value: 4 },
    { label: "TG PAY", value: 5 },
    { label: "U PAY", value: 6 }
  ])

  const optionsParcent = {
    suffix: "%",
    min: 0,
    max: 100,
    minimumFractionDigits: "2"
  }

  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
  }

  const auditMultipleStep = 0.01

  const form = reactive<
    generalPromotionListItem & {
      inheritEventId: number
      tab: i18nKeys
      applyLanguage: i18nKeys
      distributionAmount?: string
      auditMultiple: number
      promotionAmountType: string
    }
  >({
    id: 0,
    event_info: {
      english: {
        event_name: "",
        img_url: "",
        description: ""
      },
      thai: {
        event_name: "",
        img_url: "",
        description: ""
      },
      india: {
        event_name: "",
        img_url: "",
        description: ""
      },
      vietnam: {
        event_name: "",
        img_url: "",
        description: ""
      },
      simple: {
        event_name: "",
        img_url: "",
        description: ""
      },
      traditional: {
        event_name: "",
        img_url: "",
        description: ""
      }
    },
    event_type: 1,
    distribution_type: 1,
    event_start: "",
    event_end: "",
    currency: [],
    active: true,
    rewardType: 1,
    promoTime: 1,
    frentEndDisplay: true,
    inheritEventId: 1,
    tab: "english",
    applyLanguage: "english",
    distributionAmount: "",
    auditMultiple: 1,
    blockDepositTags: [],
    blockWithdrawalTags: [],
    blockPromotionTags: [],
    memberLevelTags: [],
    bankCardTags: [],
    electronicWallet: [],
    thirdPayment: [],
    singleDepositThreshold: {
      PHP: { money: 1 },
      KVND: { money: 1 },
      SGD: { money: 1 },
      MYR: { money: 1 },
      CNY: { money: 1 },
      THB: { money: 1 },
      USD: { money: 1 },
      KRW: { money: 1 },
      HKD: { money: 1 },
      IDR: { money: 1 }
    },
    promotionAmount: {
      PHP: { money: 1, multiple: 10, max: "" },
      KVND: { money: 1, multiple: 10, max: "" },
      SGD: { money: 1, multiple: 10, max: "" },
      MYR: { money: 1, multiple: 10, max: "" },
      CNY: { money: 1, multiple: 10, max: "" },
      THB: { money: 1, multiple: 10, max: "" },
      USD: { money: 1, multiple: 10, max: "" },
      KRW: { money: 1, multiple: 10, max: "" },
      HKD: { money: 1, multiple: 10, max: "" },
      IDR: { money: 1, multiple: 10, max: "" }
    },
    promotionAmountType: "money"
  })

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getPromotionDetail)
  const { search: searchPromotionList, tableData: promotionList } = useSearch(getPromotionList)
  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        formatForm(tableData.value)
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
    // 取沿用設定下拉選單
    searchPromotionList()
  })
  const formatForm = (data: generalPromotionListItem) => {
    form.event_info = data.event_info
    form.event_type = data.event_type
    form.distribution_type = data.distribution_type
    form.event_start = data.event_start
    form.event_end = data.event_end
    form.currency = data.currency
    form.active = data.active
    form.blockDepositTags = data.blockDepositTags
    form.blockWithdrawalTags = data.blockWithdrawalTags
    form.blockPromotionTags = data.blockPromotionTags
    form.memberLevelTags = data.memberLevelTags
    form.bankCardTags = data.bankCardTags
    form.electronicWallet = data.electronicWallet
    form.thirdPayment = data.thirdPayment
    dateTimeSelector.from = tableData.value.event_start
    dateTimeSelector.to = tableData.value.event_end
  }
  function onCancel() {
    router.push({ name: "PromotionSettingList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  function onSubmit() {
    isLoading.value = true
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    setTimeout(() => {
      router.push({ name: "PromotionSettingList" })
      isLoading.value = false
    }, 500)
  }
  const onUpdateDateTime = (newValue: { from: string; to: string }) => {
    if (!newValue) {
      dateTimeSelector.from = undefined
      dateTimeSelector.to = undefined
      return
    }
    dateTimeSelector.from = newValue.from
    dateTimeSelector.to = newValue.to
  }

  const applyToOtherLanguage = () => {
    const fromLanguage = form.tab
    const toLanguage = form.applyLanguage
    if (fromLanguage !== toLanguage) {
      form.event_info[toLanguage] = form.event_info[fromLanguage]
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  const copyPromotion = () => {
    const eventId = form.inheritEventId
    const filterEvent = promotionList.value.filter((e: generalPromotionListItem) => e.id === eventId)
    if (filterEvent.length > 0) {
      const event = filterEvent[0]
      formatForm(event)
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  const handelBlockDepositTags = (value: number[]) => {
    form.blockDepositTags = value
  }
  const handelBlockWithDrawalTags = (value: number[]) => {
    form.blockWithdrawalTags = value
  }
  const handelBlockPromotionTags = (value: number[]) => {
    form.blockPromotionTags = value
  }
  const handelMemberLevelTags = (value: number[]) => {
    form.memberLevelTags = value
  }
  const handelCurrencyTags = (value: string[]) => {
    form.currency = value
  }
  const handelBankCardTags = (value: number[]) => {
    form.bankCardTags = value
  }
  const handelElectronicWalletTags = (value: number[]) => {
    form.electronicWallet = value
  }
  const handelThirdPaymentTags = (value: number[]) => {
    form.thirdPayment = value
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .tab-container {
    border-bottom: 1px solid #999;
    .q-tab--active {
      color: $mainColor;
    }
  }
  .edit-input {
    border: 1px solid #666;
    border-radius: 5px;
    padding: 1px 10px;
  }
  .preview-image {
    margin-top: 10px;
    height: 150px;
    overflow: auto;
    img {
      width: 100%;
      height: auto;
    }
  }
  .q-markup-table.q-table__container {
    thead {
      tr {
        th {
          border: none !important;
          text-align: end;
          padding: 0;
          padding-right: 5px;
        }
      }
    }

    tbody {
      tr {
        &:hover {
          background-color: #fff !important;
        }
        background-color: #fff !important;
        td {
          padding: 0 !important;
          border-right: none !important;
          border-bottom: 1px solid #666 !important;

          ::v-deep(.q-field__control) {
            &::before {
              border: 0 !important;
            }
            padding-right: 5px;
          }
          ::v-deep(input.q-field__input) {
            text-align: end;
          }
        }
      }
    }
  }
  ::v-deep(input) {
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
    &[type="number"] {
      -moz-appearance: textfield;
    }
  }
  .audit-multiple-container {
    border: 1px solid #999;
    .q-btn {
      height: 40px;
      background-color: #f3f4ff;
    }
    .audit-multiple {
      border-left: 1px solid #999;
      border-right: 1px solid #999;
      ::v-deep(input.q-field__input) {
        text-align: center;
      }
    }
  }
</style>
