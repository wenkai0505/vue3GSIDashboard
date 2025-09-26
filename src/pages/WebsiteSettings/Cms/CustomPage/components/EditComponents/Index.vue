<template>
  <component :is="componentMap[props.entrance.type as CMS_PAGE_COMPONENT_TYPE.Enums]" :entrance="props.entrance" />
</template>

<script setup lang="ts">
  import { PropType, defineProps } from "vue"
  import type * as Request from "src/api/request.type"
  import { CMS_PAGE_COMPONENT_TYPE } from "src/utils/constants"
  import EditComponentText from "./Text.vue"
  import EditComponentSlider from "./Slider.vue"
  import EditComponentImage from "./Image.vue"
  import EditComponentGameEntrance from "./GameEntrance.vue"

  const props = defineProps({
    entrance: {
      type: Object as PropType<Request.CmsEntranceItem> | null,
      required: true,
      default: () => {
        return null
      }
    }
  })

  const componentMap = {
    [CMS_PAGE_COMPONENT_TYPE.Enums.SLIDER]: EditComponentSlider,
    [CMS_PAGE_COMPONENT_TYPE.Enums.TEXT]: EditComponentText,
    [CMS_PAGE_COMPONENT_TYPE.Enums.IMAGE]: EditComponentImage,
    [CMS_PAGE_COMPONENT_TYPE.Enums.GAME_ENTRANCE]: EditComponentGameEntrance
  }
</script>

<style scoped lang="scss"></style>
