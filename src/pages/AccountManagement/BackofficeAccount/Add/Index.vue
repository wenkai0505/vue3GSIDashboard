<template>
  <SubPage action-label-i18n-key="btn.add" />

  <q-card class="q-pa-md no-shadow bg-transparent">
    <q-card-section>
      <StepperComp :step-labels-i18n-key="stepLabelsI18nKey" :step-tips-i18n-key="stepTipsI18nKey">
        <template #step1>
          <Step1Comp />
        </template>

        <template #step2>
          <Step2Comp />
        </template>

        <template #step3>
          <Step3Comp />
        </template>
      </StepperComp>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import SubPage from "layouts/SubPage/Index.vue"
  import StepperComp from "@/components/stepper/Index.vue"
  import Step1Comp from "./Step1.vue"
  import Step2Comp from "./Step2.vue"
  import Step3Comp from "./Step3.vue"

  // 步驟標頭
  const stepLabelsI18nKey = ["step_label.add_account", "step_label.permission_information", "step_label.finish"]

  // 步驟概述
  const stepTipsI18nKey = [
    "step_tip.basic_account_information_settings",
    "step_tip.check_permission_information",
    "step_tip.added_successfully"
  ]
</script>

<style lang="scss"></style>
