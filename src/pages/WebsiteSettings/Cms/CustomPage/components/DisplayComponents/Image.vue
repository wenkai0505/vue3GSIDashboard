<template>
  <div
    class="custom-image-wrapper"
    :style="{ 'grid-template-columns': `repeat(${props.entrance.payload.row_show}, 1fr)` }"
  >
    <q-img
      v-for="(item, index) in props.entrance.payload.nested_entrance"
      :name="index"
      :src="item.img ? item.img : handleDefaultImage(item)"
    ></q-img>
  </div>
</template>

<script setup lang="ts">
  import { PropType, defineProps } from "vue"
  import { useImage } from "src/hook/useImage"
  import { useQueryStore } from "src/stores/queryStore"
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

  const { cmsCustomPage, getGamePublicImg } = useImage()
  const queryStore = useQueryStore()

  const handleDefaultImage = (item: Request.CmsEntranceItem) => {
    if (item.payload.game_type && item.payload.product_code && item.payload.game_code) {
      const gameTypeString = queryStore.gameTypeIdMap[item.payload.game_type || 1]
      const integrationId = (item.payload.product_integration_id || 1) as number
      return getGamePublicImg(integrationId, gameTypeString, item.payload.product_code, item.payload.game_code)
    }

    return cmsCustomPage(CMS_PAGE_COMPONENT_TYPE.ImageName[CMS_PAGE_COMPONENT_TYPE.Enums.IMAGE])
  }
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
