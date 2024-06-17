<template>
  <!-- 產品類型 -->
  <querySelect
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.product')"
    :list="dropdownData.list"
    multiple
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted, watchEffect } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { useQueryStore } from "@/stores/queryStore"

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
    },
    isUseGameProduct: {
      type: Boolean,
      required: false,
      default: false
    }
  })

  const attrs = useAttrs()

  const model = defineModel<string[] | number[] | undefined>()
  interface DropdownItem {
    label: string
    value: string
    gameType?: string
  }

  const dropdownData = reactive<{
    list: DropdownItem[]
  }>({
    list: []
  })

  watchEffect(() => {
    if (props.isUseGameProduct) {
      if (props.gameProductCode) {
        dropdownData.list = queryStore.productDropdown
          .filter(
            (e: { label: string; value: string | number; gameType?: string }) =>
              e.gameType === String(props.gameProductCode)
          )
          .map((item: { label: string; value: string | number; gameType?: string; gameProductCode?: string }) => ({
            label: item.label,
            value: typeof item.value === "number" ? item.value.toString() : item.value,
            gameType: item.gameType,
            gameProductCode: item.gameProductCode
          }))
      } else {
        dropdownData.list.length = 0
        model.value = undefined
      }
    }
  })

  watchEffect(() => {
    if (model.value && model.value.length > 0 && typeof model.value[0] === "string") {
      model.value = model.value.map((e) => parseInt(e as string))
    }
  })

  onMounted(async () => {
    await queryStore.getProductDropdownList()
  })
</script>
