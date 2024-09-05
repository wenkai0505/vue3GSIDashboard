<template>
  Home Add
  {{ cmsDetail }}
  <q-btn :to="{ name: 'CmsHomeList' }">go list</q-btn>
  <div>{{ isEditMode }}</div>
</template>

<script lang="ts" setup>
  import { ref, computed, onMounted, reactive } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useCms } from "src/composables/useCms"
  import { CMS_TYPE } from "src/utils/constants"

  const route = useRoute()
  const { cmsDetail, handleGetCmsDetail } = useCms()
  const cmsId = computed(() => Number(route.params.id) || 0)

  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.includes("Edit")
  })

  onMounted(() => {
    console.log("cmsId", cmsId.value)
    if (isEditMode.value && cmsId.value) {
      handleGetCmsDetail(cmsId.value)
    }
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
</style>
