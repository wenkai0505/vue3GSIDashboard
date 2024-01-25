<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <!-- 綁定會員層級 -->
    <SelectAllOptionGroup
      :parentValue="form.memberLevelTags"
      :group-options="memberLevelTags"
      @update:parentValue="handelMemberLevelTags"
      :title="$t('edit_form.bind_membership_level')"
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

  const memberLevelTags = computed(() => [
    { label: t("membership_level.general_member"), value: 0 },
    { label: t("membership_level.bronze_vip"), value: 1 },
    { label: t("membership_level.silver_vip"), value: 2 },
    { label: t("membership_level.gold_vip"), value: 3 },
    { label: t("membership_level.platinum_vip"), value: 4 },
    { label: t("membership_level.diamond_vip"), value: 5 }
  ])

  const handelMemberLevelTags = (value: number[]) => {
    form.value.memberLevelTags = value
  }
</script>

<style lang="scss" scoped></style>
