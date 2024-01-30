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
              <div v-for="(picture, pictureIndex) in chunk" :key="pictureIndex">
                <!-- TODO: 套用中、選定、hover  -->
                <q-img
                  class="template-img"
                  :src="picture.imgUrl"
                  height="90px"
                  width="90px"
                  @click="viewTemplate(picture)"
                ></q-img>
                <div class="q-mt-sm text-center">
                  {{ $t("common.template") + " " + picture.name }}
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
      <q-card-section class="content">
        <q-img :src="tempImage?.imgUrl"></q-img>
        <!-- TODO 換成純img, hover點擊放大 -->
        <!-- <q-carousel
          v-model="template"
          transition-prev="slide-right"
          transition-next="slide-left"
          swipeable
          animated
          padding
          arrows
        >
          <q-carousel-slide v-for="(picture, index) in pictures" :key="index" class="column no-wrap" :name="index">
            <div class="row fit justify-start items-center q-gutter-xs q-col-gutter no-wrap">
              <q-img class="rounded-borders col-12 full-height" :src="picture.imgUrl" />
            </div>
          </q-carousel-slide>
        </q-carousel> -->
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
  const tempImage = ref<imageObj>()

  const platform = ref("desktop")

  const chunkedPictures = computed(() => {
    const chunkSize = 13
    const totalPictures = 30
    const result = []
    let tempArray = []

    for (let i = 1; i <= totalPictures; i++) {
      const picture = reactive<imageObj>({
        id: i,
        name: i,
        imgUrl: template1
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
  .content {
    max-width: 90%;
    margin: 0px auto;
  }

  .q-img__content > div {
    padding: 5px;
    background-color: rgba(0, 0, 0, 0.5);
  }
  .template-carousel {
    .template-img {
      border-radius: 6px;
      position: relative;
      &:hover {
        ::v-deep(.q-img__image) {
          border: 4px solid $mainColor;
        }
        &::after {
          width: 20px;
          height: 20px;
          position: absolute;
          bottom: 5px;
          right: 5px;
          color: white;
          // padding: 10px;
          background-color: $mainColor;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          content: "✓";
        }
      }
    }
  }
</style>
