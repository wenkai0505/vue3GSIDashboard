import { boot } from "quasar/wrappers"
import tinymce from "tinymce/tinymce.js"

// TinyMCE 外觀
import "tinymce/skins/ui/oxide/skin.css"
import "tinymce/themes/silver"

// TinyMCE 圖標
import "tinymce/icons/default"

// TinyMCE 插件
import "tinymce/plugins/emoticons"
import "tinymce/plugins/link"
import "tinymce/plugins/emoticons/js/emojis.js"
import "tinymce/plugins/table"
import "tinymce/plugins/quickbars"
import "tinymce/plugins/image"
import "tinymce/plugins/imagetools"
import "tinymce/plugins/code"

// TinyMCE 語言包
import "tinymce-i18n/langs5/zh_TW.js"
import "tinymce-i18n/langs5/zh_CN.js"

export default boot(({ app }) => {
  // 將 TinyMCE 掛載到全局
  if (typeof window !== "undefined") {
    window.tinymce = tinymce
  }
})
