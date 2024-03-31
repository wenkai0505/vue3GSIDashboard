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
    :label="$t('query_params.game_name')"
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { getGameList } from "@/api/game"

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
    // TODO: 討論比數過大問題
    const { data } = await getGameList({ size: 100000 })
    if (!data || !data.list.length) {
      dropdownData.list.length = 0
      return
    }
    dropdownData.list = data.list.map((e) => {
      const label = e.name
      const value = e.id
      return {
        label,
        value
      }
    })
  })
</script>
