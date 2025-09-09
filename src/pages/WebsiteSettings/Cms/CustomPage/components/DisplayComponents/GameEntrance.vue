<template>
  <div>entrance : {{ props.entrance }}</div>
</template>

<script setup lang="ts">
  import { PropType, defineProps } from "vue"
  import { useImage } from "src/hook/useImage"
  import { CMS_PAGE_COMPONENT_TYPE } from "src/utils/constants"
  import type * as Request from "src/api/request.type"

  const props = defineProps({
    entrance: {
      type: Object as PropType<Request.CmsEntranceItem> | null,
      required: true,
      default: () => {
        return null
      }
    }
  })

  const { cmsCustomPage } = useImage()
</script>

<style scoped lang="scss">
  .custom-image-wrapper {
    @apply grid gap-4;
  }
</style>
