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
                class="editInput"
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
          <div class="row justify-between tab-container">
            <div class="col-6">
              <q-tabs v-model="form.tab">
                <q-tab v-for="item in languageTabs" :key="item" :name="item" :label="$t(`common.${item}`)"></q-tab>
              </q-tabs>
            </div>

            <div class="col-6 row justify-end items-center q-col-gutter-md">
              <span>{{ $t("edit_form.apply_to_other_languages") }}</span>
              <div class="col-4">
                <q-select
                  v-model="form.applyLanguage"
                  :options="languageDropdownList"
                  class="editInput"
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
              <div class="row q-col-gutter-md">
                <div class="col-6">
                  <div>{{ $t("query_params.event_name") }}</div>
                  <q-input v-model="form.event_info[item].event_name" square borderless class="editInput" />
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

        <q-card-section class="q-pt-s">
          <div class="row q-col-gutter-md">
            <!-- 活動類型 -->
            <div class="col-6">
              <div class="q-pb-xs">{{ $t("query_params.event_type") }}</div>
              <q-select
                v-model="form.event_type"
                :options="eventTypeDropdownList"
                class="editInput"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                square
              />
            </div>
            <!-- 會員端分類 -->
            <div class="col-6">
              <div class="q-pb-xs">{{ $t("edit_form.front_end_type") }}</div>
              <!-- TODO: select option -->
              <q-select
                v-model="form.rewardType"
                :options="eventTypeDropdownList"
                class="editInput"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <!-- 活動日期 -->
            <div class="col-6">
              <div class="q-pb-xs">{{ $t("edit_form.event_date") }}</div>
              <DateTimePicker
                class="editInput"
                label=""
                :date-time-model="dateTimeSelector"
                :on-update-date-time="onUpdateDateTime"
                :withOutlined="false"
                :withBorderless="true"
              />
            </div>
            <!-- 前端顯示 -->
            <div class="col-6">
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
            <!-- <div class="col-6">
              <div>{{ $t("query_params.distribution_type") }}</div>
              <div>
                <q-radio v-model="form.distribution_type" :val="1" :label="$t('reward_type.auto')" />
                <q-radio v-model="form.distribution_type" :val="2" :label="$t('reward_type.manual')" />
              </div>
            </div> -->

            <!-- 稽核倍數 -->
            <!-- <div class="col-6">
              <div>{{ $t("edit_form.audit_multiple") }}</div>
              <div class="row q-col-gutter-md items-center">
                TODO: 封裝numeric input
                <q-input v-model.number="form.auditMultiple" type="number" class="col-6" borderless />
                <span>倍</span>
              </div>
            </div> -->
          </div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <!-- <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">阻擋派發標籤</div>
          <div>check list</div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">綁定會員層級</div>
          <div>check list</div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">可開幣別</div>
          <div>check list</div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">入款方式</div>
          <div>check list</div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">單次存款門檻</div>
          <div>number input list</div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">優惠金額設定</div>
          <div>固定金額</div>
          <div>依倍率計算</div>
        </q-card-section> -->
        <q-card-actions class="q-py-md" align="center">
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
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { getPromotionList, getPromotionDetail } from "@/api/promotion"
  import { EVENT_TYPE } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import type { generalPromotionListItem, i18nTab } from "@/api/response.type"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import Editor from "@/components/editor/Editor.vue"
  const { genTimeFormat } = useCommon()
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
  const eventTypeDropdownList = genEnumToDropdown(EVENT_TYPE.Enums, EVENT_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })
  type i18nKeys = keyof i18nTab<undefined>
  const languageTabs: i18nKeys[] = ["english", "thai", "india", "vietnam", "simple", "traditional"]
  const languageDropdownList = languageTabs.map((e) => {
    const label = t(`common.${e}`)
    const value = e
    return {
      label,
      value
    }
  })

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

  const form = reactive<
    generalPromotionListItem & {
      inheritEventId?: number
      tab: i18nKeys
      applyLanguage: i18nKeys
      editor: string
      rewardType?: number
      frentEndDisplay?: boolean
      distributionAmount?: string
      auditMultiple?: number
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
    inheritEventId: 1,
    tab: "english",
    applyLanguage: "english",
    editor: "",
    rewardType: 1,
    frentEndDisplay: true,
    distributionAmount: "",
    auditMultiple: 1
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
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .tab-container {
    border-bottom: 1px solid #999;
    .q-tab--active {
      color: $mainColor;
    }
  }
  .editInput {
    border: 1px solid #999;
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
</style>
