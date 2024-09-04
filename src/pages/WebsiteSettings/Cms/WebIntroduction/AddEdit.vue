<template>
  WebIntroduction Add
  <q-btn :to="{ name: 'CmsWebIntroductionList' }">go list</q-btn>
  <div>{{ isEditMode }}</div>
</template>

<script lang="ts" setup>
  import { ref, computed, onMounted, reactive } from "vue"
  import { useRoute, useRouter } from "vue-router"

  const route = useRoute()

  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.includes("Edit")
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
</style>
