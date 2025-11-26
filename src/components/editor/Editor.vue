<template>
  <Editor v-model="editorValue" :init="init" />
</template>

<script setup lang="ts">
  import { reactive, ref, watch, toRefs, computed, PropType } from "vue"
  import { useLanguageStore } from "src/stores/languageStore"
  import { addEditImg } from "src/api/common"
  import { useSearch } from "@/hook/useSearch"
  import { useEnv } from "src/hook/useEnv"

  // TinyMCE 相關型別導入
  import type { TinyMCE } from "tinymce"

  // TinyMCE-Vue
  import Editor from "@tinymce/tinymce-vue"

  type EditorOptions = Parameters<TinyMCE["init"]>[0]

  const { envData } = useEnv()
  const { VITE_APP_BASE_API } = envData()
  const languageStore = useLanguageStore()

  const props = defineProps({
    modelValue: {
      type: String,
      default: ""
    },
    init: {
      type: Object as PropType<Partial<EditorOptions>>,
      default: null
    },
    plugins: {
      type: [String, Array],
      default: "link quickbars emoticons table image imagetools code"
    },
    toolbar: {
      type: [String, Array],
      default:
        "code | link | bold italic underline strikethrough |formatselect  fontsizeselect fontsize  fontfamily | image | forecolor backcolor | alignleft aligncenter alignright alignjustify|bullist numlist |outdent indent blockquote | undo redo | removeformat "
    }
  })

  const emit = defineEmits(["update:modelValue"])

  interface BlobInfo {
    blob: () => Blob
  }

  interface SuccessCallback {
    (url: string): void
  }

  interface FailureCallback {
    (error: string): void
  }

  const init = computed(() => {
    // 預設的 init
    const initData = {
      language: languageStore.currentLanguageOption.key,
      height: "20vw",
      menubar: false,
      content_css: false,
      selector: "textarea", // change this value according to your HTML
      fontsize_formats: "8pt 10pt 12pt 14pt 16pt 18pt 20pt 22pt 24pt 26pt 28pt 30pt 32pt 34pt 36pt 38pt 40pt",
      toolbar: `undo redo | styleselect | fontselect | bold italic | alignleft aligncenter alignright alignjustify | outdent indent${
        props.toolbar ? ` | ${props.toolbar}` : ""
      }`,
      font_formats:
        "Andale Mono=andale mono,times; Arial=arial,helvetica,sans-serif; Arial Black=arial black,avant garde; Book Antiqua=book antiqua,palatino; Comic Sans MS=comic sans ms,sans-serif; Courier New=courier new,courier; Georgia=georgia,palatino; Helvetica=helvetica; Impact=impact,chicago; Oswald=oswald; Symbol=symbol; Tahoma=tahoma,arial,helvetica,sans-serif; Terminal=terminal,monaco; Times New Roman=times new roman,times; Trebuchet MS=trebuchet ms,geneva; Verdana=verdana,geneva; Webdings=webdings; Wingdings=wingdings,zapf dingbats",
      skin: false,
      default_link_target: "_blank",
      quickbars_image_toolbar: "alignleft aligncenter alignright | rotateleft rotateright",
      quickbars_insert_toolbar: false,
      branding: false,
      images_upload_handler: function (blobInfo: BlobInfo, success: SuccessCallback, failure: FailureCallback) {
        if (!blobInfo || !blobInfo.blob()) {
          failure("Blob Info is empty")
          return
        }
        const reader = new FileReader()
        reader.readAsDataURL(blobInfo.blob()) // 将 blob 转换为 base64
        reader.onload = async function () {
          const base64data = { image: reader.result }

          const res = await addEditImg(base64data)
          if (res.code === 0) {
            success(`${VITE_APP_BASE_API}/${res.data.image}`)
          } else {
            failure(res.msg)
          }
        }
        reader.onerror = function () {
          failure("Error")
        }
      }
    }

    return props.init ? { ...initData, ...props.init, plugins: props.plugins } : { ...initData, plugins: props.plugins }
  })

  const { modelValue } = toRefs(props)
  const editorValue = ref(modelValue.value)

  watch(modelValue, (newValue) => {
    editorValue.value = newValue
  })

  watch(editorValue, (newValue) => {
    emit("update:modelValue", newValue)
  })
</script>

<style>
  .tox-silver-sink {
    z-index: 9999;
  }
</style>
