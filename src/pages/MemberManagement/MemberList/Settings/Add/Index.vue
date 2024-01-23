<template>
  <SubPage action-label-i18n-key="btn.add" />

  <q-card class="q-pa-md no-shadow bg-transparent addWrapper">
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
  import Step1Comp from "@/pages/MemberManagement/MemberList/Settings/Add/Step1.vue"
  import Step2Comp from "@/pages/MemberManagement/MemberList/Settings/Add/Step2.vue"
  import Step3Comp from "@/pages/MemberManagement/MemberList/Settings/Add/Step3.vue"

  // 步驟標頭
  const stepLabelsI18nKey = ["step_label.add_new_member", "step_label.member_tag", "step_label.finish"]

  // 步驟概述
  const stepTipsI18nKey = [
    "step_tip.member_information_settings",
    "step_tip.check_the_membership_tab",
    "step_tip.added_successfully"
  ]
</script>

<style lang="scss" scoped>
  .addWrapper {
    .add_card {
      width: 570px;
      margin: 0 auto;
    }

    /*輸入框相關*/
    ::v-deep(.q-field--outlined .q-field__control) {
      border-radius: 7px;
      height: 36px;
    }

    ::v-deep(.q-field--outlined .q-field__control:before) {
      border: 1px solid rgba(0, 0, 0, 0.24) !important;
      transition: border-color 0.36s cubic-bezier(0.4, 0, 0.2, 1) !important;
    }

    ::v-deep(.q-field--outlined .q-field__control:hover:before) {
      border: 1px solid rgba(0, 0, 0, 0.24);
      box-shadow: unset;
    }

    ::v-deep(.q-field--disabled .q-field__control) {
      background-color: rgba(194, 194, 202, 0.3);
    }

    /*下拉*/
    ::v-deep(.q-field--auto-height .q-field__native) {
      min-height: auto;
    }

    ::v-deep(.q-field--auto-height .q-field__control) {
      min-height: auto;
    }

    ::v-deep(.q-field__marginal) {
      height: auto;
    }
  }
</style>
