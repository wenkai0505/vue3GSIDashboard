<template>
  <div>
    <!-- 標頭 -->
    <q-card-section v-if="!!slots['title']">
      <slot name="title"></slot>
    </q-card-section>
    <q-card-section>
      <q-separator />
    </q-card-section>

    <!-- 前端資訊tabs -->
    <q-card-section class="q-pb-xs">
      <div class="row tab-container">
        <div class="col-6">
          <q-tabs v-model="language.current" class="justify-start">
            <q-tab v-for="(lang, key) in language.list" :key="key" :name="lang.label" :label="lang.label" />
          </q-tabs>
        </div>

        <div class="q-pl-lg col-6 row items-center q-col-gutter-md">
          <span>{{ $t("edit_form.apply_to_other_languages") }}</span>
          <div class="col-4">
            <q-select
              v-model="language.apply"
              :options="language.list"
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
      <q-tab-panels v-model="language.current" animated class="q-mt-md">
        <q-tab-panel v-for="item in form.content_settings" :name="item.lang" class="q-px-none">
          <div class="row q-col-gutter-xl">
            <div class="col-6">
              <div>{{ $t("edit_form.member_title") }}</div>
              <q-input v-model="item.title" square borderless dense class="edit-input" />
              <div class="q-mt-lg q-mb-xs">{{ $t("edit_form.agent_rebate_promo") }}</div>
              <div class="row no-wrap">
                <div class="col-9 q-pt-xs">
                  <PreviewImage
                    :parentImage="item.image"
                    :defaultImage="promotionEventBanner()"
                    :aspectRatio="'236/132'"
                    @update:modelValue="updateImgUrl($event, item)"
                    imageToBase64
                    :maxFileSize="204800"
                  />
                </div>
                <div class="col-3">
                  <div class="column justify-end q-pl-md fit">
                    <q-btn class="q-mt-xs" color="red-5" @click="deleteImage(item)">{{ $t("common.delete") }}</q-btn>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div>{{ $t("edit_form.detailed_description_page") }}</div>
              <div>
                <Editor :model-value="item.detail" @update:model-value="handelEditor($event, item)" />
              </div>
            </div>
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </q-card-section>
    <q-card-section>
      <q-separator />
    </q-card-section>
    <!-- 活動資訊 -->
    <q-card-section class="q-pt-s">
      <div class="row q-col-gutter-md">
        <!-- 活動日期 -->
        <div class="col-4">
          <div class="q-pb-xs">{{ $t("edit_form.event_date") }}</div>

          <DateTimePicker
            class="edit-input"
            :date-time-model="dateTimeSelector"
            :on-update-date-time="onUpdateDateTime"
            :use-time-picker="true"
            :with-outlined="false"
            :with-borderless="true"
          />
        </div>

        <!-- 前端顯示 - 存款優惠 -->
        <div class="col-4">
          <div class="q-pb-xs">{{ $t("edit_form.front_end_display") }}</div>
          <q-btn-toggle
            v-model="form.basic_setting.show"
            toggle-color="primary"
            text-color="primary"
            size="16px"
            :options="[
              { label: $t('edit_form.show'), value: 0 },
              { label: $t('edit_form.do_not_show'), value: 1 }
            ]"
          />
        </div>
        <!-- 反傭統計-->
        <div class="col-4">
          <div class="q-pb-xs">{{ $t("edit_form.rebate_stats") }}</div>
          <q-btn-toggle
            v-model="form.basic_setting.rebate"
            toggle-color="primary"
            text-color="primary"
            size="16px"
            :options="[
              { label: $t('edit_form.include'), value: 0 },
              { label: $t('edit_form.exclude'), value: 1 }
            ]"
          />
        </div>
      </div>
      <div class="row q-col-gutter-md q-mt-md">
        <!-- 派發方式 -->
        <div class="col-4">
          <div>{{ $t("query_params.distribution_type") }}</div>
          <div class="q-pt-sm">
            <q-option-group
              v-model="form.basic_setting.auto_payout"
              :options="autoPayoutOptions"
              color="primary"
              inline
            />
          </div>
        </div>
        <!-- 結算週期 -->
        <div class="col-4">
          <div class="q-pb-xs">{{ $t("table_header.settle_cycle") }}</div>
          <div class="q-pt-sm">
            <div class="row items-center col-12">
              <q-radio v-model="form.basic_setting.settlement_type" :val="1" :label="$t('settlement_cycle.weekly')" />
              <div class="q-ml-md row items-center">
                <span class="">{{ $t("common.every_week") }}</span>
                <q-select
                  v-model="form.basic_setting.settlement_week"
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
              <q-radio v-model="form.basic_setting.settlement_type" :val="2" :label="$t('settlement_cycle.monthly')" />
            </div>
          </div>
        </div>
        <!-- 獎勵類型 -->
        <div class="col-4">
          <div>{{ $t("edit_form.reward_type") }}</div>
          <div class="q-pt-sm">
            <q-option-group
              v-model="form.basic_setting.reward_type"
              :options="rewardTypeOptions"
              color="primary"
              inline
            />
          </div>
        </div>

        <!-- 自動派發時間 -->
        <div class="col-4">
          <div class="q-pb-xs">{{ $t("edit_form.automatic_time") }}</div>
          <div>
            <div class="row items-center">
              <div class="q-ml-md row items-center" style="width: 100%">
                <span class="">{{ $t("common.every_week") }}</span>
                <q-select
                  v-model="form.basic_setting.dispatched_week"
                  :options="weekDropdownList"
                  class="edit-input q-ml-md"
                  borderless
                  dense
                  emit-value
                  map-options
                  standout="bg-white text-black"
                  rounded
                />
                <q-input
                  ref="inputElement"
                  borderless
                  dense
                  class="edit-input q-ml-md"
                  v-model="form.basic_setting.dispatched_time"
                  mask="fulltime"
                  :rules="['fulltime']"
                  style="height: 40px"
                  @click="openDateTimePicker"
                >
                  <template v-slot:append>
                    <q-icon name="access_time" class="cursor-pointer" style="height: 40px">
                      <q-popup-proxy ref="proxyPopup" cover transition-show="scale" transition-hide="scale">
                        <q-time v-model="form.basic_setting.dispatched_time" with-seconds format24h>
                          <div class="row items-center justify-end">
                            <q-btn v-close-popup label="Close" color="primary" flat />
                          </div>
                        </q-time>
                      </q-popup-proxy>
                    </q-icon>
                  </template>
                </q-input>
              </div>
            </div>
          </div>
        </div>
        <!-- 稽核倍數 -->
        <div class="col-2">
          <div>{{ $t("edit_form.audit_multiple") }}</div>
          <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
            <q-btn size="md" square flat @click="subStep">-</q-btn>
            <q-number
              v-model="form.basic_setting.audit_rate"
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
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, useSlots, watch, onMounted, watchEffect } from "vue"
  import { useCollaborationStore } from "@/stores/collaborationStore"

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
  import { LANGUAGE_TYPE, CURRENCY_TYPE, BONUS_WALLET_TYPE } from "@/utils/constants"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import Editor from "@/components/editor/Editor.vue"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import { useSiteStore } from "@/stores/siteStore"
  import { useEnv } from "src/hook/useEnv"
  import { QPopupProxy, QInput } from "quasar"

  const slots = useSlots()
  const { t } = useI18n()
  const $q = useQuasar()
  const { preciseAdd, preciseSubtract } = useDecimal()
  const { genWeeksStartSun, numberEnumToArray } = useCommon()
  const siteStore = useSiteStore()
  const languageStore = useLanguageStore()
  const collaborationStore = useCollaborationStore()
  const { walletSwitch } = useWalletBouns()
  const { collaborationItem: form } = storeToRefs(collaborationStore)
  const { envData } = useEnv()
  const { VITE_APP_BASE_API } = envData()
  // 沿用設定
  const inheritEventId = ref(0)
  const promotionList = ref<Response.GetPromotionList>([])
  const promotionDetail = ref<Response.PromotionDetail[]>([])

  const weekDropdownList = computed(() => {
    const weeks = genWeeksStartSun()
    return weeks.map((e) => {
      const label = t(e.label)
      return {
        label,
        value: e.value
      }
    })
  })

  /*const getInfoImage = (item: Response.PromotionDetail) => {
     fetch(relativeToAbsoluteResource(item.image).href, { mode: "no-cors" })
       .then((response) => response.blob())
       .then((blob) => {
         var reader = new FileReader()
         reader.onload = function () {
           var base64data = reader.result
           item.image = base64data as string
         }
         reader.readAsDataURL(blob)
       })
       .catch((error) => console.error("发生错误:", error))
   }*/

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

  const applyToOtherLanguage = () => {
    const fromLanguage = language.current
    const applyValue = Number(language.apply)
    const toLanguage = languageList.value[applyValue].label

    if (fromLanguage !== toLanguage) {
      const fromIndex = form.value.content_settings?.findIndex((e) => e.lang === fromLanguage) as number
      const toIndex = form.value.content_settings?.findIndex((e) => e.lang === toLanguage) as number

      if (form.value.content_settings) {
        form.value.content_settings[toIndex].title = form.value.content_settings[fromIndex].title
        form.value.content_settings[toIndex].detail = form.value.content_settings[fromIndex].detail
        form.value.content_settings[toIndex].image = form.value.content_settings[fromIndex].image
      }
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  /*const formatReward = (data: Request.AddCollaborationItem) => {
     if (form.value.reward.length > 0) {
       reward.currency = data.reward[0].currency
       reward.amount = `${data.reward[0].amount}`
     }

   }*/

  // 上傳圖片
  const { promotionEventBanner } = useImage()
  const updateImgUrl = (value: string, item: Request.CollaborationContent) => {
    item.image = value
  }
  const deleteImage = (item: Request.CollaborationContent) => {
    item.image = ""
  }
  // 編輯器
  const handelEditor = (value: string, item: Request.CollaborationContent) => {
    item.detail = value
  }

  // 活動日期
  const dateTimeSelector = reactive<{ from?: string; to?: string; fromHms?: string; toHms?: string }>({
    from: undefined,
    to: undefined,
    fromHms: undefined,
    toHms: undefined
  })
  const onUpdateDateTime = (newValue: { from: string; to: string; fromHms?: string; toHms?: string }) => {
    if (!newValue) {
      dateTimeSelector.from = undefined
      dateTimeSelector.to = undefined
      dateTimeSelector.fromHms = undefined
      dateTimeSelector.toHms = undefined
      return
    }
    dateTimeSelector.from = newValue.from
    dateTimeSelector.to = newValue.to
    dateTimeSelector.fromHms = newValue.fromHms
    dateTimeSelector.toHms = newValue.toHms
  }

  // 自動派發
  const autoPayoutOptions = computed(() => [
    {
      label: t("reward_type.auto"),
      value: 0
    },
    {
      label: t("reward_type.manual"),
      value: 1
    }
  ])

  // 獎勵類型
  const rewardTypeOptions = computed(() => [
    {
      label: t("common.cash"),
      value: 1
    },
    {
      label: t("common.wallet_bonus"),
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
    form.value.basic_setting.audit_rate = preciseAdd(form.value.basic_setting.audit_rate, auditMultipleStep)
  }
  function subStep() {
    if (form.value.basic_setting.audit_rate) {
      form.value.basic_setting.audit_rate = preciseSubtract(form.value.basic_setting.audit_rate, auditMultipleStep)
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
  /* watch(
     form,
     (newValue) => {
       formatDateTimeSelector(newValue)
     },
     { deep: true }
   )*/
  watch(dateTimeSelector, (newValue) => {
    form.value.basic_setting.started_at = newValue.from + " " + newValue.fromHms || ""
    form.value.basic_setting.ended_at = newValue.to + " " + newValue.toHms || ""
  })

  /*watch(
     reward,
     (newValue) => {
       if (form.value.type !== EVENT_TYPE.Enums.BetBonus && form.value.mode !== "edit") {
         const rewardItem: Request.PromotionRewardItem = {
           currency: newValue.currency,
           amount: parseFloat(newValue.amount),
           type: PROMOTION_REWARD_TYPE.Enums.FixedAmount,
           condition: 0,
           limit: ""
         }
         form.value.reward[0] = rewardItem
       }
     },
     { deep: true }
   )*/
  //註冊優惠
  /*watch(
     reward,
     (newValue) => {
       if (form.value.type === EVENT_TYPE.Enums.RegisterBonus && form.value.mode !== "edit") {
         const rewardItem: Request.PromotionRewardItem = {
           currency: newValue.currency,
           amount: parseFloat(newValue.amount),
           type: PROMOTION_REWARD_TYPE.Enums.FixedAmount,
           condition: 0,
           limit: ""
         }
         form.value.reward[0] = rewardItem
       }
     },
     { deep: true }
   )*/
  watch(languageList, (newValue) => {
    language.current = newValue[0].label
    language.apply = newValue[0].value
  })

  /*watchEffect(async () => {
     // 沿用設定
     const payload = {
       type: form.value.type
     }

     const { code, data } = await getPromotionList(payload)
     if (code === 0) {
       promotionList.value = [...data.list]
       if (data.list.length > 0) {
         inheritEventId.value = data.list[0].id
         console.log("watchEffect triggered:", {
           promotionList: promotionList.value,
           inheritEventId: inheritEventId.value
         })
       } else {
         inheritEventId.value = 0
       }
     }

     if (inheritEventId.value) {
       const { code, data } = await getPromotionDetail(inheritEventId.value)
       if (code === 0) {
         promotionDetail.value = [...data.details]
         console.log("Promotion details updated:", promotionDetail.value)

         if (data.details.length > 0) {
           inheritEventId.value = data.id
         } else {
           inheritEventId.value = 0
         }
       }
     }
   })*/

  onMounted(async () => {
    //formatDateTimeSelector(form.value)
    await getCurrencyDropdown()
    dateTimeSelector.from = format(new Date(form.value.basic_setting.started_at), "yyyy-MM-dd")
    dateTimeSelector.to = format(new Date(form.value.basic_setting.ended_at), "yyyy-MM-dd")
    dateTimeSelector.fromHms = format(form.value.basic_setting.started_at, "HH:mm:ss")
    dateTimeSelector.toHms = format(form.value.basic_setting.ended_at, "HH:mm:ss")
    // formatReward(form.value)
  })
  const inputElement = ref() as Ref<QInput>
  const proxyPopup = ref() as Ref<QPopupProxy>
  const isProxyShow = ref(false)
  const openDateTimePicker = () => {
    if (!isProxyShow.value) {
      proxyPopup.value.show()
    } else {
      inputElement.value.blur()
    }
  }
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  .tab-container {
    border-bottom: 0.0313rem solid #999;
    ::v-deep(.q-tabs__content) {
      justify-content: flex-start;
    }
    .q-tab--active {
      color: $mainColor;
    }
  }
  .q-tab-panels {
    background-color: transparent !important;
  }
  .edit-input {
    border: 0.0625rem solid #c2c2ca;
    border-radius: 0.25rem;
    padding: 0.0313rem 0.625rem;
    ::v-deep(.q-field__control) {
      box-shadow: none;
    }
  }
  .preview-image {
    aspect-ratio: 236/132;
    overflow: auto;
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    cursor: pointer;
    img {
      width: 100%;
      height: auto;
    }
  }
  ::v-deep(.q-field__control) {
    background-color: transparent !important;
  }

  .audit-multiple-container {
    border: 0.0625rem solid #999;
    width: 200px;
    .q-btn {
      height: 1.25rem;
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
</style>
