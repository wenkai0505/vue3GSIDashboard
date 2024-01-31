<template>
  <div class="q-pa-md">
    <q-card>
      <q-card-section>
        <div class="text-h5 text-bold text-dark">{{ $t("common.template_selection") }}</div>
      </q-card-section>
      <q-card-section>
        <q-carousel
          v-model="swiper"
          class="template-carousel"
          transition-prev="slide-right"
          transition-next="slide-left"
          swipeable
          animated
          control-color="primary"
          padding
          arrows
          infinite
          height="120px"
        >
          <!-- Outer loop for q-carousel-slide -->
          <q-carousel-slide
            v-for="(chunk, chunkIndex) in chunkedPictures"
            :key="chunkIndex"
            :name="chunkIndex"
            class="column no-wrap"
          >
            <div class="row fit justify-start items-center q-gutter-xs q-col-gutter no-wrap">
              <!-- Inner loop for images within each q-carousel-slide -->
              <div v-for="(picture, pictureIndex) in chunk" :key="pictureIndex" class="template-img-container">
                <!-- TODO: 套用中、選定、hover  -->
                <q-img
                  class="template-img"
                  :class="{ active: picture.id === tempImage?.id }"
                  :src="picture.imgUrl"
                  height="90px"
                  width="90px"
                  @click="viewTemplate(picture)"
                ></q-img>
                <div class="q-mt-sm text-center">
                  {{ $t("common.template") + " " + picture.name }}
                </div>
                <div v-if="picture.id === setImageId" class="set-img-container">
                  <img src="~assets/images/common/icon-check.png" alt="" />
                </div>
              </div>
            </div>
          </q-carousel-slide>
        </q-carousel>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section align="center">
        <q-btn-toggle
          v-model="platform"
          toggle-color="primary"
          :options="[
            { label: $t('common.desktop'), value: 'desktop' },
            { label: $t('common.mobile'), value: 'mobile' }
          ]"
        />
      </q-card-section>
      <q-card-section class="content" :class="platform">
        <q-img :src="tempImage?.imgUrl"></q-img>
        <div class="mask">
          <img class="mask-magnifier" src="~assets/images/common/icon-magnifier.png" alt="" @click="fullscreenImage" />
        </div>
      </q-card-section>
      <q-card-section align="center">
        <q-btn class="q-px-xl" color="primary" outline>{{ $t("btn.cancel") }}</q-btn>
        <q-btn class="q-px-xl q-ml-md" color="primary" @click="onApply">{{ $t("btn.apply") }}</q-btn>
      </q-card-section>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import template1 from "@/assets/images/template/template1.png"
  import template2 from "@/assets/images/template/template2.png"
  import template3 from "@/assets/images/template/template3.png"

  type imageObj = {
    id: number
    name: number
    imgUrl: string
  }

  const { t } = useI18n()

  const swiper = ref(0)
  const setImageId = ref(1)
  const tempImage = ref<imageObj>({
    id: 1,
    name: 1,
    imgUrl: template3
  })

  const platform = ref("desktop")

  const chunkedPictures = computed(() => {
    const chunkSize = 13
    const totalPictures = 30
    const result = []
    let tempArray = []

    for (let i = 1; i <= totalPictures; i++) {
      let imgUrl = template3
      if (platform.value === "desktop") {
        imgUrl = i % 2 === 0 ? template1 : template2
      }
      const picture = reactive<imageObj>({
        id: i,
        name: i,
        imgUrl
      })
      if (tempArray.length === chunkSize) {
        result.push([...tempArray])
        tempArray = []
      }
      tempArray.push(picture)
      if (i === totalPictures) {
        result.push([...tempArray])
      }
    }

    return result
  })

  const viewTemplate = (item: imageObj) => {
    tempImage.value = item
  }

  const fullscreenImage = () => {
    // TODO:
    console.log("fullscreenImage")
  }

  const $q = useQuasar()
  const onApply = () => {
    $q.notify({
      type: "positive",
      message: t("message.apply_success"),
      position: "top",
      timeout: 300
    })
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .q-img__content > div {
    padding: 5px;
    background-color: rgba(0, 0, 0, 0.5);
  }
  .template-img-container {
    position: relative;
    .template-img {
      ::v-deep(.q-img__image) {
        border: 4px solid transparent;
        border-radius: 10px;
      }
      &:hover {
        ::v-deep(.q-img__image) {
          border-color: #3f3c4433;
          border-radius: 6px;
        }
      }
      &.active {
        ::v-deep(.q-img__image) {
          border-color: $mainColor;
          border-radius: 6px;
        }
      }
    }
    .set-img-container {
      width: 30px;
      height: 30px;
      position: absolute;
      right: 5px;
      bottom: 35px;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .content {
    position: relative;
    margin: 0px auto;
    padding: 0;
    overflow: hidden;
    &.desktop {
      max-width: 90%;
      aspect-ratio: 1359/635;
    }
    &.mobile {
      width: 369px;
      aspect-ratio: 369/635;
    }
    .mask {
      display: none;
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: rgba($color: #000000, $alpha: 0.5);
      justify-content: center;
      align-items: center;
      .mask-magnifier {
        width: 78px;
        height: 78px;
        cursor: pointer;
      }
    }
    &:hover {
      .mask {
        display: flex;
      }
    }
  }
</style>
