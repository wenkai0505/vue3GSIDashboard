<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <div class="row">
      <div class="col-4">
        <SelectAllOptionGroup
          :parentValue="form.casino"
          :group-options="casinoTags"
          @update:parentValue="handleCasinoTags"
          :selectAllLabel="$t('common.casino')"
          :itemButtonStyle="itemButtonStyle"
        />
      </div>
      <div class="col-4">
        <SelectAllOptionGroup
          :parentValue="form.slot"
          :group-options="slotTags"
          @update:parentValue="handleSlotTags"
          :selectAllLabel="$t('common.slot')"
          :itemButtonStyle="itemButtonStyle"
        />
      </div>
      <div class="col-4">
        <SelectAllOptionGroup
          :parentValue="form.sport"
          :group-options="sportTags"
          @update:parentValue="handleSportTags"
          :selectAllLabel="$t('common.sport')"
          :itemButtonStyle="itemButtonStyle"
        />
      </div>
    </div>
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, ref } from "vue"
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
  const form = ref({
    casino: [] as number[],
    slot: [] as number[],
    sport: [] as number[]
  })
  const { t } = useI18n()
  const casinoTags = computed(() => [
    { label: "WOW", value: 0 },
    { label: "Pragmatic Play", value: 1 },
    { label: "PocketGame Soft", value: 2 },
    { label: "Microgaming", value: 3 },
    { label: "CQ9 Gaming", value: 4 },
    { label: "Asia Gaming", value: 5 }
  ])

  const slotTags = computed(() => [
    { label: "WOW", value: 0 },
    { label: "Pragmatic Play", value: 1 },
    { label: "PocketGame Soft", value: 2 },
    { label: "Microgaming", value: 3 },
    { label: "CQ9 Gaming", value: 4 },
    { label: "Asia Gaming", value: 5 }
  ])
  const sportTags = computed(() => [
    { label: "WOW", value: 0 },
    { label: "Pragmatic Play", value: 1 },
    { label: "PocketGame Soft", value: 2 },
    { label: "Microgaming", value: 3 },
    { label: "CQ9 Gaming", value: 4 },
    { label: "Asia Gaming", value: 5 }
  ])

  const handleCasinoTags = (value: number[]) => {
    form.value.casino = value
  }

  const handleSlotTags = (value: number[]) => {
    form.value.slot = value
  }

  const handleSportTags = (value: number[]) => {
    form.value.sport = value
  }
</script>

<style lang="scss" scoped></style>
