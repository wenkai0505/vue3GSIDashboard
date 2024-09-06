<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPageOnlyTitle :backLabelI18nKey="isEditMode ? 'btn.edit' : 'btn.add'" />
    <div class="q-pa-md">
      <div class="q-pa-xl bg-white">
        <q-form>
          <q-card flat>
            <q-card-section class="row items-center q-gutter-sm">
              <span class="text-subtitle1">{{ $t("table_header.title") }}</span>
              <q-input
                v-model="cmsDetail.title"
                dense
                outlined
                class="cms-form-input"
                :placeholder="$t('common.please_enter_content')"
              ></q-input>
            </q-card-section>
            <q-card-section class="row items-center q-gutter-md">
              <div v-for="item in Object.keys(cmsDetail.setting.lang)" :key="item">
                <span>{{ item }}</span>
                <q-input
                  v-model="cmsDetail.setting.lang[item as LANGUAGE_TYPE.Enums]"
                  dense
                  outlined
                  class="cms-form-input"
                  :placeholder="$t('common.please_enter_content')"
                ></q-input>
              </div>
            </q-card-section>
          </q-card>
        </q-form>
      </div>
    </div>
  </div>
  <div>{{ cmsDetail }}</div>
  <q-btn :to="{ name: 'CmsHomeList' }">go list</q-btn>
  <div>{{ isEditMode }}</div>
</template>

<script lang="ts" setup>
  import { ref, computed, onMounted, reactive } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useCms } from "src/composables/useCms"
  import { CMS_TYPE, LANGUAGE_TYPE } from "src/utils/constants"
  import SubPageOnlyTitle from "layouts/SubPage/OnlyTitle.vue"

  const route = useRoute()
  const { cmsDetail, initCmsDetail, handleGetCmsDetail } = useCms()
  const cmsId = computed(() => Number(route.params.id) || 0)

  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.includes("Edit")
  })

  onMounted(() => {
    console.log("cmsId", cmsId.value)
    if (isEditMode.value && cmsId.value) {
      handleGetCmsDetail(cmsId.value)
    } else {
      initCmsDetail(CMS_TYPE.Enums.HOME)
    }
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
</style>
