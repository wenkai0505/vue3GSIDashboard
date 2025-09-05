<template>
  <div>edit slider</div>
  <q-card-section>
    <h3 class="text-subtitle1 text-weight-bold">{{ $t("cms.custom_entrance") }}</h3>
    <div class="row items-start entrance-row">
      <!-- 自訂入口卡片 -->
      <VueDraggableNext
        :list="props.entrance.payload.nested_entrance"
        :disabled="disabledDrag"
        class="drag-container row items-start q-gutter-md"
        item-key="id"
      >
        <div
          v-for="(subEntrance, subEntranceIndex) in props.entrance.payload.nested_entrance"
          :key="`entrance-${subEntranceIndex}`"
          class="card-entrance"
        >
          <!-- header -->
          <div class="entrance-header">
            <div class="row items-center">
              <img
                :src="btnSort()"
                alt="sort-button"
                @mouseenter="disabledDrag = false"
                @mouseleave="disabledDrag = true"
                @touchstart="disabledDrag = false"
                @touchend="disabledDrag = true"
              />
              <span class="text-weight-bold">{{ $t("table_header.order") }}{{ subEntranceIndex + 1 }}</span>
            </div>
            <img :src="btnTrash()" alt="delete-button" @click="removeEntrance(subEntranceIndex)" />
          </div>
          <!-- img -->
          <div class="row justify-center items-center">
            <PreviewImage
              :parentImage="subEntrance.img"
              :defaultImage="cmsIconUploadDefault()"
              :aspectRatio="'1/1'"
              :maxWidth="'10rem'"
              @update:modelValue="updateEntranceImgUrl($event, subEntrance)"
              @update:img-file="updateEntranceImgFile($event, subEntrance)"
            />
          </div>
          <EntranceLink v-model="subEntrance.type" :entrance="subEntrance" :mainEntranceType="props.entrance.type" />
          <div v-for="lang in Object.keys(subEntrance.lang)" :key="lang" class="entrance-title-row">
            <span>{{ LANGUAGE_TYPE.Abbreviation[lang as LANGUAGE_TYPE.Enums] }}</span>
            <q-input
              v-model="subEntrance.lang[lang as LANGUAGE_TYPE.Enums]"
              dense
              outlined
              class="cms-form-input"
              :placeholder="$t('common.please_enter_content')"
            ></q-input>
          </div>
        </div>
        <!-- 新增自訂入口 -->
        <div class="card-entrance add-container">
          <h4 class="add-title">{{ $t("cms.click_add_entrance") }}</h4>
          <img :src="btnAdd()" alt="add-button" class="add-img" @click="handleAddEntrance" />
        </div>
      </VueDraggableNext>
    </div>
  </q-card-section>
  <div>{{ props.entrance }}</div>
</template>

<script setup lang="ts">
  import { PropType, defineProps, computed, ref } from "vue"
  import { useImage } from "src/hook/useImage"
  import { useCms } from "src/composables/useCms"
  import { useS3Upload } from "src/composables/useS3Upload"
  import { CMS_TYPE, LANGUAGE_TYPE, CMS_ARRANGEMENT } from "src/utils/constants"
  import type * as Request from "src/api/request.type"
  import { VueDraggableNext } from "vue-draggable-next"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import EntranceLink from "src/pages/WebsiteSettings/Cms/component/EntranceLink.vue"

  const { initEntrance } = useCms()
  const { S3_STORAGE_CATEGORY, uploadSingleFile, uploadMultipleFiles } = useS3Upload()
  const { cmsIconUploadDefault, btnSort, btnTrash, btnAdd } = useImage()

  const props = defineProps({
    entrance: {
      type: Object as PropType<Request.CmsEntranceItem> | null,
      required: true,
      default: () => {
        return null
      }
    }
  })

  const disabledDrag = ref(true)

  const removeEntrance = (index: number) => {
    if (props.entrance.payload.nested_entrance) {
      props.entrance.payload.nested_entrance.splice(index, 1)
    }
  }

  const updateEntranceImgUrl = (value: string, item: Request.CmsEntranceItem) => {
    // TODO: 後端沒有轉圖片到s3, 需要自己轉
    item.img = value
    console.log("updateEntranceImgUrl", value)
  }
  const updateEntranceImgFile = async (file: File, item: Request.CmsEntranceItem) => {
    // TODO: 寫到previrw image 組件裡
    console.log("updateEntranceImgFile", file)
    if (file) {
      const { status, data, msg } = await uploadSingleFile({
        file: file,
        storage_category: S3_STORAGE_CATEGORY.Enums.cms
      })
      console.log(status, data, msg)
    }
  }

  const handleAddEntrance = () => {
    const entrance = initEntrance()
    props.entrance.payload.nested_entrance?.push(entrance)
  }
</script>

<style lang="scss" scoped>
  @import "../../../../../../css//_variable.sass";
  @import "../../../../../../css/cms.scss";
  @import "../../../../../../css/dragTable.scss";
</style>
