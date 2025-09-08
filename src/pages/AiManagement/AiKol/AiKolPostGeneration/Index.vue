<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg">
      <div class="msk" v-if="!permission.edit"></div>
      <q-form>
        <q-card-section>
          <div class="bold h1-bold text-center grey">{{ $t("menu.referral_commission_setup") }}</div>
        </q-card-section>

        <q-card-section class="q-pa-none">
          <div class="q-mt-xs q-col-gutter-md items-center">
            <div class="text-subtitle2">{{ $t("common.choose_publish_platform") }}</div>

            <div class="row items-center platform">
              <div class="col-2 row items-center">
                <q-checkbox v-model="platforms[0].selected" :true-value="true" :false-value="false" />
                <div class="s-img-w q-ml-lg">
                  <img src="~assets/images/common/ads/ins.png" style="height: 32px" />
                </div>
              </div>
              <div class="col-2 row items-center">
                <q-checkbox v-model="platforms[1].selected" :true-value="true" :false-value="false" />
                <div class="s-img-w q-ml-lg">
                  <img src="~assets/images/common/ads/fb.png" style="height: 32px" />
                </div>
              </div>
              <div class="col-2 row items-center">
                <q-checkbox v-model="platforms[2].selected" :true-value="true" :false-value="false" />
                <div class="s-img-w q-ml-lg">
                  <img src="~assets/images/common/ads/tik.png" style="height: 32px" />
                </div>
              </div>
              <div class="col-2 row items-center">
                <q-checkbox v-model="platforms[3].selected" :true-value="true" :false-value="false" />
                <div class="s-img-w q-ml-lg">
                  <img src="~assets/images/common/ads/twitter.png" />
                </div>
              </div>
            </div>
          </div>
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
          <div class="q-mt-md text-subtitle2 text-success">
            <q-btn color="main-color" class="createImg btns btn-blue" @click="onCreateImg" :loading="photoLoading">{{
              $t("edit_form.generate_image_content")
            }}</q-btn>
            <q-btn
              color="main-color"
              class="createImg q-ml-md btns btn-blue"
              :loading="textLoading"
              @click="onCreateText"
              >{{ $t("edit_form.generate_copy") }}</q-btn
            >
          </div>

          <div class="row">
            <div class="col-9">
              <div class="q-mt-xs q-col-gutter-md items-center">
                <div class="text-caption">{{ $t("edit_form.background") }}</div>
                <div class="row photo-w">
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
                  <div class="col-1">
                    <div class="column justify-end fit q-pl-sm q-pr-md">
                      <q-btn
                        size="sm"
                        class="q-mt-xs"
                        color="red-5"
                        icon="delete"
                        @click="deleteImage('background_image_b64')"
                      />
                    </div>
                  </div>
                  <div class="col-8 q-ml-md">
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
                <div class="row photo-w">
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
                  <div class="col-1">
                    <div class="column justify-end fit q-pl-sm q-pr-md">
                      <q-btn
                        size="sm"
                        class="q-mt-xs"
                        color="red-5"
                        icon="delete"
                        @click="deleteImage('pose_image_b64')"
                      />
                    </div>
                  </div>
                  <div class="col-8 q-ml-md">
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
                <div class="row photo-w">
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
                  <div class="col-1">
                    <div class="column justify-end fit q-pl-sm q-pr-md">
                      <q-btn
                        size="sm"
                        class="q-mt-xs"
                        color="red-5"
                        icon="delete"
                        @click="deleteImage('outfit_image_b64')"
                      />
                    </div>
                  </div>
                  <div class="col-8 q-ml-md">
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
                <div class="row photo-w">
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
                  <div class="col-1">
                    <div class="column justify-end fit q-pl-sm q-pr-md">
                      <q-btn
                        size="sm"
                        class="q-mt-xs"
                        color="red-5"
                        icon="delete"
                        @click="deleteImage('expression_image_b64')"
                      />
                    </div>
                  </div>
                  <div class="col-8 q-ml-md">
                    <q-input
                      v-model="kolSendData.expression_prompt"
                      outlined
                      type="textarea"
                      :placeholder="$t('edit_form.please_keywords_food')"
                      class="textarea-fixed"
                    />
                  </div>
                </div>
              </div>
              <!--<div class="q-mt-md" style="display: flex; justify-content: end; width: 96%">
                <q-btn color="success" outline @click="onCreateImg()" :loading="photoLoading" style="align-self: end">{{
                  $t("edit_form.generate_image_content")
                }}</q-btn>
              </div>-->
            </div>
            <div class="col-3 preview-container">
              <div class="preview-title">{{ $t("edit_form.preview_image") }}</div>
              <div :class="['preview-box', { 'has-image': kolSendData.full_image_path }]">
                <template v-if="kolSendData.full_image_path">
                  <img :src="kolSendData.full_image_path" class="preview-image" />
                </template>
                <template v-else>
                  <div class="text-grey">{{ $t("edit_form.preview_image") }}</div>
                </template>
              </div>
              <q-btn
                color="success"
                outline
                @click="onCreateImg()"
                :loading="photoLoading"
                style="align-self: center"
                class="q-mt-md detail-btn"
                >{{ $t("edit_form.regenerate_image") }}</q-btn
              >
            </div>
          </div>
          <!--row-->

          <div class="q-mt-lg text-subtitle2 text-success">{{ $t("edit_form.copy_command") }}</div>
        </q-card-section>

        <div class="q-mt-xs q-pb-md items-center">
          <div class="row">
            <div class="col-5 q-mr-lg">
              <div class="text-caption q-mb-md">{{ $t("edit_form.generatecmd") }}</div>
              <q-input
                v-model="kolSendData.captions[0].add_prompt"
                outlined
                type="textarea"
                :placeholder="$t('edit_form.please_provide_copywriting_keywords')"
                class="description"
              />
            </div>
            <div class="col-5 q-mr-md">
              <div class="text-caption q-mb-md platform">
                <q-checkbox
                  :model-value="selected === 0"
                  :disable="textLoading"
                  @update:model-value="(val) => handleSelect(0, val)"
                  color="primary"
                />
                <span class="q-ml-lg">{{ $t("edit_form.preview_copy") }}</span>
              </div>
              <q-input v-model="kolSendData.captions[0].caption" outlined type="textarea" class="description" />
            </div>
            <div style="display: flex" class="q-mt-md">
              <q-btn
                color="success"
                outline
                @click="onCreateTextSingle(0)"
                :loading="textLoading"
                style="align-self: end"
                class="detail-btn"
                >{{ $t("edit_form.generate_copy") }}</q-btn
              >
            </div>
          </div>
          <div class="row q-mt-md">
            <div class="col-5 q-mr-lg">
              <div class="text-caption q-mb-md">{{ $t("edit_form.generatecmd") }}</div>
              <q-input
                v-model="kolSendData.captions[1].add_prompt"
                outlined
                type="textarea"
                :placeholder="$t('edit_form.please_provide_copywriting_keywords')"
                class="description"
              />
            </div>
            <div class="col-5 q-mr-md">
              <div class="text-caption q-mb-md platform">
                <q-checkbox
                  :model-value="selected === 1"
                  :disable="textLoading"
                  @update:model-value="(val) => handleSelect(1, val)"
                  color="primary"
                />
                <span class="q-ml-lg">{{ $t("edit_form.preview_copy") }}</span>
              </div>
              <q-input v-model="kolSendData.captions[1].caption" outlined type="textarea" class="description" />
            </div>
            <div style="display: flex" class="q-mt-md">
              <q-btn
                color="success"
                outline
                @click="onCreateTextSingle(1)"
                :loading="textLoading"
                style="align-self: end"
                class="detail-btn"
                >{{ $t("edit_form.generate_copy") }}</q-btn
              >
            </div>
          </div>
          <div class="row q-mt-md">
            <div class="col-5 q-mr-lg">
              <div class="text-caption q-mb-md">{{ $t("edit_form.generatecmd") }}</div>
              <q-input
                v-model="kolSendData.captions[2].add_prompt"
                outlined
                type="textarea"
                :placeholder="$t('edit_form.please_provide_copywriting_keywords')"
                class="description"
              />
            </div>
            <div class="col-5 q-mr-md">
              <div class="text-caption q-mb-md platform">
                <q-checkbox
                  :model-value="selected === 2"
                  :disable="textLoading"
                  @update:model-value="(val) => handleSelect(2, val)"
                  color="primary"
                />
                <span class="q-ml-lg">{{ $t("edit_form.preview_copy") }}</span>
              </div>
              <q-input v-model="kolSendData.captions[2].caption" outlined type="textarea" class="description" />
            </div>
            <div style="display: flex" class="q-mt-md">
              <q-btn
                color="success"
                outline
                @click="onCreateTextSingle(2)"
                :loading="textLoading"
                style="align-self: end"
                class="detail-btn"
                >{{ $t("edit_form.generate_copy") }}</q-btn
              >
            </div>
          </div>
        </div>
        <q-card-actions class="q-pb-lg" align="center">
          <q-btn color="main-color" class="edit_btns" @click="onPost">{{ $t("edit_form.confirm_publishing") }}</q-btn>
        </q-card-actions>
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
  import { getKolAccount, createKolAiImg, createKolAiText, createKolAiTextSingle, postKolAiImg } from "@/api/ai"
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
  const photoLoading = ref(false)
  const textLoading = ref(false)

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
  const platforms = ref([
    {
      name: "TikTok",
      label: "TikTok",
      selected: true
    },
    {
      name: "Instagram",
      label: "Instagram",
      selected: false
    },
    {
      name: "Facebook",
      label: "Facebook",
      selected: false
    },
    {
      name: "YouTube",
      label: "YouTube",
      selected: false
    }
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
    description: "",
    captions: [
      {
        add_prompt: "",
        caption: "",
        post_id: ""
      },
      {
        add_prompt: "",
        caption: "",
        post_id: ""
      },
      {
        add_prompt: "",
        caption: "",
        post_id: ""
      }
    ]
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

  type Field = "background_image_b64" | "pose_image_b64" | "expression_image_b64" | "outfit_image_b64"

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

    photoLoading.value = true
    try {
      const res = await createKolAiImg(kolSendData)

      if (res.code === 0) {
        kolSendData.full_image_path = res.data.full_image_path
        kolSendData.image_path = res.data.image_path
        // kolSendData.description = res.data.description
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
      photoLoading.value = false
    }
  }
  const onCreateText = async () => {
    if (kolSendData.account === "") {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_select_KOL_account"),
        position: "top",
        timeout: 1000
      })
      return
    }

    textLoading.value = true
    try {
      const res = await createKolAiText(kolSendData)

      if (res.code === 0) {
        res.data.captions.forEach((item, index) => {
          if (kolSendData.captions[index]) {
            kolSendData.captions[index].caption = item.caption
            kolSendData.captions[index].post_id = item.post_id
          }
        })
        console.log(kolSendData.captions)
        // kolSendData.description = res.data.description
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
      textLoading.value = false
    }
  }
  const selected = ref(0)

  function handleSelect(key: any, val: boolean) {
    selected.value = val ? key : null
  }

  const onCreateTextSingle = async (num: number) => {
    //如果沒有先產3篇文
    if (kolSendData.captions[num].post_id === "") {
      onCreateText()
      return
    }

    textLoading.value = true
    const sendDate = {
      post_id: kolSendData.captions[num].post_id,
      post_content: kolSendData.captions[num].caption,
      add_prompt: kolSendData.captions[num].add_prompt
    }
    try {
      const res = await createKolAiTextSingle(sendDate)

      if (res.code === 0) {
        kolSendData.captions[num].caption = res.data.caption
        kolSendData.captions[num].post_id = res.data.post_id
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
      textLoading.value = false
    }
  }

  const onPost = async () => {
    if (selected.value === null) {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_select_preview_copy"),
        position: "top",
        timeout: 1000
      })
      return
    }

    if (kolSendData.image_path === "" || kolSendData.captions[selected.value].caption === "") {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_generate_image"),
        position: "top",
        timeout: 1000
      })
      return
    }

    photoLoading.value = true
    textLoading.value = true

    const sendDate = {
      description: kolSendData.captions[selected.value].caption,
      account: kolSendData.account,
      image_path: kolSendData.image_path
    }
    const res = await postKolAiImg(sendDate)
    if (res.code === 0) {
      photoLoading.value = false
      textLoading.value = false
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
      photoLoading.value = false
      textLoading.value = false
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
  .description {
    max-height: 100px;
  }
  .s-img-w {
    width: 6.5625rem;
  }
  .platform {
    ::v-deep(.q-checkbox__inner) {
      width: 0px;
      min-width: unset;
    }

    ::v-deep(.q-checkbox__bg) {
      width: 18px;
      height: 18px;
    }
  }
  ::v-deep(.q-checkbox) {
    height: 0px;
    padding: 0px !important;
  }
</style>
