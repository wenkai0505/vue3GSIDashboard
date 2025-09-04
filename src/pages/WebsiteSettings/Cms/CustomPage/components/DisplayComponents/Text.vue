<template>
  <div v-if="pageContent" v-html="pageContent" class="custom-text-wrapper"></div>
  <div v-else class="cursor-pointer">{{ $t("cms.title_text") }}</div>
</template>

<script setup lang="ts">
  import { PropType, defineProps, computed } from "vue"
  import { useCms } from "src/composables/useCms"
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

  const { parsePage } = useCms()

  const pageContent = computed(() => {
    const page = parsePage(props.entrance.payload.page)

    if (page) return page.content

    return ""
  })
</script>

<style scoped lang="scss">
  .custom-text-wrapper {
    cursor: pointer;

    :deep(a) {
      pointer-events: none;
      cursor: default;
    }
  }
</style>
