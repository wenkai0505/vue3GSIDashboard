<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <!-- 入款方式 -->
    <SelectAllOptionGroup
      :parentValue="form.bankCardTags"
      :group-options="bankCardTags"
      @update:parentValue="handelBankCardTags"
      :selectAllLabel="$t('table_header.bank_card')"
      :title="$t('edit_form.deposit_method')"
      :itemButtonStyle="itemButtonStyle"
    />
    <SelectAllOptionGroup
      :parentValue="form.electronicWallet"
      :group-options="electronicWalletTags"
      @update:parentValue="handelElectronicWalletTags"
      :selectAllLabel="$t('table_header.electronic_wallet')"
      :itemButtonStyle="itemButtonStyle"
    />
    <SelectAllOptionGroup
      :parentValue="form.thirdPayment"
      :group-options="thirdPaymentTags"
      @update:parentValue="handelThirdPaymentTags"
      :selectAllLabel="$t('table_header.third_party_payment')"
      :itemButtonStyle="itemButtonStyle"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed } from "vue"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { storeToRefs } from "pinia"
  import { useI18n } from "vue-i18n"
  import { EVENT_TYPE } from "@/utils/constants"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const props = defineProps({
    itemButtonStyle: {
      type: Boolean,
      required: false,
      default: false
    }
  })
  const { t } = useI18n()
  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

  const bankCardTags = computed(() => [
    { label: t("bank_card.farmers"), value: 0 },
    { label: t("bank_card.hsbc"), value: 1 },
    { label: t("bank_card.mega"), value: 2 },
    { label: t("bank_card.tcb"), value: 3 },
    { label: t("bank_card.rakuten"), value: 4 },
    { label: t("bank_card.international"), value: 5 }
  ])
  const electronicWalletTags = computed(() => [
    { label: t("electronic_wallet.gc"), value: 0 },
    { label: t("electronic_wallet.btc"), value: 1 },
    { label: t("electronic_wallet.go"), value: 2 },
    { label: t("electronic_wallet.alipay"), value: 3 },
    { label: t("electronic_wallet.line"), value: 4 },
    { label: t("electronic_wallet.tg"), value: 5 },
    { label: t("electronic_wallet.ul"), value: 6 }
  ])
  const thirdPaymentTags = computed(() => [
    { label: "GC PAY", value: 0 },
    { label: "BTC PAY", value: 1 },
    { label: "GO PAY", value: 2 },
    { label: "A+ PAY", value: 3 },
    { label: "LINE PAY", value: 4 },
    { label: "TG PAY", value: 5 },
    { label: "U PAY", value: 6 }
  ])

  const handelBankCardTags = (value: number[]) => {
    form.value.bankCardTags = value
  }
  const handelElectronicWalletTags = (value: number[]) => {
    form.value.electronicWallet = value
  }
  const handelThirdPaymentTags = (value: number[]) => {
    form.value.thirdPayment = value
  }
</script>

<style lang="scss" scoped></style>
