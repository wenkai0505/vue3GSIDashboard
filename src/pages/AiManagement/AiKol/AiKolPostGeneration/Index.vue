<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg">
      <div class="msk" v-if="!permission.edit"></div>
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("menu.ai_kol_post_gen") }}</div>
        </q-card-section>
        <q-card-section class="q-pa-none">
          <q-separator />
        </q-card-section>

        <q-card-section class="q-pa-none">
          <div class="q-mt-xs q-col-gutter-md items-center">
            <div class="text-subtitle2">{{ $t("edit_form.select_kol_account") }}</div>
            <div class="row">
              <q-option-group :options="kolsData" type="checkbox" v-model="selectedAccount" :dense="true" inline />
            </div>
          </div>
          <!-- <div class="q-mt-xs q-col-gutter-md items-center">
            <div class="text-subtitle2">{{ $t("edit_form.select_publishing_method") }}</div>
            <div class="row">
              <q-option-group :options="posts" type="checkbox" v-model="selectePosts" :dense="true" inline />
            </div>
          </div>-->

          <div class="q-mt-lg text-subtitle2">{{ $t("edit_form.post_settings") }}</div>

          <div class="row items-center q-mt-md">
            <!-- 語系 -->
            <label class="q-mr-md text-bold">{{ $t("edit_form.post_content_language") }}</label>

            <div class="row items-center no-wrap">
              <q-select
                v-model="kolSendData.language_code"
                :options="lanList"
                outlined
                dense
                emit-value
                map-options
                color="primary"
                class="q-ml-sm"
              />
            </div>
          </div>
          <div class="q-mt-lg text-subtitle2">{{ $t("edit_form.upload_example_image") }}</div>
          <div class="q-mt-xs q-col-gutter-md items-center">
            <div class="text-caption">{{ $t("edit_form.background") }}</div>
            <div class="row">
              <div class="col-2">
                <PreviewImage
                  :parentImage="kolSendData.background_image_b64"
                  :defaultImage="aiKol()"
                  :previewFullHeight="true"
                  :aspectRatio="''"
                  @update:modelValue="(val) => (kolSendData.background_image_b64 = val)"
                  imageToBase64
                  :maxFileSize="512000"
                />
              </div>
              <div class="col-1 q-mr-md">
                <div class="column justify-end q-pl-md fit">
                  <q-btn class="q-mt-xs" color="red-5" @click="deleteImage('background_image_b64')">{{
                    $t("common.delete")
                  }}</q-btn>
                </div>
              </div>
              <div class="col-6">
                <q-input
                  v-model="kolSendData.background_prompt"
                  outlined
                  type="textarea"
                  :placeholder="$t('edit_form.please_keywords_food')"
                  class="textarea-fixed"
                />
              </div>
            </div>
          </div>
          <div class="q-mt-xs q-col-gutter-md items-center">
            <div class="text-caption">{{ $t("edit_form.pose_action") }}</div>
            <div class="row">
              <div class="col-2">
                <PreviewImage
                  :parentImage="kolSendData.pose_image_b64"
                  :defaultImage="aiKol()"
                  :previewFullHeight="true"
                  :aspectRatio="''"
                  @update:modelValue="(val) => (kolSendData.pose_image_b64 = val)"
                  imageToBase64
                  :maxFileSize="512000"
                />
              </div>
              <div class="col-1 q-mr-md">
                <div class="column justify-end q-pl-md fit">
                  <q-btn class="q-mt-xs" color="red-5" @click="deleteImage('pose_image_b64')">{{
                    $t("common.delete")
                  }}</q-btn>
                </div>
              </div>
              <div class="col-6">
                <q-input
                  v-model="kolSendData.pose_prompt"
                  outlined
                  type="textarea"
                  :placeholder="$t('edit_form.please_keywords_food')"
                  class="textarea-fixed"
                />
              </div>
            </div>
          </div>
          <div class="q-mt-xs q-col-gutter-md items-center">
            <div class="text-caption">{{ $t("edit_form.outfit") }}</div>
            <div class="row">
              <div class="col-2">
                <PreviewImage
                  :parentImage="kolSendData.outfit_image_b64"
                  :defaultImage="aiKol()"
                  :previewFullHeight="true"
                  :aspectRatio="''"
                  @update:modelValue="(val) => (kolSendData.outfit_image_b64 = val)"
                  imageToBase64
                  :maxFileSize="512000"
                />
              </div>
              <div class="col-1 q-mr-md">
                <div class="column justify-end q-pl-md fit">
                  <q-btn class="q-mt-xs" color="red-5" @click="deleteImage('outfit_image_b64')">{{
                    $t("common.delete")
                  }}</q-btn>
                </div>
              </div>
              <div class="col-6">
                <q-input
                  v-model="kolSendData.outfit_prompt"
                  outlined
                  type="textarea"
                  :placeholder="$t('edit_form.please_keywords_food')"
                  class="textarea-fixed"
                />
              </div>
            </div>
          </div>
          <div class="q-mt-xs q-col-gutter-md items-center">
            <div class="text-caption">{{ $t("edit_form.facial_expression") }}</div>
            <div class="row">
              <div class="col-2">
                <PreviewImage
                  :parentImage="kolSendData.expression_image_b64"
                  :defaultImage="aiKol()"
                  :previewFullHeight="true"
                  :aspectRatio="''"
                  @update:modelValue="(val) => (kolSendData.expression_image_b64 = val)"
                  imageToBase64
                  :maxFileSize="512000"
                />
              </div>
              <div class="col-1 q-mr-md">
                <div class="column justify-end q-pl-md fit">
                  <q-btn class="q-mt-xs" color="red-5" @click="deleteImage('expression_image_b64')">{{
                    $t("common.delete")
                  }}</q-btn>
                </div>
              </div>
              <div class="col-6 q-mr-md">
                <q-input
                  v-model="kolSendData.expression_prompt"
                  outlined
                  type="textarea"
                  :placeholder="$t('edit_form.please_keywords_food')"
                  class="textarea-fixed"
                />
              </div>
              <div class="col-2" style="display: flex">
                <q-btn color="success" @click="onCreateImg()" :loading="spinShow" style="align-self: end">{{
                  $t("edit_form.generate_image_content")
                }}</q-btn>
              </div>
            </div>
          </div>
          <div class="q-mt-lg text-subtitle2">{{ $t("edit_form.preview_post_caption") }}</div>
          <div class="q-mt-xs q-pb-xl q-col-gutter-md items-center">
            <div class="row">
              <div class="col-2 q-mr-md" v-if="kolSendData.full_image_path !== ''">
                <div class="post-image">
                  <img :src="kolSendData.full_image_path" />
                </div>
                <!--<PreviewImage
                  :parentImage="kolSendData.image_b64"
                  :defaultImage="aiKol()"
                  :previewFullHeight="true"
                  :aspectRatio="''"
                  @update:modelValue="(val) => (kolSendData.image_b64 = val)"
                  imageToBase64
                  :maxFileSize="512000"
                />-->
              </div>
              <div class="col-6 q-mr-md">
                <q-input
                  v-model="kolSendData.description"
                  outlined
                  type="textarea"
                  :placeholder="$t('edit_form.this_area_will_display')"
                  class="textarea-fixed"
                />
              </div>
              <div class="col-2" style="display: flex">
                <q-btn color="success" @click="onPost()" :loading="spinShow" style="align-self: end">{{
                  $t("edit_form.confirm_publishing")
                }}</q-btn>
              </div>
            </div>
          </div>
        </q-card-section>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { getKolAccount, createKolAiImg, postKolAiImg } from "@/api/ai"
  import type * as Response from "@/api/response.type"
  import { LANGUAGE_TYPE } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { usePermission } from "@/hook/usePermission"
  import { useSiteStore } from "@/stores/siteStore"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import { useImage } from "@/hook/useImage"
  import { useEnv } from "src/hook/useEnv"

  const { permission } = usePermission()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const $q = useQuasar()
  const isLoading = ref(false)
  const spinShow = ref(false)
  const siteStore = useSiteStore()
  const { aiKol } = useImage()
  const { envData } = useEnv()
  const { VITE_APP_BASE_API } = envData()
  /*
  const languageList = computed(() => {
    const languageList = siteStore.langList
    return languageList.map((e) => {
      const label = LANGUAGE_TYPE.Abbreviation[e.label as LANGUAGE_TYPE.Enums]
      const value = e.value
      return {
        label,
        value
      }
    })
  })*/
  export type DropdownType = {
    label: string
    value: string | number
  }
  const kolsData = ref<DropdownType[]>([])
  const posts = ref<DropdownType[]>([
    { label: t("edit_form.stories"), value: 0 },
    { label: t("edit_form.posts"), value: 1 }
  ])
  const lanList = ref<DropdownType[]>([
    { label: "English", value: "English" },
    { label: "繁體中文", value: "繁體中文" },
    { label: "简体中文", value: "简体中文" }
  ])
  const kolSendData = reactive<Response.AiKolPost>({
    account: "",
    language_code: "",
    post: -1,
    background_image_b64: "",
    pose_image_b64: "",
    outfit_image_b64: "",
    expression_image_b64: "",
    background_prompt: "",
    pose_prompt: "",
    outfit_prompt: "",
    expression_prompt: "",
    image_path: "",
    full_image_path: "",
    description: ""
  })

  onMounted(async () => {
    await Promise.all([getKolAccount()])
      .then(([kolAccountRes]) => {
        kolsData.value = kolAccountRes.data.kols.map((e) => {
          const label = e.account
          const value = e.account
          return {
            label,
            value
          }
        })
        kolSendData.language_code = lanList.value[0].value
      })
      .catch((error) => {
        console.log(error)
      })
      .finally(() => {
        isLoading.value = true
      })
  })

  type Field = "background_image_b64" | "pose_image_b64" | "pose_prompt" | "outfit_image_b64"

  const deleteImage = (field: Field) => {
    kolSendData[field] = ""
  }
  const selectedAccount = computed({
    get: () => (kolSendData.account ? [kolSendData.account] : []),
    set: (val: string[]) => {
      if (val.length === 1 && val[0] === kolSendData.account) {
        kolSendData.account = ""
      } else {
        kolSendData.account = val[val.length - 1] || ""
      }
    }
  })
  const selectePosts = computed({
    get: () => [kolSendData.post],
    set: (val: number[]) => {
      if (val.length === 1 && val[0] === kolSendData.post) {
        kolSendData.post = -1
      } else {
        kolSendData.post = val[val.length - 1] ?? -1
      }
    }
  })

  const onCreateImg = async () => {
    if (kolSendData.account === "") {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_select_KOL_account"),
        position: "top",
        timeout: 1000
      })
      return
    }
    spinShow.value = true
    try {
      const res = await createKolAiImg(kolSendData)

      if (res.code === 0) {
        kolSendData.full_image_path = res.data.full_image_path
        kolSendData.image_path = res.data.image_path
        kolSendData.description = res.data.description
      } else {
        $q.notify({
          type: "negative",
          message: res.msg,
          position: "top",
          timeout: 1000
        })
      }
    } catch (error) {
      $q.notify({
        type: "negative",
        message: "timeout",
        position: "top",
        timeout: 2000
      })
      console.error("API Error:", error)
    } finally {
      spinShow.value = false
    }
  }
  const onPost = async () => {
    if (kolSendData.image_path === "" || kolSendData.description === "") {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_generate_image"),
        position: "top",
        timeout: 1000
      })
      return
    }
    spinShow.value = true
    const res = await postKolAiImg(kolSendData)
    if (res.code === 0) {
      spinShow.value = false
      $q.notify({
        color: "green",
        message: t("message.published_successfully"),
        position: "top",
        timeout: 2000
      })
      setTimeout(() => {
        location.reload()
      }, 2000)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 1000
      })
      spinShow.value = false
    }
  }
</script>

<style scoped>
  @import "@/css/ai.scss";
  .post-image {
    height: 100%;
    overflow: auto;
    display: flex;
    justify-content: flex-start;
    img {
      width: 100%;
      height: auto;
    }
    div {
      width: 100%;
      background-color: rgba(63, 60, 68, 0.1);
    }
  }
</style>
