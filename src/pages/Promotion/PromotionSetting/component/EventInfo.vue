<template>
  <div>
    <!-- 沿用設定 -->
    <q-card-section>
      <div class="row items-center q-col-gutter-md">
        <div>{{ $t("edit_form.inherit_settings") }}</div>
        <div class="col-3">
          <q-select
            v-model="inheritEventId"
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
          <q-tabs v-model="selectTab" class="justify-start">
            <q-tab v-for="item in languageTabs" :key="item" :name="item" :label="$t(`common.${item}`)" />
          </q-tabs>
        </div>

        <div class="q-pl-lg col-6 row items-center q-col-gutter-md">
          <span>{{ $t("edit_form.apply_to_other_languages") }}</span>
          <div class="col-4">
            <q-select
              v-model="applyLanguage"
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
      <q-tab-panels v-model="selectTab" animated class="q-mt-md">
        <q-tab-panel v-for="item in languageTabs" :name="item" class="q-px-none">
          <div class="row q-col-gutter-xl">
            <div class="col-6">
              <div>{{ $t("query_params.event_name") }}</div>
              <q-input v-model="form.event_info[item].event_name" square borderless class="edit-input" />
              <div class="q-mt-lg q-mb-xs">{{ $t("edit_form.promotion_event_banner") }}</div>
              <div class="row no-wrap">
                <div class="q-pt-xs preview-image col-9" @click="selectFile">
                  <img v-if="form.event_info[item].img_url" :src="form.event_info[item].img_url" alt="" />
                  <img v-else :src="promotionEventBanner()" alt="" />
                </div>
                <div class="col-3">
                  <div class="column justify-end q-pl-md fit">
                    <!-- <q-btn color="primary" @click="selectFile">{{ $t("btn.preview") }}</q-btn> -->
                    <q-btn class="q-mt-xs" color="red-5" @click="deleteFile">{{ $t("common.delete") }}</q-btn>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div>{{ $t("edit_form.detailed_description_page") }}</div>
              <div>
                <Editor :model-value="form.event_info[item].description" @update:model-value="handelEditor" />
              </div>
            </div>
          </div>
        </q-tab-panel>
      </q-tab-panels>
      <q-file ref="imgFileRef" v-model="imgFile" style="display: none" @update:model-value="handleImgUpload()" />
    </q-card-section>
    <q-card-section>
      <q-separator />
    </q-card-section>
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
        <!-- 前端顯示 - 存款優惠 -->
        <div v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus" class="col-2">
          <div class="q-pb-xs">{{ $t("edit_form.front_end_display") }}</div>
          <q-btn-toggle
            v-model="form.frentEndDisplay"
            toggle-color="primary"
            text-color="primary"
            size="16px"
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
            :with-outlined="false"
            :with-borderless="true"
          />
        </div>
        <!-- 優惠次數 -->
        <div v-if="form.event_type === EVENT_TYPE.Enums.DepositBonus" class="col-4">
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
        <!-- 前端顯示 - 自訂優惠 -->
        <div v-if="form.event_type === EVENT_TYPE.Enums.CustomizeBonus" class="col-2">
          <div class="q-pb-xs">{{ $t("edit_form.front_end_display") }}</div>
          <q-btn-toggle
            v-model="form.frentEndDisplay"
            toggle-color="primary"
            text-color="primary"
            size="16px"
            :options="[
              { label: $t('edit_form.show'), value: true },
              { label: $t('edit_form.do_not_show'), value: false }
            ]"
          />
        </div>
        <!-- 派發方式 -->
        <div v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus" class="col-2">
          <div>{{ $t("query_params.distribution_type") }}</div>
          <div class="q-pt-sm">
            <q-radio v-model="form.distribution_type" :val="1" :label="$t('reward_type.auto')" />
            <q-radio v-model="form.distribution_type" :val="2" :label="$t('reward_type.manual')" />
          </div>
        </div>

        <!-- 稽核倍數 -->
        <div v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus" class="col-2">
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
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, Ref, useSlots, watch, onMounted } from "vue"
  import { usePromotionStore } from "@/stores"
  import { storeToRefs } from "pinia"
  import { useLanguageStore } from "src/stores/languageStore"
  import { useI18n } from "vue-i18n"
  import { useQuasar, QFile } from "quasar"
  import { useImage } from "@/hook/useImage"
  import type { generalPromotionListItem, I18nTab } from "@/api/response.type"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { EVENT_TYPE, FRONT_END_REWARD_TYPE, PROMO_TIME } from "@/utils/constants"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import Editor from "@/components/editor/Editor.vue"

  const slots = useSlots()
  const { t } = useI18n()
  const $q = useQuasar()
  const languageStore = useLanguageStore()
  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)
  // 沿用設定
  const inheritEventId = ref(1)
  type i18nKeys = keyof I18nTab<undefined>

  const promotionDropdownList = computed(() => {
    return store.promotionList.map((e: generalPromotionListItem) => {
      const languageKey = languageStore.currentLanguageOption.i18nKey as i18nKeys
      const value = e.id
      const label = e.event_info[languageKey].event_name
      return {
        value,
        label
      }
    })
  })
  const copyPromotion = () => {
    const eventId = inheritEventId.value
    const filterEvent = store.promotionList.filter((e: generalPromotionListItem) => e.id === eventId)
    if (filterEvent.length > 0) {
      const event = { ...filterEvent[0] }
      event.id = form.value.id
      store.formatPromotionItem(event)
      formatDateTimeSelector(event)

      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }
  const formatDateTimeSelector = (data: generalPromotionListItem) => {
    dateTimeSelector.from = data.event_start
    dateTimeSelector.to = data.event_end
  }

  // 多語系（套用）
  const selectTab = ref<i18nKeys>("english")
  const applyLanguage = ref<i18nKeys>("english")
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
  const applyToOtherLanguage = () => {
    const fromLanguage = selectTab.value
    const toLanguage = applyLanguage.value
    if (fromLanguage !== toLanguage) {
      form.value.event_info[toLanguage] = { ...form.value.event_info[fromLanguage] }
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }
  // 上傳圖片
  const { promotionEventBanner } = useImage()
  const imgFileRef = ref() as Ref<QFile>
  const imgFile = ref<File>()
  const selectFile = () => {
    imgFileRef.value.pickFiles()
  }
  const deleteFile = () => {
    imgFile.value = undefined
    form.value.event_info[selectTab.value].img_url = ""
  }
  const handleImgUpload = () => {
    if (imgFile.value) {
      // 為了刷新可以顯示，大小憂慮
      const reader = new FileReader()
      reader.onload = (e) => {
        const base64String = e.target?.result as string
        form.value.event_info[selectTab.value].img_url = base64String
      }
      reader.readAsDataURL(imgFile.value)
      // 刷新後，無法緩存
      // form.value.event_info[selectTab.value].img_url = URL.createObjectURL(imgFile.value)
    }
  }
  // 編輯器
  const handelEditor = (value: string) => {
    form.value.event_info[selectTab.value].description = value
  }
  // 活動類型
  const eventTypeDropdownList = computed(() =>
    genEnumToDropdown(EVENT_TYPE.Enums, EVENT_TYPE.I18nKeys).map((e) => {
      e.label = t(e.label)
      return e
    })
  )
  // 會員分類
  const frontEndRewardDropdownList = computed(() =>
    genEnumToDropdown(FRONT_END_REWARD_TYPE.Enums, FRONT_END_REWARD_TYPE.I18nKeys).map((e) => {
      e.label = t(e.label)
      return e
    })
  )

  // 活動日期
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
  // 優惠次數
  const PromoTimeDropdownList = computed(() =>
    genEnumToDropdown(PROMO_TIME.Enums, PROMO_TIME.I18nKeys).map((e) => {
      e.label = t(e.label)
      return e
    })
  )
  // 稽核倍數
  const auditMultipleStep = 0.01
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
  }
  watch(form, (newValue) => {
    formatDateTimeSelector(newValue)
  })
  watch(dateTimeSelector, (newValue) => {
    form.value.event_start = newValue.from || ""
    form.value.event_end = newValue.to || ""
  })
  onMounted(() => {
    formatDateTimeSelector(form.value)
  })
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
