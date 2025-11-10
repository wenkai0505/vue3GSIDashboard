<template>
  <q-carousel
    v-if="props.entrance.payload.nested_entrance"
    animated
    v-model="slide"
    navigation
    infinite
    class="cursor-pointer"
  >
    <template v-slot:navigation-icon="{ active, btnProps, onClick }">
      <q-btn size="sm" :icon="btnProps.icon" color="white" flat round dense @click.stop="onClick" />
    </template>
    <q-carousel-slide
      v-for="(item, index) in props.entrance.payload.nested_entrance"
      :name="index"
      :img-src="
        item.img ? item.img : cmsCustomPage(CMS_PAGE_COMPONENT_TYPE.ImageName[CMS_PAGE_COMPONENT_TYPE.Enums.SLIDER])
      "
    />
  </q-carousel>
</template>

<script setup lang="ts">
  import { PropType, defineProps, ref, watch } from "vue"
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

  const slide = ref(0)

  watch(
    () => props.entrance.payload.nested_entrance,
    (newValue) => {
      if (newValue) {
        if (slide.value > newValue?.length - 1) {
          slide.value = 0
        }
      }
    },
    { immediate: true }
  )
</script>

<style scoped lang="scss">
  .q-carousel {
    height: 7.9375rem;
    box-shadow: 0px 0px 16px 0px #0000001a;
    border-radius: 10px;
    :deep(.q-carousel__slides-container) {
      height: auto;
      box-shadow: 0px 0px 16px 0px #0000001a;
      .q-carousel__slide {
        height: 7.9375rem;
      }
    }

    :deep(.q-carousel__control) {
      bottom: 0;

      .q-carousel__navigation-inner {
        .q-btn {
          font-size: 8px !important;
          margin-bottom: 0;
          color: #e5e5e5 !important;
        }
      }
    }
  }
</style>
