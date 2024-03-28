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
  import { storeToRefs } from "pinia"
  import { usePromotionStore } from "@/stores"
  import { useStepper } from "@/hook/useStepper"
  import SingleDepositThreshold from "@/pages/Promotion/PromotionSetting/component/SingleDepositThreshold.vue"
  import PromotionAmount from "@/pages/Promotion/PromotionSetting/component/PromotionAmount.vue"

  const promotionStore = usePromotionStore()
  const { promotionItem: form } = storeToRefs(promotionStore)
  const { nextPrevStep } = useStepper()

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉
    // nextPrevStep(true)
    console.log("form", form.value)
  }
</script>
