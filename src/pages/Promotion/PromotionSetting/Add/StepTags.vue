<template>
  <q-card class="no-shadow bg-transparent add_card">
    <BlockTags />
    <MemberLevelTags v-if="promotionItem.type === EVENT_TYPE.Enums.DepositBonus" />
    <q-card-section align="center" class="q-mt-xl">
      <q-btn class="q-px-xl" color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { usePromotionStore } from "@/stores/promotionStore"
  import { EVENT_TYPE } from "@/utils/constants"
  import { useStepper } from "@/hook/useStepper"
  import BlockTags from "@/pages/Promotion/PromotionSetting/component/BlockTags.vue"
  import MemberLevelTags from "@/pages/Promotion/PromotionSetting/component/MemberLevelTags.vue"

  const promotionStore = usePromotionStore()
  const { promotionItem } = promotionStore
  const { nextPrevStep } = useStepper()

  function onSubmit() {
    nextPrevStep(true)
  }
</script>
