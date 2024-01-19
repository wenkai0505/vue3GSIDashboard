<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section align="center">
      <div>step2欄位</div>
      <div>step2欄位</div>
      <div>step2欄位</div>
      <div>step2欄位</div>
      <div>step2欄位</div>
      <div>step2欄位</div>
      <div>step2欄位</div>
    </q-card-section>
    <q-card-section align="center">
      <q-btn color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted } from "vue"
  import { useStepper } from "@/hook/useStepper"

  const { nextPrevStep } = useStepper()

  onMounted(() => {
    console.log("step2")
  })

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>
