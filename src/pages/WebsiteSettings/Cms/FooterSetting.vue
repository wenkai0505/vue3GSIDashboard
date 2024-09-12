<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <q-card class="no-shadow bg-transparent memberLevelSettingsWrapper">
        <q-card-section align="center" class="q-mx-auto card-section">
          <div class="text-bold q-mb-sm text-left">{{ $t("table_header.content2") }}</div>
          <div class="col-12 row q-col-gutter-md">
            <div class="col-12 col-sm q-mt-md languageTabsWrapper">
              <q-tabs
                v-model="currentLanguage"
                dense
                class="bg-transparent text-grey-8 lanarea"
                active-color="main-color"
                content-class="languageTab"
                outside-arrows
              >
                <q-tab
                  v-for="(lang, key) in Object.keys(cmsForm.setting.lang)"
                  :key="key"
                  :name="lang"
                  :label="lang"
                  class="q-px-none q-mr-sm"
                  content-class="languageTabItem"
                />
              </q-tabs>

              <q-tab-panels v-model="currentLanguage" animated swipeable class="bg-transparent q-mt-md">
                <q-tab-panel
                  v-for="(lang, key) in Object.keys(cmsForm.setting.lang)"
                  :name="lang"
                  :label="lang"
                  class="q-px-none"
                >
                  <div>
                    <!-- <q-input
                      v-model.trim="currentContent"
                      rows="30"
                      type="textarea"
                      class="custom-textarea"
                      :placeholder="$t('common.please_enter_content')"
                    />-->
                    <Editor :model-value="getPage(lang).content" @update:model-value="handelEditor" />
                  </div>
                </q-tab-panel>
              </q-tab-panels>
            </div>
          </div>
          <div class="text-bold q-mb-sm text-left">{{ $t("common.supplier_logo") }}</div>
          <div class="provider-choice-area">
            <div class="q-mr-xl card card_left">
              <div class="top">
                <q-checkbox
                  v-model="providerSelectAll"
                  :label="$t('common.select_supplier')"
                  @update:model-value="toggleProviderSelectAll"
                  left-label
                />
              </div>
              <div class="row">
                <q-scroll-area class="game_list">
                  <q-checkbox
                    v-for="item in originalList"
                    :key="item.value"
                    v-model="originaValue"
                    :val="item.value"
                    left-label
                    class="q-mr-lg w-100"
                  >
                    <template v-slot:default>
                      <q-img :src="cmsFooter(item.value)" class="game-img2" />
                      <!-- 標籤 -->
                      <span class="game-item-label">
                        {{ item.label }}
                      </span>
                    </template>
                  </q-checkbox>
                </q-scroll-area>
              </div>
            </div>
            <div class="controll_bar">
              <q-btn icon="chevron_left" color="main-color" outline class="q-mb-md btn" @click="toReduce()" />
              <q-btn icon="navigate_next" color="main-color" outline class="btn" @click="toAdd()" />
            </div>
            <div class="q-ml-xl card card_right">
              <div class="top">
                <q-checkbox
                  v-model="selectedAll"
                  left-label
                  :label="$t('common.supplier_sorting')"
                  @update:model-value="selectedToggleSelectAll"
                />
              </div>
              <div class="row">
                <q-scroll-area class="game_list">
                  <VueDraggableNext class="drag-container" :list="productList" tag="div" @end="onDragEnd">
                    <q-checkbox
                      v-for="(item, index) in productList"
                      :key="item.value"
                      v-model="selectedValue"
                      :val="item.value"
                      left-label
                      class="q-mr-lg w-100"
                    >
                      <template v-slot:default>
                        <!-- 排序 -->
                        <div class="game-item-index">
                          {{ index + 1 }}
                        </div>

                        <!-- 拖曳的Bar -->
                        <q-icon name="drag_handle" class="drag-bar" />

                        <q-img :src="cmsFooter(item.value)" class="game-img" />

                        <!-- 標籤 -->
                        <span class="game-item-label">
                          {{ item.label }}
                        </span>
                      </template>
                    </q-checkbox>
                  </VueDraggableNext>
                </q-scroll-area>
              </div>
            </div>
          </div>
          <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-section>
      </q-card>
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, onMounted, reactive, computed, watch } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useCms } from "src/composables/useCms"
  import { CMS_TYPE, LANGUAGE_TYPE } from "src/utils/constants"
  import { VueDraggableNext } from "vue-draggable-next"
  import { useImage } from "src/hook/useImage"
  import { useQuasar } from "quasar"
  import { getProductList } from "@/api/product"
  import { useSearch } from "@/hook/useSearch"
  import { addCmsItem, editCmsItem } from "src/api/cms"
  import Editor from "@/components/editor/Editor.vue"

  import { useI18n } from "vue-i18n"
  import { truncate } from "fs"
  const { cmsFooter } = useImage()

  const splitterModel = ref(100)

  const { t } = useI18n()

  const $q = useQuasar()
  const isLoading = ref(false)

  function onDragEnd() {}

  interface dropdownItem {
    label: string
    value: number
  }

  //紀錄左邊的資料
  const originalList = ref<dropdownItem[]>([])
  //紀錄右邊新增的資料
  const productList = ref<dropdownItem[]>([])

  const originaValue = ref<number[]>([])
  const selectedValue = ref<number[]>([])

  const providerSelectAll = ref(false)
  const selectedAll = ref(false)

  //全選
  const toggleProviderSelectAll = (value: boolean) => {
    if (value) {
      originaValue.value = originalList.value?.map((e) => e.value) as Array<any>
    } else {
      originaValue.value = []
    }
  }
  const selectedToggleSelectAll = (value: boolean) => {
    if (value) {
      selectedValue.value = productList.value?.map((e) => e.value)
    } else {
      selectedValue.value = []
    }
  }
  const toAdd = () => {
    originaValue.value.forEach((value) => {
      const selectedItem = originalList.value?.find((item: dropdownItem) => item.value === value)
      const index = originalList.value?.findIndex((item: dropdownItem) => item.value === value)
      if (index !== -1) {
        originalList.value?.splice(index as number, 1)
      }
      if (selectedItem) {
        productList.value?.push(selectedItem)
      }
      //groupOptions.value?.sort(sortByValue)
    })
    originaValue.value = []
  }

  const toReduce = () => {
    selectedValue.value.forEach((value) => {
      const selectedItem = productList.value?.find((item: { value: number }) => item.value === value)
      const index = productList.value?.findIndex((item: { value: number }) => item.value === value)
      if (index !== -1) {
        productList.value?.splice(index as number, 1)
      }
      if (selectedItem) {
        originalList.value?.push(selectedItem)
      }
      originalList.value?.sort(sortByValue)
      //selectedValue.value = []
    })
    selectedValue.value = []
  }

  function sortByValue(a: any, b: any) {
    return a.value - b.value
  }

  const { initCmsForm, cmsForm, cmsList, handleGetCmsList, handleGetCmsDetail } = useCms()
  const isAdd = ref(false)
  const currentLanguage = ref(Object.keys(cmsForm.value.setting.lang)[0])

  onMounted(async () => {
    await getProduct()
    await handleGetCmsList(CMS_TYPE.Enums.FOOTER_SETTINGS)
    if (cmsList.value.length > 0) {
      await handleGetCmsDetail(cmsList.value[0].id)
      originaValue.value = cmsForm.value.setting.logo_sort
      toAdd()
    } else {
      isAdd.value = true
      initCmsForm(CMS_TYPE.Enums.FOOTER_SETTINGS)
    }
  })

  watch(
    () => cmsForm.value.setting.lang,
    (newLang) => {
      currentLanguage.value = Object.keys(newLang)[0]
    },
    { deep: true }
  )

  //取得活動列表
  const getProduct = async () => {
    const sendData = {
      size: 100
    }
    const { data } = await getProductList(sendData)

    if (!data || !Object.keys(data).length) {
      return
    }
    data.list.forEach((item: { name: string; code: number }) => {
      const newItem = {
        label: item.name,
        value: item.code
      }
      originalList.value.push(newItem)
    })
  }
  const getPage = (lang: string) => {
    return cmsForm.value.page.find((p: { lang: string }) => p.lang === lang) || { title: "", content: "" }
  }

  const handelEditor = (value: string) => {
    const page = getPage(currentLanguage.value)
    if (page) {
      page.content = value
    }
  }
  /*
  const currentContent = computed({
    get() {
      const page = getPage(currentLanguage.value)
      return page ? page.content : ""
    },
    set(value) {
      const page = getPage(currentLanguage.value)
      if (page) {
        page.content = value
      }
    }
  })*/
  const onSubmit = async () => {
    let api = editCmsItem
    let msg = ""
    cmsForm.value.setting.logo_sort.length = 0
    productList.value.forEach((item) => {
      cmsForm.value.setting.logo_sort.push(item.value)
    })
    if (isAdd.value) {
      cmsForm.value.title = "footer"
      api = addCmsItem
      msg = t("message.add_success")
    } else {
      api = editCmsItem
      msg = t("message.edit_success")
    }
    const { search, status } = useSearch(api)
    isLoading.value = true
    await search(cmsForm.value)
    isLoading.value = false
    if (status.value) {
      $q.notify({
        type: "positive",
        message: msg,
        position: "top",
        timeout: 300
      })
      setTimeout(() => {
        history.go(0)
      }, 1000)
    }
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .languageTabsWrapper {
    .lanarea {
      border-bottom: 1px solid #dbe0f2;
    }
    ::v-deep(.q-tabs__content) {
      justify-content: start;
    }
    .custom-textarea {
      border: 1px solid #c2c2ca;
    }
    ::v-deep(.q-textarea .q-field__native) {
      padding-left: 1.25rem;
    }
  }
  ::v-deep(.button-style) {
    margin-top: 1.25rem;
    .q-checkbox__inner {
      display: none;
    }
    .q-checkbox__label {
      display: flex;
      flex-direction: row-reverse;
      align-items: center;
      justify-content: center;
      border: 0.0625rem solid #3f3c4433;
      padding: 0.5rem 32px;
      border-radius: 62.4375rem;
      img {
        margin-right: 0.5rem;
      }
    }
    &[aria-checked="true"] {
      .q-checkbox__label {
        border-color: $mainColor;
        border-width: 0.125rem;
      }
    }
  }
  ::v-deep(.q-btn--fab-mini) {
    width: 10px;
    min-width: 10px;
  }

  .w-100 {
    width: 100%;
  }
  .card-section {
    width: 60.3125rem;
    padding-left: 4rem;
    padding-right: 4rem;
    background: white;
    padding-bottom: 5rem;
    padding-top: 2rem;
    margin-bottom: 3rem;
    margin-top: 2rem;
  }
  .provider-choice-area {
    display: flex;
    margin-bottom: 3rem;
    .card {
      font-size: 14px;
    }
    .game_list {
      height: 510px;
      width: 100%;
      border: 1px solid #c2c2ca !important;
      padding-top: 0.9375rem;
      .q-checkbox {
        ::v-deep(.q-checkbox__label) {
          display: flex;
          width: 100%;
          align-items: center;
          padding-left: 16px;
          .game-item {
            display: flex;
            align-items: center;
            margin-bottom: 8px;
          }

          .game-item-index {
            width: 38px;
            height: 28px;
            line-height: 26px;
            text-align: center;
            border: 1px solid #c2c2ca;
            border-radius: 5px;
          }
          .game-img {
            width: 4.6875rem;
            height: 30px;
            margin-right: 10px;
            margin-left: 15px;
          }
          .game-img2 {
            width: 4.6875rem;
            height: 30px;
          }
          .drag-bar {
            cursor: grab;
            font-size: 20px;
            margin-left: 5px;
          }

          .game-item-label {
            margin-left: 8px;
          }
        }
      }
    }
    .card_left {
      width: 300px;
    }
    .card_right {
      width: 400px;
    }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .q-checkbox {
        display: flex;
        justify-content: space-between;
        width: 100%;
      }
    }
    .controll_bar {
      display: flex;
      flex-direction: column;
      align-self: center;
      .btn {
        width: 50px;
        height: 50px;
      }
    }
    ::v-deep(.q-field--outlined .q-field__control) {
      height: 36px;
    }
    ::v-deep(.q-field__marginal) {
      height: 36px !important;
    }
  }
  .pd0 {
    padding-top: 0px;
    padding-bottom: 0px;
  }
</style>
