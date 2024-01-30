<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <!-- 入款方式 -->
    <SelectAllOptionGroup
      :parentValue="form.bankCardTags"
      :group-options="slotTags"
      @update:parentValue="handleSlotTags"
      :selectAllLabel="$t('common.slot')"
      :itemButtonStyle="itemButtonStyle"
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

  const slotTags = computed(() => [
    { label: "WOW", value: 0 },
    { label: "Pragmatic Play", value: 1 },
    { label: "PocketGame Soft", value: 2 },
    { label: "Microgaming", value: 3 },
    { label: "CQ9 Gaming", value: 4 },
    { label: "Asia Gaming", value: 5 }
  ])


  const handleSlotTags = (value: number[]) => {
    form.value.slotTags = value
  }
</script>

<style lang="scss" scoped></style>
