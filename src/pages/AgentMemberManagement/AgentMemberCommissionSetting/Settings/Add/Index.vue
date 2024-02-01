<template>
  <SubPage action-label-i18n-key="btn.add" />

  <q-card class="q-pa-md no-shadow bg-transparent editWrapper">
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
        <template #step4>
          <Step4Comp />
        </template>
        <template #step5>
          <DoneComp :success-func="SuccessFunc" />
        </template>
      </StepperComp>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useRouter } from "vue-router"
  import SubPage from "layouts/SubPage/Index.vue"
  import StepperComp from "@/components/stepper/Index.vue"
  import Step1Comp from "@/pages/AgentMemberManagement/AgentMemberCommissionSetting/Settings/Add/Step1.vue"
  import Step2Comp from "@/pages/AgentMemberManagement/AgentMemberCommissionSetting/Settings/Add/Step2.vue"
  import Step3Comp from "@/pages/AgentMemberManagement/AgentMemberCommissionSetting/Settings/Add/Step3.vue"
  import Step4Comp from "@/pages/AgentMemberManagement/AgentMemberCommissionSetting/Settings/Add/Step4.vue"
  import DoneComp from "@/components/stepper/Done.vue"
  const router = useRouter()

  // 步驟標頭
  const stepLabelsI18nKey = [
    "step_label.add_commission_group",
    "step_label.distribution_blocking_membership",
    "step_label.available_currency",
    "step_label.commission_ratio_setting",
    "step_label.finish"
  ]

  // 步驟概述
  const stepTipsI18nKey = [
    "step_tip.set_commission_settlement_rules",
    "step_tip.set_commission_distribution_rules_1",
    "step_tip.set_commission_distribution_rules_2",
    "step_tip.set_commission_rates_all_products",
    "step_tip.added_successfully"
  ]
  function SuccessFunc() {
    router.push({
      name: "AgentMemberCommissionSettingList"
    })
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  .add_card {
    width: 800px;
    margin: 0 auto;
  }
</style>
