<template>
  <!-- 幣別 -->
  <querySelect
    v-if="store.currencyList.length"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.currency')"
    :list="store.currencyList"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useQueryStore } from "@/stores/queryStore"
  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    }
  })
  const store = useQueryStore()

  const attrs = useAttrs()

  const model = defineModel<string | number | undefined>()

  onMounted(async () => {
    await store.getCurrencyList()
    if (store.currencyList.length === 1) {
      model.value = undefined
    }
  })
</script>
