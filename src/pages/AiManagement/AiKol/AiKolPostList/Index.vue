<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg">
      <div class="msk" v-if="!permission.edit"></div>
      Odin 的列表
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
  import { useEnv } from "@/hook/useEnv"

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
