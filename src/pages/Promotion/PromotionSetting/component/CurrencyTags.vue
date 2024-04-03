<template>
  <q-card-section class="q-pb-xs">
    <!-- 可開幣別 -->
    <SelectAllOptionGroup
      :parent-value="checkCurreny.list"
      :group-options="currencyTags"
      @update:parentValue="handelCurrencyTags"
      :selectAllLabel="'All'"
      :title="$t('common.available_currencies')"
      :itemButtonStyle="props.itemButtonStyle"
      :hideSelectAll="props.hideSelectAll"
      :showSelecAllNextToTitle="props.showSelecAllNextToTitle"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, onMounted, reactive, ref, watch } from "vue"
  import { useI18n } from "vue-i18n"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE, CURRENCY_TYPE, PROMOTION_REWARD_TYPE } from "@/utils/constants"
  import { getCurrencyList } from "@/api/common"
  import type * as Request from "@/api/request.type"
  import type { CurrencyAmount } from "@/api/response.type"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const { t } = useI18n()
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

  const promotionStore = usePromotionStore()
  const { promotionItem: form } = storeToRefs(promotionStore)

  const checkCurreny = reactive<{
    list: string[]
  }>({ list: [] })
  const currencyList = ref<CURRENCY_TYPE.Enums[]>([])
  const currencyTags = computed(() =>
    currencyList.value.map((e) => {
      const currencyId = CURRENCY_TYPE.Enums[e] as any as CURRENCY_TYPE.Enums
      const label = t(CURRENCY_TYPE.I18nKeys[currencyId])
      const value = e
      return {
        label,
        value
      }
    })
  )

  const handelCurrencyTags = (value: string[]) => {
    checkCurreny.list = value
  }

  watch(
    checkCurreny,
    (newValue) => {
      if (newValue.list.length === 0) {
        form.value.reward = []
        return
      }
      const rewardCurrencyList = form.value.reward.map((e) => e.currency)
      newValue.list.forEach((currency) => {
        if (!rewardCurrencyList.includes(currency)) {
          const rewardObj: Request.PromotionRewardItem = {
            currency: currency,
            condition: 0,
            type: PROMOTION_REWARD_TYPE.Enums.FixedAmount,
            amount: 0,
            limit: ""
          }
          form.value.reward.push(rewardObj)
        }
      })
      form.value.reward = form.value.reward.filter((e) => newValue.list.includes(e.currency))
    },
    { deep: true }
  )

  onMounted(async () => {
    const { data } = await getCurrencyList()
    if (!data || !Object.keys(data).length) {
      currencyList.value = []
      return
    }
    currencyList.value = Object.keys(data) as any as CURRENCY_TYPE.Enums[]
    checkCurreny.list = form.value.reward.map((e) => e.currency)
  })
</script>

<style lang="scss" scoped></style>
