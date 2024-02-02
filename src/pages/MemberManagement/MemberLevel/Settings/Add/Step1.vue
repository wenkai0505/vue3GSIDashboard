<template>
  <q-card class="no-shadow bg-transparent memberLevelSettingsWrapper">
    <q-card-section align="center" style="max-width: 32.5rem" class="q-mx-auto">
      <div class="text-bold q-mb-md text-left">*{{ $t("table_header.level_name") }}</div>
      <div class="col-12 row q-col-gutter-md">
        <div class="col-12 col-sm languageTabsWrapper">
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
              :name="lang"
              :label="lang"
              class="q-px-none"
              content-class="languageTabItem"
            />
          </q-tabs>

          <q-tab-panels v-model="language.current" animated swipeable class="bg-transparent">
            <q-tab-panel v-for="(lang, key) in language.list" :name="lang" :label="lang" class="q-px-none">
              <div class="text-h6">
                <q-input
                  v-model.trim="dataModel.levelName[lang]"
                  outlined
                  dense
                  hide-bottom-space
                  outline
                  borderless
                  class="bg-transparent"
                  :placeholder="$t('common.please_enter_content')"
                />
              </div>
            </q-tab-panel>
          </q-tab-panels>
        </div>
        <div class="col-12 col-sm q-col-gutter-md avatarWrapper">
          <div class="label text-left">{{ $t("common.vip_avatar") }}</div>
          <div class="row q-pt-none" style="padding-top: 0.3125rem; align-items: center; display: flex">
            <div class="q-mr-md avatarImg">
              <q-icon name="cloud_upload" />
              <!-- <q-img /> -->
            </div>
            <div class="col q-mr-md text-left avatarTips">
              *{{ $t("common.vip_avatar_tip_1") }}
              <br />
              {{ $t("common.vip_avatar_tip_2") }}
            </div>
            <div class="">
              <q-btn outline color="pink-7" @click="onDeleteAvatar">
                {{ $t("btn.remove") }}
                <q-icon class="q-ml-xs" size="xs" name="delete" />
              </q-btn>
            </div>
          </div>
        </div>
      </div>
      <div class="row q-col-gutter-md">
        <div class="col-12 col-sm">
          <div class="label text-left">{{ $t("table_header.remark") }}</div>
          <q-input
            v-model="dataModel.remark"
            borderless
            dense
            hide-bottom-space
            outlined
            :placeholder="$t('common.please_enter_content')"
            class="q-pt-none"
            type="textarea"
            style="padding-top: 0.625rem"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section align="center">
      <q-btn color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { reactive, onMounted } from "vue"
  import { useStepper } from "@/hook/useStepper"

  let languageList = ["英", "泰", "印", "越", "簡", "繁"]
  const language = reactive({
    list: languageList,
    current: languageList[0]
  })

  const dataModel = reactive<{
    levelName: {
      [key: string]: string
    }
    remark: string
  }>({
    levelName: {},
    remark: ""
  })

  function onDeleteAvatar() {
    console.log("delete avatar")
  }

  const { nextPrevStep } = useStepper()

  onMounted(() => {
    console.log("step1")
  })

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/memberLevelSettings.scss";
</style>
