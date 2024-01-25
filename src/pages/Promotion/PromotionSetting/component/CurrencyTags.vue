<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <!-- 可開幣別 -->
    <SelectAllOptionGroup
      :parentValue="form.currency"
      :group-options="currencyTags"
      @update:parentValue="handelCurrencyTags"
      :selectAllLabel="'All'"
      :title="$t('common.available_currencies')"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed } from "vue"
  import { usePromotionStore } from "@/stores"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE } from "@/utils/constants"
  import type { CurrencyAmount } from "@/api/response.type"

  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

  type currencyKeys = keyof CurrencyAmount<undefined>
  const currencyList: currencyKeys[] = ["PHP", "KVND", "SGD", "MYR", "CNY", "THB", "USD", "KRW", "HKD", "IDR"]
  const currencyTags = computed(() =>
    currencyList.map((e) => {
      const label = e
      const value = e
      return { label, value }
    })
  )

  const handelCurrencyTags = (value: string[]) => {
    form.value.currency = value
  }
</script>

<style lang="scss" scoped></style>
