<template>
  <p v-if="dropdownData.list.length">
    {{ t("query_params.account_flow_type") }}
  </p>
  <!-- 帳變類型 -->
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
    :list="dropdownData.list"
    multiple
    class="account-flow-type-select"
  />
</template>

<script lang="ts" setup>
  import { useAttrs, reactive, onMounted, watch } from "vue"
  import { useRoute } from "vue-router"
  import * as CONSTANTS from "@/utils/constants"
  import querySelect from "@/components/query/selects/base.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import { useI18n } from "vue-i18n"

  const { t, locale } = useI18n()
  const route = useRoute()
  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    }
  })

  const attrs = useAttrs()

  const model = defineModel<number[]>()

  const dropdownData = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({
    list: []
  })
  const store = useQueryStore()

  // 將更新下拉選單的邏輯抽出成函數
  const updateDropdownList = () => {
    dropdownData.list = []
    store.accountFlowType.forEach((item) => {
      dropdownData.list.push({
        label: t((CONSTANTS.ACCOUNT_FLOW_TYPE.I18nKeys as any)[Number(item.value)] || "common.unknow"),
        value: Number(item.value)
      })
    })
  }

  // 監聽 locale 變化
  watch(locale, () => {
    updateDropdownList()
  })

  // 監聽 model 變化，如果傳入的是單一數字，轉換為數組
  watch(
    () => model.value,
    (newValue) => {
      // 如果值不是數組，轉換為數組
      if (newValue !== undefined && newValue !== null && !Array.isArray(newValue)) {
        model.value = [Number(newValue)]
      }
    },
    { immediate: true }
  )

  onMounted(async () => {
    await store.getAccountFlowType()
    updateDropdownList()

    // 從 route.query 賦值
    const columnName = props.name
    if (columnName && !!route.query[columnName]) {
      const selectValue = Array.isArray(route.query[columnName])
        ? (route.query[columnName] as string[]).map(Number) // 如果是數組，轉換為數字數組
        : [Number(route.query[columnName])]

      if (dropdownData.list && selectValue.every((val) => dropdownData.list.some((item) => item.value == val))) {
        model.value = selectValue // 直接賦值為數組
      }
      return
    }
  })
</script>

<style lang="scss" scoped>
  .account-flow-type-select {
    min-width: 250px;
    width: 100%;

    :deep(.q-field__control) {
      min-height: 40px;
    }

    :deep(.q-field__native) {
      min-height: 40px;
      padding: 4px 0;
    }

    // 多選時，確保選中的標籤有足夠空間
    :deep(.q-chip) {
      margin: 2px 4px 2px 0;
      max-width: 100%;
    }

    // 確保輸入框區域有足夠空間顯示多個選項
    :deep(.q-field__input) {
      min-height: 32px;
    }
  }
</style>
