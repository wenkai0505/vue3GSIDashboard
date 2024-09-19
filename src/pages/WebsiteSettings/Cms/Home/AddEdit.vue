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
            <!-- 會員端標題 -->
            <q-card-section>
              <h3 class="text-subtitle1 text-weight-bold q-mb-none">{{ $t("cms.member_portal_title") }}</h3>
              <div class="row items-center q-gutter-md">
                <div v-for="item in Object.keys(cmsForm.setting.lang)" :key="item">
                  <span>{{ item }}</span>
                  <q-input
                    v-model="cmsForm.setting.lang[item as LANGUAGE_TYPE.Enums]"
                    dense
                    outlined
                    class="cms-form-input"
                    :placeholder="$t('common.please_enter_content')"
                  ></q-input>
                </div>
              </div>
            </q-card-section>
            <!-- icon、排序方式、入口排序 -->
            <q-card-section class="row items-center q-gutter-md">
              <!-- icon -->
              <div>
                <span>ICON</span>
                <div class="row items-end" style="width: 16.875rem">
                  <PreviewImage
                    :parentImage="cmsForm.setting.icon"
                    :defaultImage="cmsIconUploadDefault()"
                    :aspectRatio="'64/64'"
                    :maxWidth="'64px'"
                    @update:modelValue="updateIconUrl"
                    imageToBase64
                    :maxFileSize="102400"
                  />
                  <div>
                    <p class="q-mb-none">
                      {{ $t("edit_form.image_dimensions", { width: "36", height: "36", unit: $t("edit_form.px") }) }}
                    </p>
                    <p class="q-mb-none">{{ $t("edit_form.image_file_size", { limit: "100KB" }) }}</p>
                  </div>
                </div>
              </div>
              <!-- 排列方式 -->
              <div>
                <span>{{ $t("cms.sorting_method") }}</span>
                <q-select
                  v-model="cmsForm.setting.entrance_sort"
                  :options="entranceSortList"
                  dense
                  options-dense
                  outlined
                  map-options
                  emit-value
                  class="cms-form-input"
                >
                </q-select>
              </div>
               <!-- 每列顯示數量 -->
              <div>
                <span>{{ $t("cms.display_quantity_per_colum") }}</span>
                <q-select
                  v-model="cmsForm.setting.entrance_sort"
                  :options="entranceSortList"
                  dense
                  options-dense
                  outlined
                  map-options
                  emit-value
                  class="cms-form-input"
                >
                </q-select>
              </div>
              <!-- 入口排序 -->
              <div>
                <span>{{ $t("cms.entrance_sorting") }}</span>
                <q-select
                  v-model="cmsForm.setting.arrangement"
                  :options="arrangementList"
                  dense
                  options-dense
                  outlined
                  map-options
                  emit-value
                  class="cms-form-input"
                >
                </q-select>
              </div>
              <!-- 顯示裝置 -->
              <div>
                <span>{{ $t("cms.display_device") }}</span>
                <q-select
                  v-model="cmsForm.setting.display_device"
                  :options="displayDeviceList"
                  dense
                  options-dense
                  outlined
                  map-options
                  emit-value
                  class="cms-form-input"
                >
                </q-select>
              </div>
            </q-card-section>
            <!-- 自訂入口 -->
            <q-card-section>
              <h3 class="text-subtitle1 text-weight-bold">{{ $t("cms.custom_entrance") }}</h3>
              <div class="row items-start entrance-row">
                <!-- 自訂入口卡片 -->
                <VueDraggableNext
                  :list="cmsForm.entrance"
                  :disabled="disabledDrag"
                  class="drag-container row items-start q-gutter-md"
                >
                  <div
                    v-for="(entrance, entranceIndex) in cmsForm.entrance"
                    :key="`entrance-${entranceIndex}`"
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
                        <span class="text-weight-bold">{{ $t("table_header.order") }}{{ entranceIndex + 1 }}</span>
                      </div>
                      <img :src="btnTrash()" alt="delete-button" @click="cmsForm.entrance.splice(entranceIndex, 1)" />
                    </div>
                    <!-- img -->
                    <div class="row justify-center items-center">
                      <PreviewImage
                        :parentImage="entrance.img"
                        :defaultImage="cmsIconUploadDefault()"
                        :aspectRatio="'1/1'"
                        :maxWidth="'10rem'"
                        @update:modelValue="updateEntranceImgUrl($event, entrance)"
                        imageToBase64
                      />
                    </div>
                    <EntranceLink v-model="entrance.type" :entrance="entrance" />
                    <div v-for="lang in Object.keys(entrance.lang)" :key="lang" class="entrance-title-row">
                      <span>{{ LANGUAGE_TYPE.Abbreviation[lang as LANGUAGE_TYPE.Enums] }}</span>
                      <q-input
                        v-model="entrance.lang[lang as LANGUAGE_TYPE.Enums]"
                        dense
                        outlined
                        class="cms-form-input"
                        :placeholder="$t('common.please_enter_content')"
                      ></q-input>
                    </div>
                  </div>
                </VueDraggableNext>

                <!-- 新增自訂入口 -->
                <div class="card-entrance add-container">
                  <h4 class="add-title">{{ $t("cms.click_add_entrance") }}</h4>
                  <img :src="btnAdd()" alt="add-button" class="add-img" @click="addCmsFormEntrance" />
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
  import { computed, onMounted, ref } from "vue"
  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useImage } from "src/hook/useImage"
  import { useCms } from "src/composables/useCms"
  import { useRule } from "src/hook/useRule"
  import { CMS_TYPE, LANGUAGE_TYPE } from "src/utils/constants"
  import type * as Request from "src/api/request.type"
  import { VueDraggableNext } from "vue-draggable-next"
  import SubPageOnlyTitle from "layouts/SubPage/OnlyTitle.vue"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import EntranceLink from "src/pages/WebsiteSettings/Cms/component/EntranceLink.vue"

  const { t } = useI18n()
  const $q = useQuasar()
  const route = useRoute()
  const { cmsIconUploadDefault, btnSort, btnTrash, btnAdd } = useImage()
  const Rules = useRule()
  const {
    isLoading,
    cmsForm,
    entranceSortList,
    arrangementList,
    displayDeviceList,
    initCmsForm,
    addCmsFormEntrance,
    handleGetCmsDetail,
    handleAddCmsItem,
    handleEditCmsItem
  } = useCms()
  const cmsId = computed(() => Number(route.params.id) || 0)
  const backRouteName = "CmsHomeList"
  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.toLowerCase().includes("edit")
  })
  const disabledDrag = ref(true)

  const updateIconUrl = (value: string) => {
    cmsForm.value.setting.icon = value
  }

  const updateEntranceImgUrl = (value: string, item: Request.CmsEntranceItem) => {
    item.img = value
  }

  const handleSubmit = () => {
    if (!cmsForm.value.entrance.length) {
      $q.notify({
        type: "negative",
        message: t("error_msg.entrance_required"),
        position: "top",
        timeout: 1000
      })
      return
    }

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
      initCmsForm(CMS_TYPE.Enums.HOME)
      addCmsFormEntrance()
    }
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
  @import "../../../../css/dragTable.scss";
</style>
