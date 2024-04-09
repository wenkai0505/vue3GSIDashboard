<template>
  <q-card-section v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus" class="q-pb-xs">
    <!-- 可開幣別 -->
    <SelectAllOptionGroup
      :parent-value="form.currency"
      :group-options="currencyList"
      @update:parentValue="handelCurrencyTags"
      :title="$t('common.available_currencies')"
      :itemButtonStyle="itemButtonStyle"
      :hideSelectAll="hideSelectAll"
      :showSelecAllNextToTitle="showSelecAllNextToTitle"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, defineEmits, reactive, onMounted } from "vue"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE, CURRENCY_TYPE } from "@/utils/constants"
  import type { CurrencyAmount } from "@/api/response.type"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import { getCurrencyList } from "@/api/common"

  const props = defineProps({
    itemButtonStyle: {
      type: Boolean,
      required: false,
      default: false
    },
    hideSelectAll: {
      type: Boolean,
      required: false,
      default: false
    },
    showSelecAllNextToTitle: {
      type: Boolean,
      required: false,
      default: false
    }
  })
  const emits = defineEmits(["currencyValue"])

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

  type currencyKeys = keyof CurrencyAmount<undefined>
  const currencyValues: { [key: string]: number } = {
    PHP: 1,
    KVND: 2,
    SGD: 3,
    MYR: 4,
    CNY: 5,
    THB: 6,
    USD: 7,
    KRW: 8,
    HKD: 9,
    IDR: 10
  }
  onMounted(() => {
    getCurrency()
  })
  const currencyList = reactive([])
  const getCurrency = async () => {
    const { data } = await getCurrencyList()

    if (!data || !Object.keys(data).length) {
      currencyList.length = 0
      return
    }
    for (const [currency, value] of Object.entries(data)) {
      const newItem = {
        label: CURRENCY_TYPE.I18nKeys[currency as keyof typeof CURRENCY_TYPE.I18nKeys] ?? currency,
        value: value
      }
      currencyList.push(newItem as never)
    }
  }

  const handelCurrencyTags = (value: string[]) => {
    form.value.currency = value
    emits("currencyValue", form.value.currency)
  }
</script>

<style lang="scss" scoped></style>
