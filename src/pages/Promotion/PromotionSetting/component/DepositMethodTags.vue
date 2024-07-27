<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <!-- 入款方式 -->
    <SelectAllOptionGroup
      v-if="bankCardTags.length"
      :parentValue="form.bankCardTags"
      :group-options="bankCardTags"
      @update:parentValue="handelBankCardTags"
      :selectAllLabel="$t('table_header.bank_card')"
      :title="$t('edit_form.deposit_method')"
      :itemButtonStyle="itemButtonStyle"
    />
    <SelectAllOptionGroup
      v-if="electronicWalletTags.length"
      :parentValue="form.electronicWallet"
      :group-options="electronicWalletTags"
      @update:parentValue="handelElectronicWalletTags"
      :selectAllLabel="$t('table_header.electronic_wallet')"
      :itemButtonStyle="itemButtonStyle"
    />
    <!-- <SelectAllOptionGroup
      :parentValue="form.thirdPayment"
      :group-options="thirdPaymentTags"
      @update:parentValue="handelThirdPaymentTags"
      :selectAllLabel="$t('table_header.third_party_payment')"
      :itemButtonStyle="itemButtonStyle"
    /> -->
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, watch, ref } from "vue"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { storeToRefs } from "pinia"
  import { useI18n } from "vue-i18n"
  import { EVENT_TYPE, FUND_METHOD_TYPE } from "@/utils/constants"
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

  const mapFilteredGatewayList = (type: number) => {
    return (form.value.filteredGatewayList || [])
      .filter((item) => item.type === type)
      .map((item) => ({
        label: item.name,
        value: item.id
      }))
  }

  const bankCardTags = computed(() => mapFilteredGatewayList(FUND_METHOD_TYPE.Enums.MoneyTransfer))

  const electronicWalletTags = computed(() => mapFilteredGatewayList(FUND_METHOD_TYPE.Enums.ElectronicWallet))

  const handelBankCardTags = (value: number[]) => {
    form.value.bankCardTags = value
  }

  const handelElectronicWalletTags = (value: number[]) => {
    form.value.electronicWallet = value
  }
</script>

<style lang="scss" scoped></style>
