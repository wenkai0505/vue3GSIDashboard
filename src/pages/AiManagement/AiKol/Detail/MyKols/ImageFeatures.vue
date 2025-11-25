<template>
  <BasicSetting v-if="myKols.length" :list="myKols" :is-show-generate-post-btn="true" />
  <NoData v-else />
</template>

<script setup lang="ts">
  import { onMounted } from "vue"
  import { useAIKol } from "src/composables/useAIKol"
  import BasicSetting from "../components/BasicSetting.vue"
  import NoData from "../components/NoData.vue"

  const { myKols, getMyKols } = useAIKol()

  onMounted(() => {
    getMyKols()
  })
</script>
