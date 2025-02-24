<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <div class="msk" v-if="!permission.edit"></div>
      <q-form class="form-container">
        <q-card class="q-pa-md bg-transparent" flat>
          <q-card-section class="q-pa-none">
            <div>{{ $t("website_settings.member_language_department") }}</div>
            <div class="q-mt-xs lang-container column">
              <div class="langs">
                <div class="title q-mr-md">{{ $t("website_settings.open_language") }}</div>
                <div class="no-wrap q-pt-xs row">
                  <q-checkbox
                    v-for="item in lanList"
                    :key="item.value"
                    :label="item.label"
                    :val="item.value"
                    v-model="form.client.languages"
                    class="uppercase-label"
                  />
                </div>
              </div>
              <div class="langs q-mt-md">
                <div class="title q-mr-md">{{ $t("website_settings.default_language") }}</div>
                <div class="no-wrap row">
                  <q-select
                    v-model="form.client.default_language"
                    :options="lanList"
                    class="select-open-lobby"
                    dense
                    options-dense
                    outlined
                    emit-value
                    map-options
                    @update:model-value="updateDefaultLanguage($event, 'member')"
                  />
                </div>
              </div>
              <div class="langs-save q-mt-md">
                <q-btn
                  color="primary"
                  class="submit-btn"
                  type="button"
                  @click="setSettings('member')"
                  :loading="isLoading"
                  >{{ $t("btn.save") }}</q-btn
                >
              </div>
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mt-md">
            <div>{{ $t("website_settings.agent_language") }}</div>
            <div class="q-mt-xs lang-container column">
              <div class="langs">
                <div class="title q-mr-md">{{ $t("website_settings.open_language") }}</div>
                <div class="no-wrap q-pt-xs row">
                  <q-checkbox
                    v-for="item in lanList"
                    :key="item.value"
                    :label="item.label"
                    :val="item.value"
                    v-model="form.agent.languages"
                    class="uppercase-label"
                  />
                </div>
              </div>
              <div class="langs q-mt-md">
                <div class="title q-mr-md">{{ $t("website_settings.default_language") }}</div>
                <div class="no-wrap row">
                  <q-select
                    v-model="form.agent.default_language"
                    :options="lanList"
                    class="select-open-lobby"
                    dense
                    options-dense
                    outlined
                    emit-value
                    map-options
                    @update:model-value="updateDefaultLanguage($event, 'agent')"
                  />
                </div>
              </div>
              <div class="langs-save q-mt-md">
                <q-btn
                  color="primary"
                  class="submit-btn"
                  type="button"
                  @click="setSettings('agent')"
                  :loading="isLoading"
                  >{{ $t("btn.save") }}</q-btn
                >
              </div>
            </div>
          </q-card-section>
        </q-card>
      </q-form>
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useCommon } from "src/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { getLanSettings, putLanSettings, getLanSettingList } from "src/api/common"
  import * as Request from "src/api/request.type"
  import type * as Response from "src/api/response.type"
  import { LANGUAGE_TYPE } from "src/utils/constants"
  import { usePermission } from "@/hook/usePermission"
  import { useSiteStore } from "src/stores/siteStore"
  import { storeToRefs } from "pinia"

  const $q = useQuasar()
  const { t } = useI18n()

  const siteStore = useSiteStore()
  const { langList, boLangList } = storeToRefs(siteStore)

  const { permission } = usePermission()
  const isLoading = ref(false)
  const splitterModel = ref(100)

  interface Language {
    name: string
    code: string
  }
  interface TransformedLanguage {
    label: string
    value: string
  }
  const lanList = ref<TransformedLanguage[]>([])

  const form = reactive<Request.webSiteLanguageSetting>({
    client: {
      languages: [],
      default_language: "" as LANGUAGE_TYPE.Enums
    },
    agent: {
      languages: [],
      default_language: "" as LANGUAGE_TYPE.Enums
    }
  })

  async function setSettings(type: string) {
    let sendData = {
      languages: form.client.languages,
      default_language: form.client.default_language.toLowerCase() as LANGUAGE_TYPE.Enums
    }

    if (type === "agent") {
      if (form.agent.languages.length <= 0) {
        $q.notify({
          type: "positive",
          message: t("error_msg.open_lan_must_item"),
          position: "top",
          timeout: 300
        })
        return
      }
      if (!form.agent.languages.includes(form.agent.default_language.toLowerCase())) {
        $q.notify({
          type: "positive",
          message: t("error_msg.default_language_error"),
          position: "top",
          timeout: 300
        })
        return
      }
      sendData = {
        languages: form.agent.languages,
        default_language: form.agent.default_language.toLowerCase() as LANGUAGE_TYPE.Enums
      }
    } else {
      if (form.client.languages.length <= 0) {
        $q.notify({
          type: "positive",
          message: t("error_msg.open_lan_must_item"),
          position: "top",
          timeout: 300
        })
        return
      }
      if (!form.client.languages.includes(form.client.default_language.toLowerCase())) {
        $q.notify({
          type: "positive",
          message: t("error_msg.default_language_error"),
          position: "top",
          timeout: 300
        })
        return
      }
    }

    isLoading.value = true
    console.log(sendData)

    let res = await putLanSettings(sendData, type)
    if (res?.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      isLoading.value = false

      setTimeout(() => {
        location.reload()
      }, 800)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
      isLoading.value = false
    }
  }

  onMounted(async () => {
    Promise.all([getLanSettingList(), getLanSettings("member"), getLanSettings("agent")])
      .then(([lan, member, agent]) => {
        lanList.value = lan.data.map((item: Language) => ({
          label: item.code.toUpperCase(),
          value: item.code
        }))
        form.client.languages = member.data.languages
        form.client.default_language = member.data.default_language
        form.agent.languages = agent.data.languages
        form.agent.default_language = agent.data.default_language
      })
      .catch((e: any) => {})
  })
  function updateDefaultLanguage(value: any, type: string) {
    let selectedOption
    if (type === "member") {
      selectedOption = lanList.value.find((option) => option.value === value)
      form.client.default_language = selectedOption
        ? (selectedOption.label as LANGUAGE_TYPE.Enums)
        : ("" as LANGUAGE_TYPE.Enums)
    } else {
      selectedOption = lanList.value.find((option) => option.value === value)
      form.agent.default_language = selectedOption
        ? (selectedOption.label as LANGUAGE_TYPE.Enums)
        : ("" as LANGUAGE_TYPE.Enums)
    }
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .form-container {
    max-width: 57.5rem;
    .select-open-lobby {
      width: 14.125rem;
      height: 2.25rem;
      :deep(.q-field__control) {
        border-radius: 0.25rem;
        min-height: 2.25rem;
        height: 2.25rem;
        :deep(.q-field__native) {
          min-height: 2.25rem;
          height: 2.25rem;
        }
      }
      :deep(.q-field__append) {
        border-radius: 0.25rem;
        min-height: 2.25rem;
        height: 2.25rem;
      }
    }
    .input-url {
      width: 35.625rem;
      height: 2.25rem;
      :deep(.q-field__before) {
        width: 4.5625rem;
      }
      :deep(.q-field__control) {
        border-radius: 0.25rem;
        min-height: 2.25rem;
        height: 2.25rem;
        :deep(.q-field__native) {
          min-height: 2.25rem;
          height: 2.25rem;
        }
      }
      :deep(.q-field__append) {
        border-radius: 0.25rem;
        min-height: 2.25rem;
        height: 2.25rem;
      }
      :deep(.q-field__bottom) {
        bottom: -1rem;
      }
    }
    .enable {
      width: 8.5rem;
      height: 3.0625rem;
      border: 1px solid #c2c2ca;
      border-radius: 6px;
      padding-right: 45px;
      :deep(.q-toggle) {
        width: 100px;
      }
    }
    .lang-container {
      width: 43.75rem;
      border: 1px solid #c2c2ca;
      border-radius: 0.5rem;
      padding: 1.5rem;
      display: flex;
      .langs {
        display: flex;
        flex-direction: unset;
        align-items: center;
      }
      .langs-save {
        display: flex;
        justify-content: end;
      }
    }
    .submit-btn {
      width: 5rem;
      height: 1.875rem;
      font-size: 1rem;
      border-radius: 6px;
    }
  }
  .msk {
    position: absolute;
    width: 100%;
    height: 100%;
    z-index: 99;
    cursor: not-allowed;
  }

  :deep(.q-checkbox__label) {
    text-transform: uppercase;
  }
</style>
