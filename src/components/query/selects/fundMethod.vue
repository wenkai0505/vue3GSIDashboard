<template>
  <!-- 金流類型 -->
  <querySelect
    v-if="dropdownData.list.length"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t(props.labelI18nKey)"
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { FUND_METHOD_TYPE } from "@/utils/constants"
  import { getPaymentTypeList } from "@/api/common"

  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    },
    labelI18nKey: {
      type: String,
      required: false,
      default: "query_params.fund_method"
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
    const { data } = await getPaymentTypeList()
    if (!data || !Object.keys(data).length) {
      dropdownData.list.length = 0
      return
    }
    const tempList = Object.keys(data).map((key) => {
      const paymentKey = parseInt(key)
      return {
        label: FUND_METHOD_TYPE.I18nKeys[paymentKey as keyof typeof FUND_METHOD_TYPE.I18nKeys] ?? key,
        value: paymentKey
      }
    })

    // 因後端暫時無法只取已開放金流類型 所以先前端判斷只取前兩個元素
    dropdownData.list.push(...tempList.slice(0, 2))
  })
</script>
