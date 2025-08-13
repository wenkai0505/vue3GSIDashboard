<template>
  <q-card class="no-shadow bg-transparent add_card">
    <!-- 調整樣式成button checkbox -->
      <CurrencyTags itemButtonStyle hideSelectAll showSelecAllNextToTitle />
      <DepositMethodTags itemButtonStyle showSelecAllNextToTitle />


    <q-card-section align="center" class="q-mt-xl">
      <q-btn class="q-px-xl" color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useQuasar } from "quasar"
  import { storeToRefs } from "pinia"
  import { useI18n } from "vue-i18n"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { useStepper } from "@/hook/useStepper"
  import CurrencyTags from "@/pages/Promotion/PromotionSetting/component/CurrencyTags.vue"
  import DepositMethodTags from "@/pages/Promotion/PromotionSetting/component/DepositMethodTags.vue"
  import PromotionFreeGame from "@/pages/Promotion/PromotionSetting/component/PromotionFreeGame.vue"
  import { EVENT_TYPE, PRIZE_TYPE } from "@/utils/constants"
  const $q = useQuasar()
  const { t } = useI18n()
  const { nextPrevStep } = useStepper()
  const promotionStore = usePromotionStore()
  const { promotionItem: form } = storeToRefs(promotionStore)
  function onSubmit() {
    if (form.value.reward.length <= 0) {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_select_currency"),
        position: "top",
        timeout: 1000
      })
      return false
    } else if (
      form.value.reward.length > 0 &&
      (form.value.payment_gateway?.length ?? 0) < 1 &&
      form.value.filteredGatewayList.length > 0
    ) {
      $q.notify({
        type: "negative",
        message: t("error_msg.please_select_payment_method"),
        position: "top",
        timeout: 1000
      })
      return false
    }
    form.value.reward = form.value.reward.filter(
      (item, index, self) => index === self.findIndex((t) => t.currency === item.currency)
    )
    nextPrevStep(true)
  }
</script>
