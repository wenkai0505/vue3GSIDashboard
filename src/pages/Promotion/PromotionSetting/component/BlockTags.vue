<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <!-- 阻擋派發標籤 -->
    <SelectAllOptionGroup
      :parentValue="form.blockDepositTags"
      :group-options="depositTags"
      @update:parentValue="handelBlockDepositTags"
      :selectAllLabel="$t('member_tag_type.deposit')"
      :title="$t('edit_form.block_dispatch_tag_title')"
    />
    <SelectAllOptionGroup
      :parentValue="form.blockWithdrawalTags"
      :group-options="withdrawalTags"
      @update:parentValue="handelBlockWithDrawalTags"
      :selectAllLabel="$t('member_tag_type.withdraw')"
    />
    <SelectAllOptionGroup
      :parentValue="form.blockPromotionTags"
      :group-options="promotionTags"
      @update:parentValue="handelBlockPromotionTags"
      :selectAllLabel="$t('member_tag_type.promotion')"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed } from "vue"
  import { usePromotionStore } from "@/stores"
  import { storeToRefs } from "pinia"
  import { useI18n } from "vue-i18n"
  import { EVENT_TYPE } from "@/utils/constants"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const { t } = useI18n()
  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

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

  const handelBlockDepositTags = (value: number[]) => {
    form.value.blockDepositTags = value
  }
  const handelBlockWithDrawalTags = (value: number[]) => {
    form.value.blockWithdrawalTags = value
  }
  const handelBlockPromotionTags = (value: number[]) => {
    form.value.blockPromotionTags = value
  }
</script>

<style lang="scss" scoped></style>
