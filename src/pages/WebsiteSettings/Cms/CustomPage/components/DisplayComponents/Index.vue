<template>
  <template v-if="props.entrance.type === CMS_PAGE_COMPONENT_TYPE.Enums.TEXT">
    <DisplayComponentText :entrance="props.entrance" />
  </template>
  <template v-else>
    {{ entrance }}
  </template>
</template>

<script setup lang="ts">
  import { PropType, defineProps } from "vue"
  import type * as Request from "src/api/request.type"
  import { CMS_PAGE_COMPONENT_TYPE } from "src/utils/constants"
  import DisplayComponentText from "./Text.vue"

  const props = defineProps({
    entrance: {
      type: Object as PropType<Request.CmsEntranceItem> | null,
      required: true,
      default: () => {
        return null
      }
    }
  })
</script>

<style scoped lang="scss"></style>
