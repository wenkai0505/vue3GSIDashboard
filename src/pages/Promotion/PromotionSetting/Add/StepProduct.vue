<template>
  <q-card class="no-shadow bg-transparent add_card">
    <Product />

    <q-card-section align="center" class="q-mt-xl">
      <q-btn class="q-px-xl" color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useQuasar } from "quasar"

  import { usePromotionStore } from "@/stores/promotionStore"
  import { PROMOTION_REWARD_TYPE } from "@/utils/constants"
  import { useStepper } from "@/hook/useStepper"
  import { storeToRefs } from "pinia"
  import { useI18n } from "vue-i18n"
  import { AddPromotionItem } from "@/api/promotion"
  import Product from "@/pages/Promotion/PromotionSetting/component/Product.vue"

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

  const { t } = useI18n()

  const { nextPrevStep } = useStepper()

  const $q = useQuasar()

  async function onSubmit() {
    form.value.reward = []
    form.value.levelData.forEach((item) => {
      item.currency.forEach((currency: any) => {
        if (currency.condition !== "" || currency.amount !== "") {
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
        }
      })
    })
    console.log(form.value)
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
  }
</script>
