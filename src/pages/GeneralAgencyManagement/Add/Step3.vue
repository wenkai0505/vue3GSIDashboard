<template>
  <q-card class="no-shadow bg-transparent add_card">
    <!-- 調整樣式成button checkbox -->
    <GameTags itemButtonStyle showSelecAllNextToTitle />
    <q-card-section align="center" class="q-mt-xl">
      <q-btn color="main-color q-px-xl" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useStepper } from "@/hook/useStepper"
  import GameTags from "@/pages/AgencyManagement/AgencyOperationManagement/component/GameTags.vue"
  import { reactive, defineEmits } from "vue"

  const emits = defineEmits(["step3Submit"])

  const { nextPrevStep } = useStepper()
  const form = reactive({ gameTags: [] })

  function onSubmit() {
    emits("step3Submit", form)

    // 檢查欄位規則，不符合則return掉
  }
</script>
