<template>
  <SubPage :action-label-i18n-key="'btn.add'" class="q-mt-xl" :custom-back-func="onBackTo" />
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.add_member_notice") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>

        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-select v-model="form.type" :options="typeDropdownList" dense emit-value map-options outlined />
            </div>
            <div class="col-6">
              <DateTimePicker :date-time-model="dateTimeSelector" :on-update-date-time="onUpdateDateTime" />
            </div>
          </div>
          <div class="col-12 q-mt-md flex-column">
            <div class="text-h5 text-bold text-dark">{{ $t("query_params.display_object_target") }}</div>
            <q-radio
              v-model="form.selectAll"
              val="false"
              :label="$t('query_params.all_member')"
              size="lg"
              class="q-ml-md"
            />
            <q-radio
              v-model="form.select"
              val="false"
              :label="$t('query_params.single_member')"
              size="lg"
              class="q-ml-md"
            />
            <!-- option 之後會串接 api -->
            <q-select
              v-if="form.select"
              v-model="form.selectGroup"
              :options="[]"
              class="edit-input"
              multiple
              borderless
              dense
              rounded
            >
            </q-select>
          </div>
          <div class="col-12 q-pt-lg">
            <q-input v-model="form.title" outlined stack-label :label="$t('table_header.title')" />
          </div>
          <div class="col-12 q-pt-lg">
            <Editor :model-value="form.desc" @update:model-value="handelEditor" />
          </div>
          <div class="col-12 q-pt-lg">
            <div class="imgUpload">
              <PreviewImage
                :parent-image="form.img_url"
                :default-image="promotionEventBanner()"
                :aspect-ratio="'236/132'"
                @update:modelValue="updateImgUrl"
                imageToBase64
                :maxFileSize="204800"
              />
              <div class="q-flex justify-center">
                <span class="q-mr-md align-self-center"> {{ $t("edit_form.add_payment_logo_tip") }}</span>
                <q-btn
                  icon-right="delete"
                  outline
                  color="red-5"
                  class="q-mt-xs"
                  :label="$t('common.delete')"
                  @click="deleteImage"
                />
              </div>
            </div>
          </div>
        </q-card-section>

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
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores/queryStore"
  import { useImage } from "@/hook/useImage"
  import { ANNOUNCEMENT_TYPE, DISPLAY_OBJECT_TYPE } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/siteMessageType"
  import SelectAllOptionGroup from "@/components/forms/AnnouncementOptionGroup.vue"
  import Editor from "@/components/editor/Editor.vue"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import { addAnnouncementDetail } from "@/api/announcement"
  import SubPage from "layouts/SubPage/Index.vue"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  const typeDropdownList = genEnumToDropdown(ANNOUNCEMENT_TYPE.Enums, ANNOUNCEMENT_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const form = reactive({
    id: 0,
    type: 1,
    target: 1,
    title: "",
    desc: "",
    announcement_start_time: "",
    announcement_end_time: "",
    img_url: "",
    selectAll: 0,
    select: 0,
    selectGroup: []
  })

  function goBack() {
    router.back()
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

  // 編輯器
  const handelEditor = (value: string) => {
    form.desc = value
  }
  // 上傳圖片
  const { promotionEventBanner } = useImage()
  const updateImgUrl = (value: string) => {
    form.img_url = value
  }
  const deleteImage = () => {
    form.img_url = ""
  }

  function onCancel() {
    router.push({ name: "MemberAnnouncementList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  async function onSubmit() {
    if (dateTimeSelector.from !== undefined && dateTimeSelector.to !== undefined) {
      form.announcement_start_time = dateTimeSelector.from
      form.announcement_end_time = dateTimeSelector.to
    }
    isLoading.value = true
    const { code, msg } = await addAnnouncementDetail(form)
    if (code === 0) {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
      return
    } else {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 1000
      })
    }

    setTimeout(() => {
      router.push({ name: "MemberAnnouncementList" })
      isLoading.value = false
    }, 500)
  }
  function onBackTo() {
    const { start, end } = route.query
    router.push({
      name: "MemberAnnouncementList",
      query: {
        start,
        end
      }
    })
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  .p_select {
    display: flex;
    span {
      align-items: center;
      display: flex;
      margin-right: 15px;
    }
    ::v-deep(.q-select) {
      width: 55%;
    }
  }
  ::v-deep(.q-textarea .q-field__control) {
    height: 56px;
  }
  ::v-deep(.q-form .q-field__control) {
    height: 52px;
  }

  .bg-transparent {
    box-shadow: none;
    background-color: transparent;
  }

  .flex-column {
    display: flex;
    flex-direction: column;
  }

  .imgUpload {
    margin: 0 auto;
    max-width: 450px;
  }
</style>
