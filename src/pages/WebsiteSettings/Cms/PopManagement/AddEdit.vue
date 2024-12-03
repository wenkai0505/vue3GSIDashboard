<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPageOnlyTitle :backLabelI18nKey="isEditMode ? 'btn.edit' : 'btn.add'" />
    <div class="q-pa-md">
      <div class="q-pa-xl bg-white">
        <q-form @submit="handleSubmit">
          <q-card flat>
            <!-- 自訂入口 -->
            <q-card-section>
              <div class="text-bold q-mb-sm text-left">{{ $t("table_header.content2") }}</div>
              <div class="row q-col-gutter-md">
                <div class="col-6">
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
                </div>
                <div class="q-pl-lg col-6 row items-center q-col-gutter-md">
                  <span>{{ $t("edit_form.apply_to_other_languages") }}</span>
                  <div class="col-4">
                    <q-select
                      v-model="language.apply"
                      :options="language.list"
                      class="edit-input"
                      borderless
                      dense
                      emit-value
                      map-options
                      standout="bg-white text-black"
                    />
                  </div>
                  <div>
                    <q-btn color="primary" size="16px" outline @click="applyToOtherLanguage">{{
                      $t("btn.apply")
                    }}</q-btn>
                  </div>
                </div>

                <div class="col-12">
                  <q-tab-panels v-model="currentLanguage" animated swipeable class="bg-transparent q-mt-md">
                    <q-tab-panel
                      v-for="(lang, key) in Object.keys(cmsForm.setting.lang)"
                      :name="lang"
                      :label="lang"
                      class="q-px-none"
                    >
                      <div>
                        <Editor
                          :model-value="cmsForm.setting.lang[lang as LANGUAGE_TYPE.Enums]"
                          @update:model-value="handelEditorTitle"
                        />
                      </div>
                    </q-tab-panel>
                  </q-tab-panels>
                </div>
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
  import { computed, onMounted, ref, reactive } from "vue"
  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useImage } from "src/hook/useImage"
  import { useCms } from "src/composables/useCms"
  import { useRule } from "src/hook/useRule"
  import { CMS_TYPE, LANGUAGE_TYPE } from "src/utils/constants"
  import SubPageOnlyTitle from "layouts/SubPage/OnlyTitle.vue"
  import Editor from "@/components/editor/Editor.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useSiteStore } from "src/stores/siteStore"

  const { t } = useI18n()
  const $q = useQuasar()
  const route = useRoute()
  const Rules = useRule()
  const { isLoading, cmsForm, handleEditCmsItem, handleGetCmsDetail } = useCms()
  const cmsMode = computed(() => route.params.mode)
  const cmsId = computed(() => Number(route.params.id) || 0)
  const siteStore = useSiteStore()

  const backRouteName = "CmsPopList"
  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.toLowerCase().includes("edit")
  })
  // 多語系（套用）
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

  const language = reactive({
    list: languageList,
    apply: languageList?.value[0] ? languageList?.value[0].value : 0
  })
  const currentLanguage = ref(Object.keys(cmsForm.value.setting.lang)[0])

  const handleSubmit = () => {
    if (isEditMode.value) {
      handleEditCmsItem(backRouteName)
      return
    } else {
    }
  }

  const handelEditorTitle = (value: string) => {
    cmsForm.value.setting.lang[currentLanguage.value as LANGUAGE_TYPE.Enums] = value
  }
  onMounted(() => {
    handleGetCmsDetail(cmsId.value)
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
  @import "../../../../css/dragTable.scss";
  ::v-deep(.q-tabs__content) {
    justify-content: start !important;
  }
</style>
