<template>
  <!-- 產品 -->
  <querySelect
    v-if="queryStore.productDropdown.length"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.product')"
    :list="queryStore.productDropdown"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted, watchEffect } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { GAME_CODE } from "@/utils/constants"
  import { getProductDropdown } from "@/api/product"
  import { useQueryStore } from "@/stores/queryStore"

  const queryStore = useQueryStore()

  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    }
  })

  const attrs = useAttrs()

  const model = defineModel<string | number | undefined>()

  watchEffect(() => {
    if (typeof model.value === "string") {
      model.value = parseInt(model.value)
    }
  })

  onMounted(async () => {
    await queryStore.getProductDropdownList()
  })
</script>
