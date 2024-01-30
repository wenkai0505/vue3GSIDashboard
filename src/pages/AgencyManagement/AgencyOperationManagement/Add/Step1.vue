<template>
  <q-card class="no-shadow bg-transparent promotion-add">
    <AgencyInfo></AgencyInfo>
    <q-card-section align="center" class="q-mt-xl">
      <q-btn color="main-color q-px-xl" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import AgencyInfo from "@/pages/AgencyManagement/AgencyOperationManagement/component/AgencyInfo.vue"
  import { useStepper } from "@/hook/useStepper"

  const { nextPrevStep } = useStepper()

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉
    nextPrevStep(true)
  }
</script>

