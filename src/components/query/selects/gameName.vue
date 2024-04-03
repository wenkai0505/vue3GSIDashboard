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
    :label="$t('query_params.game_name')"
    :list="dropdownData.list"
    multiple
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted, watchEffect } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { getGameNameDropdown } from "@/api/game"
  import type * as Request from "@/api/request.type"

  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    },
    gameCode: {
      type: Number,
      required: false,
      default: 0
    },
    isUseGameCode: {
      type: Boolean,
      required: false,
      default: false
    }
  })

  const attrs = useAttrs()

  const model = defineModel<string[] | number[] | undefined>()

  const dropdownData = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({
    list: []
  })

  async function geneeateGameNameList(payload?: Request.GetGameNameDropdown) {
    const { data } = await getGameNameDropdown(payload)
    if (!data || !data.length) {
      model.value = undefined
      dropdownData.list.length = 0
      return
    }
    dropdownData.list = data.map((e) => {
      const label = e.game_name
      const value = e.id
      return {
        label,
        value
      }
    })
  }

  watchEffect(() => {
    if (props.isUseGameCode && props.gameCode) {
      const payload = {
        product_code: props.gameCode
      }
      geneeateGameNameList(payload)
    }
    if (model.value && model.value.length > 0 && typeof model.value[0] === "string") {
      model.value = model.value.map((e) => parseInt(e as string))
    }
  })
  onMounted(async () => {
    if (!props.isUseGameCode) {
      geneeateGameNameList()
    }
  })
</script>
