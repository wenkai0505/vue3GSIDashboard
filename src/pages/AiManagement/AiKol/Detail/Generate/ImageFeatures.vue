<template>
  <div>ImageFeatures</div>
</template>

<script setup lang="ts">
  import { onMounted } from "vue"
  import { getKolsExamples } from "src/api/ai"
  onMounted(async () => {
    // You can add any setup logic here if needed in the future
    const response = await getKolsExamples()
    console.log("KOL Examples:", response)
  })
</script>

<style scoped lang="scss"></style>
