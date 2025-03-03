<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPage action-label-i18n-key="btn.add" />
  </div>

  <q-card class="q-pa-md no-shadow bg-transparent addWrapper">
    <q-card-section class="add-container">
      <StepperComp
        v-if="promotionItem.type === EVENT_TYPE.Enums.DepositBonus"
        :step-labels-i18n-key="stepLabels"
        :step-tips-i18n-key="stepTips"
      >
        <template #step1>
          <StepEventInfo />
        </template>
        <template #step2>
          <StepTags />
        </template>
        <template #step3>
          <StepCurrency />
        </template>
        <template #step4>
          <StepPromotionAmount />
        </template>
        <template #step5>
          <DoneComp :success-func="SuccessFunc" :show-prev="false" />
        </template>
      </StepperComp>

      <StepperComp
        v-if="promotionItem.type === EVENT_TYPE.Enums.BetBonus"
        :step-labels-i18n-key="stepLabels"
        :step-tips-i18n-key="stepTips"
      >
        <template #step1>
          <StepEventInfo />
        </template>
        <template #step2>
          <StepTags />
        </template>
        <!-- TODO: 有效投注門檻及獎金、產品設定-->
        <template #step3>
          <StepPromotionAmount />
        </template>
        <template #step4><StepProduct /></template>
        <template #step5>
          <DoneComp :success-func="SuccessFunc" :show-prev="false" />
        </template>
      </StepperComp>

      <StepperComp
        v-if="
          promotionItem.type === EVENT_TYPE.Enums.RegisterBonus ||
          promotionItem.type === EVENT_TYPE.Enums.CustomizeBonus
        "
        :step-labels-i18n-key="stepLabels"
        :step-tips-i18n-key="stepTips"
      >
        <template #step1>
          <StepEventInfo />
        </template>
        <template #step2>
          <DoneComp :success-func="SuccessFunc" :show-prev="false" />
        </template>
      </StepperComp>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { computed } from "vue"
  import { useRouter } from "vue-router"
  import { useCollaborationStore } from "@/stores/collaborationStore"
  import { EVENT_TYPE } from "@/utils/constants"
  import SubPage from "layouts/SubPage/Index.vue"
  import StepperComp from "@/components/stepper/Index.vue"
  import StepEventInfo from "./StepEventInfo.vue"
  import StepTags from "./StepTags.vue"
  import StepCurrency from "./StepCurrency.vue"
  import StepPromotionAmount from "./StepPromotionAmount.vue"
  import StepProduct from "./StepProduct.vue"

  import DoneComp from "@/components/stepper/Done.vue"

  const router = useRouter()
  const collaborationStore = useCollaborationStore()
  const { promotionItem } = collaborationStore

  const stepLabels = computed(() => {
    return [
      "step_label.add_promotion",
      "step_label.block_tag_member_level",
      "step_label.currency_deposit_method",
      "step_label.amount_setting",
      "step_label.finish"
    ]
  })

  const stepTips = computed(() => {
    return [
      "step_tip.set_promotion_info",
      "step_tip.set_block_tag_member_level",
      "step_tip.set_betting_thresholds_and_bonuses",
      "step_tip.set_product_setting",
      "step_tip.added_successfully"
    ]
  })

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
