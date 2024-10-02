<template>
  <Editor v-model="editorValue" :init="init" />
</template>

<script setup>
  import { reactive, ref, watch, toRefs, computed } from "vue"
  import { useLanguageStore } from "src/stores/languageStore"
  const languageStore = useLanguageStore()
  import tinymce from "tinymce/tinymce.js"
  // import "tinymce/models/dom"

  // 外觀
  import "tinymce/skins/ui/oxide/skin.css"
  import "tinymce/themes/silver"

  // Icon
  import "tinymce/icons/default"

  // // 用到的外掛
  import "tinymce/plugins/emoticons"
  import "tinymce/plugins/link"
  import "tinymce/plugins/emoticons/js/emojis.js"
  import "tinymce/plugins/table"
  import "tinymce/plugins/quickbars"
  import "tinymce/plugins/image"
  import "tinymce/plugins/imagetools"
  import "tinymce/plugins/code"
  // // 語言包
  import "tinymce-i18n/langs5/zh_TW.js"
  import "tinymce-i18n/langs5/zh_CN.js"

  // TinyMCE-Vue
  import Editor from "@tinymce/tinymce-vue"

  const props = defineProps({
    modelValue: {
      type: String,
      default: ""
    },
    plugins: {
      type: [String, Array],
      default: "link quickbars emoticons table image imagetools code"
    },
    toolbar: {
      type: [String, Array],
      default:
        "code | link | bold italic underline strikethrough | fontsize fontfamily | forecolor backcolor | alignleft aligncenter alignright alignjustify|bullist numlist |outdent indent blockquote | undo redo | removeformat | image"
    }
  })

  const emit = defineEmits(["update:modelValue"])

  const init = computed(() => {
    const initData = {
      language: languageStore.currentLanguageOption.key,
      height: "20vw",
      menubar: false,
      content_css: false,
      selector: "textarea", // change this value according to your HTML
      toolbar: "fontsizeselect",
      fontsize_formats: "8pt 10pt 12pt 14pt 16pt 18pt 20pt 22pt 24pt 26pt 28pt 30pt 32pt 34pt 36pt 38pt 40pt",
      skin: false,
      plugins: props.plugins,
      default_link_target: "_blank",
      toolbar: props.toolbar,
      quickbars_image_toolbar: "alignleft aligncenter alignright | rotateleft rotateright",
      quickbars_insert_toolbar: true,
      default_link_target: "_blank",
      branding: false
    }
    return initData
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
