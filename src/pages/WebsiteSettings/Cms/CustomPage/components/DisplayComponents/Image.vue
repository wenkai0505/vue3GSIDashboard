<template>
  <div
    class="custom-image-wrapper"
    :style="{ 'grid-template-columns': `repeat(${props.entrance.payload.row_show}, 1fr)` }"
  >
    <q-img
      v-for="(item, index) in props.entrance.payload.nested_entrance"
      :name="index"
      :src="item.img ? item.img : cmsCustomPage(CMS_PAGE_COMPONENT_TYPE.ImageName[CMS_PAGE_COMPONENT_TYPE.Enums.IMAGE])"
    ></q-img>
  </div>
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
    @apply grid gap-4 cursor-pointer;

    .q-img {
      border-radius: 0.625rem;
      box-shadow: 0px 0px 16px 0px #0000001a;
    }
  }
</style>
