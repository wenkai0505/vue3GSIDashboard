<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.editorial_notice") }}</div>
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
              <q-select v-model="form.object" :options="objectDropdownList" dense emit-value map-options outlined />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.time"
                class="q-pt-lg"
                outlined
                stack-label
                :label="$t('table_header.announcement_time')"
              >
                <template #prepend>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                      <q-date v-model="form.time" mask="YYYY-MM-DD">
                        <div class="row items-center justify-end">
                          <q-btn v-close-popup label="Close" color="primary" flat />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>
            <div class="col-6">
              <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
                <q-card-section class="text-black q-pa-xs">
                  <div>{{ $t("table_header.enable_or_disable") }}</div>
                </q-card-section>

                <q-card-actions align="left">
                  <div class="enable">
                    <q-toggle
                      v-model="form.enable_disable"
                      :color="form.enable_disable ? 'positive' : 'negative'"
                      :false-value="0"
                      :true-value="1"
                      stack-label
                      :loading="spinShow"
                      :label="form.enable_disable ? $t('common.enable') : $t('common.disable')"
                    />
                  </div>
                </q-card-actions>
              </q-card>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pb-lg">
          <div class="text-h6 text-bold">{{ $t("edit_form.specify_announcement_object") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row">
            <div class="col-12">
              <q-option-group
                name="accepted_genres"
                v-model="form.announcement_object"
                :options="announcementTag"
                type="checkbox"
                color="primary"
                inline
                dense
              />
            </div>
            <div class="col-4">
              <SelectAllOptionGroup
                :parent-value="form.agent_name_group1"
                :group-options="agentNameId"
                :select-all-label="$t('table_header.master_agent_name')"
                @update:parentValue="handelAgentNameIdGroup1"
              />
            </div>
            <div class="col-4">
              <SelectAllOptionGroup
                :parent-value="form.agent_name_group2"
                :group-options="agentNameId"
                :select-all-label="$t('table_header.master_agent_name')"
                @update:parentValue="handelAgentNameIdGroup2"
              />
            </div>
            <div class="col-4">
              <SelectAllOptionGroup
                :parent-value="form.agent_name_group3"
                :group-options="agentNameId"
                :select-all-label="$t('table_header.master_agent_name')"
                @update:parentValue="handelAgentNameIdGroup3"
              />
            </div>
            <div class="col-12 q-pt-lg">
              <q-input
                v-model="form.title"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.title')"
              />
            </div>
            <div class="col-12 q-pt-lg">
              <Editor :model-value="form.content" @update:model-value="handelEditor" />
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
  import { useSearch } from "@/hook/useSearch"
  import { getAnnouncementDetail } from "@/api/announcement"
  import type { announcementItem } from "@/api/response.type"
  import { useCommon } from "@/hook/useCommon"
  import { ANNOUNCEMENT_TYPE, ANNOUNCEMENT_OBJECT } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/siteMessageType"
  import SelectAllOptionGroup from "@/components/forms/AnnouncementOptionGroup.vue"
  import Editor from "@/components/editor/Editor.vue"
  import PreviewImage from "@/components/forms/PreviewImage.vue"

  const store = useQueryStore()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat } = useCommon()

  const typeDropdownList = genEnumToDropdown(Enums, ANNOUNCEMENT_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const objectDropdownList = genEnumToDropdown(Enums, ANNOUNCEMENT_OBJECT.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const form = reactive<announcementItem>({
    id: 0,
    type: 1,
    object: 1,
    title: "",
    content: "",
    time: 0,
    enable_disable: 0,
    announcement_object: [],
    agent_name_group1: [],
    agent_name_group2: [],
    agent_name_group3: [],
    img_url: ""
  })

  function goBack() {
    router.back()
  }

  const announcementTag = computed(() => [
    {
      label: t("announcement_tag.home"),
      value: 1
    },
    {
      label: t("announcement_tag.member_centre"),
      value: 2
    },
    {
      label: t("announcement_tag.slots_game"),
      value: 3
    },
    {
      label: t("announcement_tag.live_game"),
      value: 4
    },
    {
      label: t("announcement_tag.sport_game"),
      value: 5
    },
    {
      label: t("announcement_tag.card_game"),
      value: 6
    }
  ])
  const agentNameId = computed(() => [
    { label: t("table_header.agent_name"), value: 0 },
    { label: t("table_header.agent_name"), value: 1 },
    { label: t("table_header.agent_name"), value: 2 },
    { label: t("table_header.agent_name"), value: 3 }
  ])
  const handelAgentNameIdGroup1 = (value: []) => {
    form.agent_name_group1 = value
  }
  const handelAgentNameIdGroup2 = (value: []) => {
    form.agent_name_group2 = value
  }
  const handelAgentNameIdGroup3 = (value: []) => {
    form.agent_name_group3 = value
  }

  // 編輯器
  const handelEditor = (value: string) => {
    form.content = value
  }
  // 上傳圖片
  const { promotionEventBanner } = useImage()
  const updateImgUrl = (value: string) => {
    form.img_url = value
  }
  const deleteImage = () => {
    form.img_url = ""
  }
  const { search, spinShow, isSuccess, tableData } = useSearch(getAnnouncementDetail)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        console.log(tableData)
        form.type = tableData.value.type
        form.object = tableData.value.object
        form.title = tableData.value.title
        form.content = tableData.value.content
        form.time = genTimeFormat(tableData.value.time, "yyyy-MM-dd") as any
        form.enable_disable = tableData.value.enable_disable
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  function onCancel() {
    router.push({ name: "AnnouncementList" })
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
      router.push({ name: "AnnouncementList" })
      isLoading.value = false
    }, 500)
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
  ::v-deep(.q-select .q-field__control) {
    height: 56px;
  }

  .bg-transparent {
    box-shadow: none;
    background-color: transparent;
  }

  .flex-column {
    display: flex;
    flex-direction: column;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
  }

  .custom-box-label {
    font-family: Noto Sans TC;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0em;
    text-align: left;
    margin-bottom: 12px;
  }

  .custom-box {
    border: none;
    border-radius: 0px;
    margin-bottom: 4px;
    padding: 2px 8px;
    text-align: left;
    cursor: pointer;
    padding-top: 7px;
    padding-bottom: 7px;
    padding-left: 15px;
    border-bottom: 1px solid #c2c2ca;
    align-items: center;
    display: flex;
    justify-content: space-between;
  }
  .custom-box:last-child {
    border-bottom: none;
  }
  .enable {
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
  .align-self-center {
    align-self: center;
  }
  .imgUpload {
    margin: 0 auto;
    max-width: 450px;
  }
</style>
