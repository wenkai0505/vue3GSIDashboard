<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("edit_form.promotion_edit_title") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section>
          <div class="row items-center q-col-gutter-md">
            <div>{{ $t("edit_form.inherit_settings") }}</div>
            <div class="col-3">
              <q-select
                v-model="form.inheritEventType"
                :options="eventTypeDropdownList"
                class="queryInput"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <div>
              <q-btn color="blue-5">{{ $t("btn.copy") }}</q-btn>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold q-pb-xs">{{ $t("edit_form.front_end_information") }}</div>
          <div class="row justify-between q-pb-xs q-col-gutter-md">
            <div class="col-4">
              <q-tabs v-model="form.tab">
                <q-tab
                  v-for="item in languageStore.languageOptions"
                  :name="item.value"
                  :label="$t(`language.${item.key}`)"
                ></q-tab>
              </q-tabs>
            </div>
            <div class="col-6 row justify-end items-center q-col-gutter-md">
              <span>{{ $t("edit_form.apply_to_other_languages") }}</span>
              <div class="col-3">
                <q-select
                  v-model="form.applyLanguage"
                  :options="languageDropdownList"
                  class="queryInput"
                  borderless
                  dense
                  emit-value
                  map-options
                  standout="bg-white text-black"
                  rounded
                />
              </div>
              <div>
                <q-btn color="blue-5">{{ $t("btn.apply") }}</q-btn>
              </div>
            </div>
          </div>
          <!-- TODO: q-tab-panels -->
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <div class="q-pt-xs">
                <q-input
                  v-model="form.event_name"
                  outlined
                  readonly
                  stack-label
                  :label="$t('query_params.event_name')"
                />
              </div>
              <div class="row">
                <div class="q-pt-xs preview-image">
                  <img :src="imgUrl" alt="" />
                </div>
                <div>
                  <q-file
                    ref="imgFileRef"
                    style="display: none"
                    v-model="imgFile"
                    @update:model-value="handleImgUpload()"
                  />
                  <div class="column justify-end q-pl-md fit">
                    <q-btn color="blue-5" @click="selectFile">{{ $t("btn.preview") }}</q-btn>
                    <!-- TODO -->
                    <q-btn class="q-mt-xs" color="red-5">{{ $t("btn.delete") }}</q-btn>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div>{{ $t("edit_form.detailed_description_page") }}</div>
              <div>
                <q-editor v-model="form.editor" min-height="5rem" />
              </div>
            </div>
          </div>
          <!-- TODO: q-tab-panels -->
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-select
                v-model="form.event_type"
                :options="eventTypeDropdownList"
                :label="$t('query_params.event_type')"
                class="queryInput"
                borderless
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                rounded
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.rewardType"
                outlined
                type="password"
                stack-label
                :loading="spinShow"
                :label="$t('edit_form.front_end_type')"
              />
            </div>
            <div class="col-6">
              <q-toggle
                v-model="form.frentEndDisplay"
                :color="form.frentEndDisplay ? 'positive' : 'negative'"
                keep-color
                stack-label
                :loading="spinShow"
                :label="form.frentEndDisplay ? $t('edit_form.show') : $t('edit_form.do_not_show')"
              />
            </div>
            <div class="col-6">
              <DateTimePicker
                :label="$t('edit_form.event_date')"
                :date-time-model="dateTimeSelector"
                :on-update-date-time="onUpdateDateTime"
              />
            </div>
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
          <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, Ref } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar, QFile } from "quasar"
  import { useI18n } from "vue-i18n"

  import { useSearch } from "@/hook/useSearch"
  import { getPromotionDetail } from "@/api/promotion"
  import { GENDER, EVENT_TYPE } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import type { generalPromotionListItem } from "@/api/response.type"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import { useLanguageStore } from "src/stores/languageStore"
  const languageStore = useLanguageStore()

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  const eventTypeDropdownList = genEnumToDropdown(EVENT_TYPE.Enums, EVENT_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })
  const languageDropdownList = languageStore.languageOptions.map((e) => {
    const label = t(`language.${e.key}`)
    const value = e.value
    return {
      label,
      value
    }
  })

  const imgFileRef = ref() as Ref<QFile>
  const imgFile = ref<File>()
  const imgUrl = ref("")
  const selectFile = () => {
    imgFileRef.value.pickFiles()
  }

  const dateTimeSelector = reactive<{ from?: string; to?: string }>({
    from: undefined,
    to: undefined
  })

  const handleImgUpload = () => {
    if (imgFile.value) {
      imgUrl.value = URL.createObjectURL(imgFile.value)
    }
  }

  const form = reactive<
    generalPromotionListItem & {
      inheritEventType?: EVENT_TYPE.Enums
      tab?: string
      applyLanguage?: string
      editor: string
      rewardType?: number
      frentEndDisplay?: boolean
    }
  >({
    id: 0,
    event_name: "",
    event_type: 1,
    distribution_type: 1,
    event_start: 0,
    event_end: 0,
    currency: [],
    active: true,
    inheritEventType: 1,
    tab: "en-US",
    applyLanguage: "en-US",
    editor: "",
    rewardType: 1,
    frentEndDisplay: true
  })

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getPromotionDetail)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.event_name = tableData.value.event_name
        form.event_type = tableData.value.event_type
        form.distribution_type = tableData.value.distribution_type
        form.event_start = tableData.value.event_start
        form.event_end = tableData.value.event_end
        form.currency = tableData.value.currency
        form.active = tableData.value.active
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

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
</script>

<style lang="scss" scoped>
  @import "@/css/edit.scss";
  .q-tab--active {
    color: blue;
    ::v-deep(.q-tab__label) {
      position: relative;
      &::before {
        content: ("*");
        font-size: 20px;
        top: 25%;
        position: relative;
      }
    }
  }
  .preview-image {
    margin-top: 10px;
    width: 300px;
    height: 100px;
    img {
      width: 100%;
      height: auto;
    }
  }
</style>
