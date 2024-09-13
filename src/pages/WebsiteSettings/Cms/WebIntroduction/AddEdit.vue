<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPageOnlyTitle :backLabelI18nKey="isEditMode ? 'btn.edit' : 'btn.add'" />
    <div class="q-pa-md">
      <div class="q-pa-xl bg-white">
        <q-form @submit="handleSubmit">
          <q-card flat>
            <!-- 標題 -->
            <q-card-section class="row items-center q-gutter-md">
              <h3 class="text-subtitle1 text-weight-bold q-my-none">{{ $t("table_header.title") }}</h3>
              <q-input
                v-model="cmsForm.title"
                dense
                outlined
                class="cms-form-input"
                :placeholder="$t('common.please_enter_content')"
                lazy-rules
                :rules="[Rules.required()]"
              ></q-input>
            </q-card-section>
            <q-card-section class="row items-center q-gutter-md">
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
                    <div class="q-mb-md">
                      <div class="q-pb-sm">{{ $t("cms.member_portal_title") }}</div>
                      <q-input
                        v-model.trim="getPage(lang).title"
                        dense
                        outlined
                        class="cms-form-input"
                        :placeholder="$t('common.please_enter_content')"
                        :rules="[Rules.required()]"
                      />
                    </div>
                    <div class="q-mb-md">
                      <div class="q-pb-sm">{{ $t("table_header.content2") }}</div>
                      <Editor :model-value="currentContent" @update:model-value="handelEditor" />
                    </div>
                  </q-tab-panel>
                </q-tab-panels>
              </div>
            </q-card-section>
            <!-- btns -->
            <q-card-actions class="btns q-mt-xl q-py-md" align="center">
              <q-btn
                outline
                color="main-color"
                class="q-mr-sm col-2"
                size="md"
                :to="{ name: backRouteName }"
                :loading="isLoading"
              >
                {{ $t("btn.cancel") }}
              </q-btn>
              <q-btn color="main-color" class="col-2" size="md" type="submit" :loading="isLoading">{{
                $t("btn.save")
              }}</q-btn>
            </q-card-actions>
          </q-card>
        </q-form>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref } from "vue"
  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useCms } from "src/composables/useCms"
  import { CMS_TYPE, LANGUAGE_TYPE } from "src/utils/constants"
  import SubPageOnlyTitle from "layouts/SubPage/OnlyTitle.vue"
  import Editor from "@/components/editor/Editor.vue"
  import { useRule } from "src/hook/useRule"

  const { t } = useI18n()
  const $q = useQuasar()
  const route = useRoute()
  const { isLoading, cmsForm, initCmsForm, handleGetCmsDetail, handleAddCmsItem, handleEditCmsItem } = useCms()
  const cmsId = computed(() => Number(route.params.id) || 0)
  const Rules = useRule()

  const backRouteName = "CmsWebIntroductionList"
  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.toLowerCase().includes("edit")
  })

  const handleSubmit = () => {
    if (isEditMode.value) {
      handleEditCmsItem(backRouteName)
      return
    }
    handleAddCmsItem(backRouteName)
  }

  onMounted(() => {
    if (isEditMode.value && cmsId.value) {
      handleGetCmsDetail(cmsId.value)
    } else {
      initCmsForm(CMS_TYPE.Enums.WEBSITE_INFORMATION)
    }
  })

  const currentLanguage = ref(Object.keys(cmsForm.value.setting.lang)[0])

  const getPage = (lang: string) => {
    return cmsForm.value.page.find((p: { lang: string }) => p.lang === lang) || { title: "", content: "" }
  }

  const handelEditor = (value: string) => {
    const page = getPage(currentLanguage.value)
    if (page) {
      page.content = value
    }
  }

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
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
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
</style>
