<template>
  <div class="q-pa-md">
    <q-card>
      <q-card-section>
        <div class="text-h5 text-bold text-dark">{{ $t("common.template_selection") }}</div>
      </q-card-section>
      <q-card-section class="web-swiper">
        <q-carousel
          v-model="swiper"
          transition-prev="slide-right"
          transition-next="slide-left"
          swipeable
          animated
          padding
          arrows
          height="100px"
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
              <q-img
                v-for="(picture, pictureIndex) in chunk"
                :key="pictureIndex"
                class="rounded-borders"
                :src="picture.imgUrl"
                height="110px"
                width="110px"
                @click="viewTemplate(picture.id)"
              >
                <div class="absolute-bottom text-subtitle1 text-center">
                  {{ $t("common.template") + " " + picture.name }}
                </div>
              </q-img>
            </div>
          </q-carousel-slide>
        </q-carousel>
      </q-card-section>
      <q-card-section class="mobile-swiper">
        <q-carousel
          v-model="swiperMobile"
          transition-prev="slide-right"
          transition-next="slide-left"
          swipeable
          animated
          padding
          arrows
          height="100px"
        >
          <!-- Outer loop for q-carousel-slide -->
          <q-carousel-slide
            v-for="(chunk, chunkIndex) in mobileChunkedPictures"
            :key="chunkIndex"
            :name="chunkIndex"
            class="column no-wrap"
          >
            <div class="row fit justify-start items-center q-gutter-xs q-col-gutter no-wrap">
              <!-- Inner loop for images within each q-carousel-slide -->
              <q-img
                v-for="(picture, pictureIndex) in chunk"
                :key="pictureIndex"
                class="rounded-borders"
                :src="picture.imgUrl"
                height="110px"
                width="110px"
              >
                <div class="absolute-bottom text-subtitle1 text-center">{{ picture.name }}</div>
              </q-img>
            </div>
          </q-carousel-slide>
        </q-carousel>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section align="center">
        <q-btn-group>
          <q-btn :class="platform == 'desktop' ? 'platform-btn active' : 'platform-btn'" @click="changePlatform()">{{
            $t("common.desktop")
          }}</q-btn>
          <q-btn :class="platform == 'mobile' ? 'platform-btn active' : 'platform-btn'" @click="changePlatform()">{{
            $t("common.mobile")
          }}</q-btn>
        </q-btn-group>
      </q-card-section>
      <q-card-section class="content">
        <q-carousel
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
        </q-carousel>
      </q-card-section>
      <q-card-section align="center">
        <q-card-actions align="center">
          <q-btn class="cancel-btn" style="width: 150px">{{ $t("btn.cancel") }}</q-btn>
          <q-btn class="apply-btn" style="width: 150px" @click="onApply">{{ $t("btn.apply") }}</q-btn>
        </q-card-actions>
      </q-card-section>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import template1 from "@/assets/images/template/template1.png"

  const { t } = useI18n()

  const swiper = ref(0)
  const swiperMobile = ref(0)
  const template = ref(0)

  const platform = ref("desktop")

  const templateTitle = computed(() => t("common.template"))
  const pictures = ref([
    { id: 1, name: 1, imgUrl: template1 },
    { id: 2, name: 2, imgUrl: template1 },
    { id: 3, name: 3, imgUrl: template1 },
    { id: 4, name: 4, imgUrl: template1 },
    { id: 5, name: 5, imgUrl: template1 },
    { id: 6, name: 6, imgUrl: template1 },
    { id: 7, name: 7, imgUrl: template1 },
    { id: 8, name: 8, imgUrl: template1 },
    { id: 9, name: 9, imgUrl: template1 },
    { id: 10, name: 10, imgUrl: template1 },
    { id: 11, name: 11, imgUrl: template1 },
    { id: 12, name: 12, imgUrl: template1 },
    { id: 13, name: 13, imgUrl: template1 },
    { id: 14, name: 14, imgUrl: template1 },
    { id: 15, name: 15, imgUrl: template1 },
    { id: 16, name: 16, imgUrl: template1 },
    { id: 17, name: 17, imgUrl: template1 },
    { id: 18, name: 18, imgUrl: template1 },
    { id: 19, name: 19, imgUrl: template1 },
    { id: 20, name: 20, imgUrl: template1 },
    { id: 21, name: 21, imgUrl: template1 },
    { id: 22, name: 22, imgUrl: template1 },
    { id: 23, name: 23, imgUrl: template1 },
    { id: 24, name: 24, imgUrl: template1 }
  ])

  const chunkedPictures = computed(() => {
    const chunkSize = 10
    const result = []

    for (let i = 0; i < pictures.value.length; i += chunkSize) {
      result.push(pictures.value.slice(i, i + chunkSize))
    }

    return result
  })

  const mobileChunkedPictures = computed(() => {
    const chunkSize = 3
    const result = []

    for (let i = 0; i < pictures.value.length; i += chunkSize) {
      result.push(pictures.value.slice(i, i + chunkSize))
    }

    return result
  })

  const viewTemplate = (id: number) => {
    template.value = id
  }

  // Toggle Platform
  const changePlatform = () => {
    platform.value = platform.value === "desktop" ? "mobile" : "desktop"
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

<style scoped>
  .content {
    max-width: 90%;
    margin: 0px auto;
  }

  .platform-btn {
    background-color: #fff;
    color: #6e39cb;
    border: 1px solid #6e39cb;
  }

  .platform-btn.active {
    background-color: #6e39cb;
    color: #fff;
  }

  .cancel-btn {
    color: #6e39cb;
    background-color: white;
    border: 1px solid #6e39cb;
  }

  .apply-btn {
    background-color: #6e39cb;
    color: #fff;
  }

  :deep(.q-icon.notranslate.material-icons) {
    color: #6e39cb;
  }

  /* Styles specific to mobile devices */
  @media screen and (max-width: 600px) {
    .web-swiper {
      display: none;
    }

    .mobile-swiper {
      display: block;
    }
  }

  /* Styles specific to desktop devices */
  @media screen and (min-width: 601px) {
    .web-swiper {
      display: block;
    }

    .mobile-swiper {
      display: none;
    }
  }

  .q-img__content > div {
    padding: 5px;
    background-color: rgba(0, 0, 0, 0.5);
  }
</style>
