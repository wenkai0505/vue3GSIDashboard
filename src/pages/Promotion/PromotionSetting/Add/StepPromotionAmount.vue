<template>
  <q-card class="no-shadow bg-transparent add_card">
    <SingleDepositThreshold v-if="promotionItem.type !== EVENT_TYPE.Enums.BetBonus" />
    <PromotionAmount v-if="promotionItem.type !== EVENT_TYPE.Enums.BetBonus" />
    <PromotionlevelAmount v-if="promotionItem.type === EVENT_TYPE.Enums.BetBonus" />

    <q-card-section align="center" class="q-mt-xl">
      <q-btn class="q-px-xl" color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { storeToRefs } from "pinia"
  import { format } from "date-fns"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { useStepper } from "@/hook/useStepper"
  import { AddPromotionItem } from "@/api/promotion"
  import SingleDepositThreshold from "@/pages/Promotion/PromotionSetting/component/SingleDepositThreshold.vue"
  import PromotionAmount from "@/pages/Promotion/PromotionSetting/component/PromotionAmount.vue"
  import PromotionlevelAmount from "@/pages/Promotion/PromotionSetting/component/PromotionlevelAmount.vue"
  import { EVENT_TYPE, PROMOTION_REWARD_TYPE } from "@/utils/constants"

  const $q = useQuasar()
  const { t } = useI18n()
  const promotionStore = usePromotionStore()
  const { promotionItem: form } = storeToRefs(promotionStore)
  const { nextPrevStep } = useStepper()
  const { promotionItem } = promotionStore

  async function onSubmit() {
    if (promotionItem.type !== EVENT_TYPE.Enums.BetBonus) {
      const { code, msg } = await AddPromotionItem(form.value)
      if (code !== 0) {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
        return
      } else {
        $q.notify({
          color: "green",
          message: t("message.add_success"),
          position: "top",
          timeout: 1000
        })
      }
      nextPrevStep(true)
    } else {
      form.value.reward = []
      form.value.levelData.forEach((item) => {
        item.currency.forEach((currency: any) => {
          const rewardItem = {
            currency: currency.currency,
            condition: currency.condition !== "" ? parseFloat(currency.condition) : 0,
            amount: currency.amount !== "" ? parseFloat(currency.amount) : 0,
            level: item.level
          }
          form.value.reward.push(
            rewardItem as {
              currency: string
              condition: number | string
              type: PROMOTION_REWARD_TYPE.Enums
              amount: number | string
              limit?: string | number | undefined
              level: number
            }
          )
        })
      })
      //投注優惠後面還有產品設定
      nextPrevStep(true)
    }
  }
</script>
