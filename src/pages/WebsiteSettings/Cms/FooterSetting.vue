<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <q-card class="no-shadow bg-transparent memberLevelSettingsWrapper">
        <q-card-section align="center" style="max-width: 38rem" class="q-mx-auto">
          <div class="text-bold q-mb-sm text-left">{{ $t("table_header.content2") }}</div>
          <div class="col-12 row q-col-gutter-md">
            <div class="col-12 col-sm q-mt-md languageTabsWrapper">
              <q-tabs
                v-model="language.current"
                dense
                class="bg-transparent text-grey-8"
                active-color="main-color"
                content-class="languageTab"
                outside-arrows
              >
                <q-tab
                  v-for="(lang, key) in language.list"
                  :key="key"
                  :name="lang.label"
                  :label="lang.label"
                  class="q-px-none q-mr-sm"
                  content-class="languageTabItem"
                />
              </q-tabs>

              <q-tab-panels v-model="language.current" animated swipeable class="bg-transparent q-mt-md">
                <q-tab-panel
                  v-for="(lang, key) in language.list"
                  :name="lang.label"
                  :label="lang.label"
                  class="q-px-none"
                >
                  <div>
                    <q-input
                      v-model.trim="currentContent"
                      rows="30"
                      type="textarea"
                      class="custom-textarea"
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </div>
                </q-tab-panel>
              </q-tab-panels>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-mr-xl card">
          <div class="top">
            <q-checkbox
              v-model="providerSelectAll"
              :label="$t('common.game_list')"
              @update:model-value="toggleProviderSelectAll"
            />
          </div>
          <div class="row">
            <q-scroll-area class="game_list">
              <q-checkbox
                v-for="item in gameList"
                :key="item.value"
                v-model="groupValue"
                :label="item.label"
                :val="item.value"
                class="q-mr-lg w-100"
              >
              </q-checkbox>
            </q-scroll-area>
          </div>
        </q-card-section>
        <div class="controll_bar">
          <q-btn icon="chevron_left" color="main-color" outline class="q-mb-md btn" @click="toGameList()" />
          <q-btn icon="navigate_next" color="main-color" outline class="btn" @click="toPopular()" />
        </div>
        <q-card-section class="q-ml-xl q-mr-xl card">
          <div class="top">
            <q-checkbox v-model="selectedAll" label="Popular" @update:model-value="selectedToggleSelectAll" />
          </div>
          <div class="row">
            <q-scroll-area class="game_list">
              <q-checkbox
                v-for="item in popularOptions"
                :key="item.value"
                v-model="popularValue"
                :label="item.label"
                :val="item.value"
                class="q-mr-lg w-100"
              >
              </q-checkbox>
            </q-scroll-area>
          </div>
        </q-card-section>
      </q-card>
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, onMounted, reactive, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useSiteStore } from "@/stores/siteStore"
  import { useCms } from "src/composables/useCms"
  import { CMS_TYPE, LANGUAGE_TYPE } from "src/utils/constants"
  import Editor from "@/components/editor/Editor.vue"

  const splitterModel = ref(100)

  const siteStore = useSiteStore()

  const languageList = computed(() => {
    const languageList = siteStore.langList
    return languageList.map((e) => {
      const label = e.label
      const value = e.value
      return {
        label,
        value
      }
    })
  })

  const gameList = computed(() => [
    { label: "game1", value: 0 },
    { label: "game2", value: 1 },
    { label: "game3", value: 2 },
    { label: "game4", value: 3 },
    { label: "game5", value: 4 }
  ])
  const selectedOptions = ref<any>([])
  const providerSelectAll = ref(false)
  const selectedAll = ref(false)

  //全選
  const toggleProviderSelectAll = (value: boolean) => {
    if (value) {
      groupValue.value = groupOptions.value?.map((e) => e.value) as Array<any>
    } else {
      groupValue.value = []
    }
  }
  const selectedToggleSelectAll = (value: boolean) => {
    if (value) {
      popularValue.value = popularOptions.value?.map((e) => e.value)
    } else {
      popularValue.value = []
    }
  }

  const language = reactive({
    list: languageList,
    current: languageList.value[0].label
  })
  const { initCmsDetail, cmsDetail, cmsList, handleGetCmsList, handleGetCmsDetail } = useCms()

  onMounted(() => {
    handleGetCmsList(CMS_TYPE.Enums.FOOTER_SETTINGS)
    if (cmsList.value.length > 0) {
      //handleGetCmsDetail()
    } else {
      initCmsDetail(CMS_TYPE.Enums.FOOTER_SETTINGS)
      console.log(cmsDetail.value)
    }
  })

  const getPage = (lang: string) => {
    return cmsDetail.value.page.find((p) => p.lang === lang)
  }
  /*
  const handelEditor = (value: string) => {
    const page = getPage(language.current)
    if (page) {
      page.content = value
    }
  }*/

  const currentContent = computed({
    get() {
      const page = getPage(language.current)
      return page ? page.content : ""
    },
    set(value) {
      const page = getPage(language.current)
      if (page) {
        page.content = value
      }
    }
  })
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .languageTabsWrapper {
    ::v-deep(.q-tabs__content) {
      justify-content: start;
    }
    .custom-textarea {
      border: 1px solid #c2c2ca;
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
  }
</style>
