<template>
  <!-- 頁 -->
  <querySelect
    v-if="pageList.length"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.page')"
    :list="pageList"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { PAGE_LOG } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useQueryStore } from "@/stores/queryStore"
  import { useI18n } from "vue-i18n"

  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    }
  })
  const { t } = useI18n()

  const store = useQueryStore()

  const attrs = useAttrs()

  const model = defineModel<string | number | undefined>()

  const pageList = reactive([])
  onMounted(async () => {
    await store.getPageLog()

    store.pageLog.forEach((item) => {
      pageList.push({
        label: t("account_management." + item.label),
        value: item.value
      })
    })
  })
</script>
