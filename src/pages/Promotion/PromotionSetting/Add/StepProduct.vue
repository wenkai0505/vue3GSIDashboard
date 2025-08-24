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
  import { useStepper } from "@/hook/useStepper"
  import { storeToRefs } from "pinia"
  import { useI18n } from "vue-i18n"
  import { AddPromotionItem } from "@/api/promotion"
  import Product from "@/pages/Promotion/PromotionSetting/component/Product.vue"
  import { useSearch } from "@/hook/useSearch"
  import { PRIZE_TYPE, EVENT_TYPE } from "@/utils/constants"
  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)
  console.log("form", form.value)
  const { t } = useI18n()

  const { nextPrevStep } = useStepper()

  const $q = useQuasar()

  async function onSubmit() {
    console.log("form", form.value)
    if (form.value.prize_type === PRIZE_TYPE.Enums.FREE_GAME) {
      form.value.reward.length = 1
      form.value.reward[0].free_round_setting[0].rounds = parseInt(
        String(form.value.reward[0].free_round_setting[0].rounds)
      )
    }
    if (form.value.type === EVENT_TYPE.Enums.BetBonus) {
      if ((form.value.game_type?.length || 0) === 0 && (form.value.product_code?.length || 0) === 0) {
        $q.notify({
          type: "negative",
          message: t("error_msg.please_select_product"),
          position: "top",
          timeout: 1000
        })
        return false
      }
    }
    const { search, status } = useSearch(AddPromotionItem)
    await search(form.value)

    if (status.value) {
      $q.notify({
        color: "green",
        message: t("message.add_success"),
        position: "top",
        timeout: 1000
      })
      nextPrevStep(true)
    } else {
      return
    }
  }
</script>
