<template>
  <!-- 產品類型 -->
  <querySelect
    v-if="dropdownData.list.length"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.product_type')"
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { GAME_TYPE } from "@/utils/constants"
  import { getProductGameType } from "@/api/product"
  import { useQueryStore } from "src/stores/queryStore"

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

  const dropdownData = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({
    list: []
  })

  onMounted(async () => {
    await queryStore.getGameTypeList()
    if (!queryStore.gameTypeList.length) {
      dropdownData.list.length = 0
      return
    }
    // const { data } = await getProductGameType({ only_actived: true })
    // if (!data || !data.length) {
    //   dropdownData.list.length = 0
    //   return
    // }
    dropdownData.list = queryStore.gameTypeList.map((e) => {
      const label = GAME_TYPE.I18nKeys[e.value as keyof typeof GAME_TYPE.I18nKeys] || "common.unknow"
      const value = e.value as number
      return {
        label,
        value
      }
    })
  })
</script>
