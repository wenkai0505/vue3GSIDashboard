<template>
  <q-card class="no-shadow bg-transparent promotion-add">
    <EventInfo></EventInfo>
    <q-card-section align="center" class="q-mt-xl">
      <q-btn class="q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useStepper } from "@/hook/useStepper"
  import EventInfo from "@/pages/Promotion/PromotionSetting/component/EventInfo.vue"

  const { nextPrevStep } = useStepper()

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉
    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
  .promotion-add {
  }
</style>
