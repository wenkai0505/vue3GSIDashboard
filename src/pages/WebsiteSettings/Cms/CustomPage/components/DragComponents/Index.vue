<template>
  <div class="page-component-item">
    <div class="page-component-item-label">
      {{ $t(CMS_PAGE_COMPONENT_TYPE.I18nKeys[props.id]) }}
    </div>
    <div class="page-component-item-content">
      <template v-if="CMS_PAGE_COMPONENT_TYPE.ImageName[props.id]">
        <q-img :src="cmsCustomPage(CMS_PAGE_COMPONENT_TYPE.ImageName[props.id])"></q-img>
      </template>
      <template v-else-if="CMS_PAGE_COMPONENT_TYPE.Label[props.id]">
        <div class="mx-5 text-lg font-medium">{{ $t(CMS_PAGE_COMPONENT_TYPE.Label[props.id]) }}</div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { defineProps } from "vue"
  import { useImage } from "src/hook/useImage"
  import { CMS_PAGE_COMPONENT_TYPE } from "src/utils/constants"

  const props = defineProps<{ id: CMS_PAGE_COMPONENT_TYPE.Enums }>()
  const { cmsCustomPage } = useImage()
</script>

<style scoped lang="scss">
  .page-component-item {
    @apply cursor-pointer;
    .page-component-item-label {
      @apply text-xl font-medium;
    }
  }
</style>
