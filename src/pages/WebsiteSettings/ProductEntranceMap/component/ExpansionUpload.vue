<template>
  <div class="q-pa-md">
    <div class="row">
      <div class="btn-placement-indication">
        <q-btn outline color="main-color q-ml-sm">
          {{ $t("btn.placement_indication") }}
        </q-btn>
        <img src="~assets/images/common/product-entrance-view.png" alt="" class="mock-img" />
      </div>
    </div>
    <div class="row q-mt-lg">
      <div class="col-12">
        <VueDraggableNext class="drag-container" :list="productForm" tag="tbody" @end="onDragEnd">
          <q-list class="rounded-borders" v-for="(item, key) in productForm">
            <q-expansion-item
              header-class="text-white"
              group="group"
              expand-icon-toggle
              expand-separator
              expand-icon-class="text-white"
              class="main-color q-mt-md"
            >
              <template v-slot:header>
                <div class="top_header">
                  <q-icon
                    name="menu"
                    @mouseenter="disabledDrag = false"
                    @mouseleave="disabledDrag = true"
                    @touchstart="disabledDrag = false"
                    @touchend="disabledDrag = true"
                  />
                  <span class="q-pl-lg">{{ item.gameName }}</span>
                </div>
              </template>
              <q-card>
                <q-card-section class="image-preview_expanded_row q-flex">
                  <div class="q-flex img_upload">
                    <div class="row" v-for="lan in languageArray" :key="lan">
                      <span class="uploader-language-code">{{ lan }}</span>
                      <div @click="setImgPosition(item.id, lan)">
                        <PreviewImage
                          :parentImage="item.productImg[lan]"
                          :defaultImage="
                            websiteHomeBannerDefault('../assets/images/common/product-entrance-setting-default.png')
                          "
                          :aspectRatio="'50/42'"
                          @update:modelValue="updateImgUrl"
                        />
                      </div>

                      <div class="q-ml-sm column justify-center">
                        <q-icon
                          name="restart_alt"
                          size="xs"
                          color="green"
                          class="cursor-pointer"
                          @click="removeImg(item.id, lan)"
                        />
                        <q-icon
                          name="delete_outline"
                          size="xs"
                          color="red"
                          class="q-mt-sm cursor-pointer"
                          @click="removeImg(item.id, lan)"
                        />
                      </div>
                    </div>
                  </div>
                  <div class="row save"><q-btn color="green" :label="$t('btn.save')" @click="onSave" /></div>
                </q-card-section>
              </q-card>
            </q-expansion-item>
          </q-list>
        </VueDraggableNext>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref, reactive, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute } from "vue-router"
  import { useQuasar } from "quasar"
  import { useImage } from "@/hook/useImage"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import { VueDraggableNext } from "vue-draggable-next"

  const { t } = useI18n()
  const disabledDrag = ref(true)
  async function onDragEnd() {}

  type LanguageType = {
    EN: string
    CN: string
    TW: string
    VN: string
    IN: string
    TH: string
  }
  type LanguageKeys = keyof LanguageType
  type TypeForm = {
    id: number
    gameName: string
    productImg: LanguageType
  }[]
  const productForm = reactive<TypeForm>([
    {
      id: 1,
      gameName: "WOW Gaming",
      productImg: {
        EN: "",
        CN: "",
        TW: "",
        VN: "",
        IN: "",
        TH: ""
      }
    },
    {
      id: 2,
      gameName: "JDB Slots",
      productImg: {
        EN: "",
        CN: "",
        TW: "",
        VN: "",
        IN: "",
        TH: ""
      }
    },
    {
      id: 3,
      gameName: "NE Slots",
      productImg: {
        EN: "",
        CN: "",
        TW: "",
        VN: "",
        IN: "",
        TH: ""
      }
    }
  ])

  const { websiteHomeBannerDefault } = useImage()
  const languageArray: LanguageKeys[] = ["EN", "CN", "TW", "VN", "IN", "TH"]
  const uploadId = ref(0)
  const uploadLnaguage = ref<LanguageKeys>("EN")
  // 上傳圖片
  const setImgPosition = (id: number, language: LanguageKeys) => {
    uploadId.value = id
    uploadLnaguage.value = language
  }
  const updateImgUrl = (value: string) => {
    const filterData = productForm.filter((e) => e.id === uploadId.value)
    if (filterData.length > 0) {
      filterData[0].productImg[uploadLnaguage.value] = value
    }
  }
  const removeImg = (id: number, language: LanguageKeys) => {
    const filterData = productForm.filter((e) => e.id === id)
    console.log(filterData[0])
    if (filterData.length > 0) {
      filterData[0].productImg[language] = ""
    }
  }

  const $q = useQuasar()
  const onSave = () => {
    $q.notify({
      type: "positive",
      message: t("message.success"),
      position: "top",
      timeout: 300
    })
  }

  onMounted(() => {
    console.log("call api")
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";

  ::v-deep(.uploader-language-code) {
    margin: auto 10px;
    font-size: 12px;
  }

  ::v-deep(.image-preview_expanded_row > :not(:first-child)) {
    margin-top: 10px;
  }

  ::v-deep(.q-uploader__list) {
    min-height: 30px;
  }

  ::v-deep(.actions-field > :not(first-child)) {
    margin-top: 10px;
  }

  ::v-deep(.image-preview_expanded_row > .row > .uploader-language-code) {
    width: 20px;
  }

  ::v-deep(.reminder-text) {
    float: left;
    color: red;
    margin-top: 2px;
  }

  ::v-deep(.q-tr) {
    background-color: transparent !important;
  }

  .vel-modal {
    ::v-deep(.vel-img-wrapper) {
      cursor: grab !important;
      &:active {
        cursor: grabbing !important;
      }
    }
    ::v-deep(.vel-toolbar) {
      background-color: transparent;
      .toolbar-btn {
        background-color: transparent;
        .vel-icon {
          width: 40px;
          height: 40px;
        }
      }
      .toolbar-btn__resize {
        display: none;
      }
    }
    ::v-deep(.btn__close) {
      width: 33px;
      height: 33px;
      background-color: rgba($color: #fff, $alpha: 0.2);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 1;
      .vel-icon {
        width: 18px;
        height: 18px;
      }
    }
  }
  ::v-deep(.preview-image) {
    max-width: 146px;
  }
  .btn-placement-indication {
    position: relative;
    .mock-img {
      position: absolute;
      left: 110%;
      top: 0;
      z-index: 1;
      display: none;
      height: 200px;
    }
    &:hover {
      .mock-img {
        display: block;
      }
    }
  }

  .main-color {
    background: #6e39cb !important;
  }
  .drag-container {
    opacity: 1 !important;
    display: block;
    .top_header {
      display: flex;
      align-items: center;
      width: 100%;
      font-size: 14px;
      span {
        display: block;
      }
    }
    .img_upload {
      width: 94%;
    }
    .save {
      align-items: center;
    }
  }
</style>
