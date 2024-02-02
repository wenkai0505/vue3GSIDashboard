<template>
  <q-card-section class="q-pb-xs">
    <div class="row">
      <div class="col-4">
        <SelectAllOptionGroup
          openSelectIcon
          :parentValue="form.casino"
          :group-options="casinoTags"
          @update:parentValue="handleCasinoTags"
          :selectAllLabel="$t('common.casino')"
          :itemButtonStyle="itemButtonStyle"
        />
      </div>
      <div class="col-4">
        <SelectAllOptionGroup
          openSelectIcon
          :parentValue="form.slot"
          :group-options="slotTags"
          @update:parentValue="handleSlotTags"
          :selectAllLabel="$t('common.slot')"
          :itemButtonStyle="itemButtonStyle"
        />
      </div>
      <div class="col-4">
        <SelectAllOptionGroup
          openSelectIcon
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
  const casinoTags = computed(() => [
    {
      label: "WOW",
      value: 0,
      iconLink: new URL("./../../../../assets/svg/game_wow.svg", import.meta.url)
    },
    { label: "PP", value: 1, iconLink: new URL("./../../../../assets/svg/game_pp.svg", import.meta.url) },
    { label: "PG", value: 2, iconLink: new URL("./../../../../assets/svg/game_pg.svg", import.meta.url) },
    { label: "TP", value: 3, iconLink: new URL("./../../../../assets/svg/game_tp.svg", import.meta.url) },
    { label: "JDB", value: 4, iconLink: new URL("./../../../../assets/svg/game_jdb.svg", import.meta.url) },
    { label: "MG", value: 5, iconLink: new URL("./../../../../assets/svg/game_mg.svg", import.meta.url) },
    { label: "CQ9", value: 6, iconLink: new URL("./../../../../assets/svg/game_cq9.svg", import.meta.url) },
    { label: "BNG", value: 7, iconLink: new URL("./../../../../assets/svg/game_bng.svg", import.meta.url) },
    { label: "AG", value: 8, iconLink: new URL("./../../../../assets/svg/game_ag.svg", import.meta.url) },
    { label: "BBIN", value: 9, iconLink: new URL("./../../../../assets/svg/game_bbin.svg", import.meta.url) }
  ])

  const slotTags = computed(() => [
    {
      label: "WOW",
      value: 0,
      iconLink: new URL("./../../../../assets/svg/game_wow.svg", import.meta.url)
    },
    { label: "PP", value: 1, iconLink: new URL("./../../../../assets/svg/game_pp.svg", import.meta.url) },
    { label: "PG", value: 2, iconLink: new URL("./../../../../assets/svg/game_pg.svg", import.meta.url) },
    { label: "TP", value: 3, iconLink: new URL("./../../../../assets/svg/game_tp.svg", import.meta.url) },
    { label: "JDB", value: 4, iconLink: new URL("./../../../../assets/svg/game_jdb.svg", import.meta.url) },
    { label: "MG", value: 5, iconLink: new URL("./../../../../assets/svg/game_mg.svg", import.meta.url) },
    { label: "CQ9", value: 6, iconLink: new URL("./../../../../assets/svg/game_cq9.svg", import.meta.url) },
    { label: "BNG", value: 7, iconLink: new URL("./../../../../assets/svg/game_bng.svg", import.meta.url) },
    { label: "AG", value: 8, iconLink: new URL("./../../../../assets/svg/game_ag.svg", import.meta.url) },
    { label: "BBIN", value: 9, iconLink: new URL("./../../../../assets/svg/game_bbin.svg", import.meta.url) }
  ])
  const sportTags = computed(() => [
    {
      label: "WOW",
      value: 0,
      iconLink: new URL("./../../../../assets/svg/game_wow.svg", import.meta.url)
    },
    { label: "PP", value: 1, iconLink: new URL("./../../../../assets/svg/game_pp.svg", import.meta.url) },
    { label: "PG", value: 2, iconLink: new URL("./../../../../assets/svg/game_pg.svg", import.meta.url) },
    { label: "TP", value: 3, iconLink: new URL("./../../../../assets/svg/game_tp.svg", import.meta.url) },
    { label: "JDB", value: 4, iconLink: new URL("./../../../../assets/svg/game_jdb.svg", import.meta.url) },
    { label: "MG", value: 5, iconLink: new URL("./../../../../assets/svg/game_mg.svg", import.meta.url) },
    { label: "CQ9", value: 6, iconLink: new URL("./../../../../assets/svg/game_cq9.svg", import.meta.url) },
    { label: "BNG", value: 7, iconLink: new URL("./../../../../assets/svg/game_bng.svg", import.meta.url) },
    { label: "AG", value: 8, iconLink: new URL("./../../../../assets/svg/game_ag.svg", import.meta.url) },
    { label: "BBIN", value: 9, iconLink: new URL("./../../../../assets/svg/game_bbin.svg", import.meta.url) }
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
