<template>
  <q-card class="no-shadow bg-transparent add_card">
    <SingleDepositThreshold />
    <PromotionAmount />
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

  const $q = useQuasar()
  const { t } = useI18n()
  const promotionStore = usePromotionStore()
  const { promotionItem: form } = storeToRefs(promotionStore)
  const { nextPrevStep } = useStepper()

  async function onSubmit() {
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
