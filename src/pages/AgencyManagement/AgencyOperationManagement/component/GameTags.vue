<template>
  <q-card-section class="q-pb-xs">
    <SelectAllOptionGroup
      openSelectIcon
      :parentValue="form.sport"
      :group-options="sportTags"
      @update:parentValue="handleSportTags"
      :itemButtonStyle="itemButtonStyle"
      :hideSelectAll="!hideSelectAll"
      :showSelecAllNextToTitle="showSelecAllNextToTitle"
    />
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
    },
    hideSelectAll: {
      type: Boolean,
      required: false,
      default: false
    },
    showSelecAllNextToTitle: {
      type: Boolean,
      required: false,
      default: false
    }
  })
  const form = ref({
    sport: [] as number[]
  })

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

  const handleSportTags = (value: number[]) => {
    form.value.sport = value
  }
</script>

<style lang="scss" scoped></style>
