<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPage action-label-i18n-key="btn.add" />
  </div>

  <q-card class="q-pa-md no-shadow bg-transparent addWrapper">
    <q-card-section class="add-container">
      <StepperComp
        v-if="store.promotionItem.type === EVENT_TYPE.Enums.DepositBonus"
        :step-labels-i18n-key="stepLabelsI18nKeyDepositBonus"
        :step-tips-i18n-key="stepTipsI18nKeyDepositBonus"
      >
        <template #step1>
          <Step1Comp />
        </template>
        <template v-slot="step2">
          <Step2Comp />
        </template>
        <template #step3>
          <Step3Comp />
        </template>
        <template #step4>
          <Step4Comp />
        </template>
        <template #step5>
          <DoneComp :success-func="SuccessFunc" :show-prev="false" />
        </template>
      </StepperComp>
      <StepperComp
        v-else
        :step-labels-i18n-key="stepLabelsI18nKeyCustomizeBonus"
        :step-tips-i18n-key="stepTipsI18nKeyCustomizeBonus"
      >
        <template #step1>
          <Step1Comp />
        </template>
        <template #step2>
          <DoneComp :success-func="SuccessFunc" :show-prev="false" />
        </template>
      </StepperComp>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useRouter } from "vue-router"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { EVENT_TYPE } from "@/utils/constants"
  import SubPage from "layouts/SubPage/Index.vue"
  import StepperComp from "@/components/stepper/Index.vue"
  import Step1Comp from "./Step1.vue"
  import Step2Comp from "./Step2.vue"
  import Step3Comp from "./Step3.vue"
  import Step4Comp from "./Step4.vue"
  import DoneComp from "@/components/stepper/Done.vue"

  const router = useRouter()
  const store = usePromotionStore()

  // computed 區分event type
  // 步驟標頭
  const stepLabelsI18nKeyDepositBonus = [
    "step_label.add_promotion",
    "step_label.block_tag_member_level",
    "step_label.currency_deposit_method",
    "step_label.amount_setting",
    "step_label.finish"
  ]
  const stepLabelsI18nKeyCustomizeBonus = ["step_label.add_promotion", "step_label.finish"]
  // 步驟概述
  const stepTipsI18nKeyDepositBonus = [
    "step_tip.set_promotion_info",
    "step_tip.set_block_tag_member_level",
    "step_tip.set_currency_deposit_method",
    "step_tip.set_amount_setting",
    "step_tip.added_successfully"
  ]
  const stepTipsI18nKeyCustomizeBonus = ["step_tip.set_promotion_info", "step_tip.added_successfully"]

  function SuccessFunc() {
    router.push({
      name: "PromotionSettingList"
    })
  }
</script>

<style lang="scss" scoped>
  .addWrapper {
    .add-container {
      margin: 0 auto;
      width: 90%;
    }
  }
</style>
