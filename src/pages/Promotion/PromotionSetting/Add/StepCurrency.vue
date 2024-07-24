<template>
  <q-card class="no-shadow bg-transparent add_card">
    <!-- 調整樣式成button checkbox -->
    <CurrencyTags itemButtonStyle hideSelectAll showSelecAllNextToTitle />
    <!-- TODO: 先跳過 -->
    <!-- <DepositMethodTags itemButtonStyle showSelecAllNextToTitle /> -->
    <q-card-section align="center" class="q-mt-xl">
      <q-btn class="q-px-xl" color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useStepper } from "@/hook/useStepper"
  import CurrencyTags from "@/pages/Promotion/PromotionSetting/component/CurrencyTags.vue"
  import DepositMethodTags from "@/pages/Promotion/PromotionSetting/component/DepositMethodTags.vue"

  const { nextPrevStep } = useStepper()

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉
    nextPrevStep(true)
  }
</script>
