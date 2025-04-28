<template>
  <!-- 產品類型 -->
  <querySelect
    v-if="dropdownData.list.length"
    :hide-bottom-space="true"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.product')"
    :list="dropdownData.list"
    :useI18n="false"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted, watchEffect } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import { getProductDropdown, getProductGameType } from "@/api/product"

  const queryStore = useQueryStore()

  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    },
    gameProductCode: {
      type: String,
      required: false,
      default: 0
    }
  })

  const attrs = useAttrs()

  const model = defineModel<string | number | undefined>()

  const dropdownData = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({
    list: []
  })

  onMounted(async () => {
    const { data } = await getProductDropdown()
    if (!data || !data.length) {
      dropdownData.list.length = 0
      return
    }
    dropdownData.list = data.map((item) => ({
      label: item.product_name || `${item.product_code}`,
      value: item.product_code
    }))
  })
</script>
