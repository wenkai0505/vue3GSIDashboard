<template>
  <q-card class="no-shadow bg-transparent add_card" style="width: 1080px">
    <q-card-section class="q-pb-xs">
      <!-- 綁定會員層級 -->
      <SelectAllOptionGroup
        :parent-value="form.memberLevelTags"
        :group-options="memberLevelTags"
        :title="$t('edit_form.bind_membership_level')"
        @update:parentValue="handelMemberLevelTags"
      />
    </q-card-section>
    <q-card-section class="q-pb-xs">
      <!-- 阻擋派發標籤 -->
      <SelectAllOptionGroup
        :parent-value="form.blockDepositTags"
        :group-options="depositTags"
        :select-all-label="$t('member_tag_type.deposit')"
        :title="$t('edit_form.block_dispatch_tag_title')"
        @update:parentValue="handelBlockDepositTags"
      />
      <SelectAllOptionGroup
        :parent-value="form.blockWithdrawalTags"
        :group-options="withdrawalTags"
        :select-all-label="$t('member_tag_type.withdraw')"
        @update:parentValue="handelBlockWithDrawalTags"
      />
      <SelectAllOptionGroup
        :parent-value="form.blockPromotionTags"
        :group-options="promotionTags"
        :select-all-label="$t('member_tag_type.promotion')"
        @update:parentValue="handelBlockPromotionTags"
      />
    </q-card-section>

    <q-card-section align="center">
      <q-btn color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, computed } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import { useI18n } from "vue-i18n"

  const { nextPrevStep } = useStepper()
  const { t } = useI18n()

  const form = reactive({
    blockDepositTags: [],
    blockWithdrawalTags: [],
    blockPromotionTags: [],
    memberLevelTags: [],
    currency: []
  })
  const depositTags = computed(() => [
    { label: t("block_dispatch_tag.deposit_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.deposit_prohibited_apay"), value: 1 },
    { label: t("block_dispatch_tag.deposit_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.deposit_prohibited_help2"), value: 3 }
  ])

  const withdrawalTags = computed(() => [
    { label: t("block_dispatch_tag.withdrawal_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_bank_card"), value: 1 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_help2"), value: 3 }
  ])
  const promotionTags = computed(() => [
    { label: t("block_dispatch_tag.distribution_prohibited_rebate"), value: 0 },
    { label: t("block_dispatch_tag.distribution_prohibited_referral"), value: 1 },
    { label: t("block_dispatch_tag.distribution_prohibited_promotions"), value: 2 },
    { label: t("block_dispatch_tag.distribution_prohibited_vip_upgrade"), value: 3 },
    { label: t("block_dispatch_tag.distribution_prohibited_relief_funds"), value: 4 }
  ])
  const memberLevelTags = computed(() => [
    { label: t("membership_level.general_member"), value: 0 },
    { label: t("membership_level.bronze_vip"), value: 1 },
    { label: t("membership_level.silver_vip"), value: 2 },
    { label: t("membership_level.gold_vip"), value: 3 },
    { label: t("membership_level.platinum_vip"), value: 4 },
    { label: t("membership_level.diamond_vip"), value: 5 }
  ])

  const handelMemberLevelTags = (value: []) => {
    form.memberLevelTags = value
  }

  const handelBlockDepositTags = (value: []) => {
    form.blockDepositTags = value
  }
  const handelBlockWithDrawalTags = (value: []) => {
    form.blockWithdrawalTags = value
  }
  const handelBlockPromotionTags = (value: []) => {
    form.blockPromotionTags = value
  }
  onMounted(() => {})

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>
