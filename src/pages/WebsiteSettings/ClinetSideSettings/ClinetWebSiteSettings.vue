<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <div class="msk" v-if="!permission.edit"></div>
      <q-form class="form-container" @submit="setSettings">
        <q-card class="q-pa-md bg-transparent" flat>
          <q-card-section class="row q-gutter-xl q-pa-none">
            <div>
              <div>{{ $t("website_settings.open_lobby_mode") }}</div>
              <q-select
                v-model="form.open_lobby_mode"
                :options="openLobbyModeDropdownList"
                class="select-open-lobby q-mt-xs"
                dense
                options-dense
                outlined
                emit-value
                map-options
              />
            </div>
            <div class="q-pl-xl">
              <div>{{ $t("website_settings.require_withdrawal_password") }}</div>
              <div class="enable q-mt-xs">
                <q-toggle
                  v-model="form.require_withdrawal_password"
                  :color="form.require_withdrawal_password ? 'positive' : 'negative'"
                  :false-value="WITHDRAWAL_PASSWORD.Enums.NoRequire"
                  :true-value="WITHDRAWAL_PASSWORD.Enums.Require"
                  stack-label
                  size="lg"
                  :label="form.require_withdrawal_password ? $t('common.enable') : $t('common.disable')"
                />
              </div>
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mt-lg">
            <div>{{ $t("website_settings.customer_support_links") }}</div>
            <div class="q-mt-xs link-container">
              <div v-for="linkKey in Object.keys(form.customer_support_links)" :key="linkKey" class="link-row">
                <div class="title">{{ $t(`website_settings.${linkKey}`) }}</div>
                <div class="row q-gutter-md items-end no-wrap">
                  <div class="enable">
                    <q-toggle
                      v-model="form.customer_support_links[linkKey as  LinksKey].enable"
                      :color="form.customer_support_links[linkKey as  LinksKey].enable ? 'positive' : 'negative'"
                      :false-value="false"
                      :true-value="true"
                      stack-label
                      size="lg"
                      :label="form.customer_support_links[linkKey as  LinksKey].enable ? $t('common.enable') : $t('common.disable')"
                    />
                  </div>
                  <q-input
                    v-model="form.customer_support_links[linkKey as  LinksKey].url"
                    dense
                    outlined
                    class="input-url"
                    :placeholder="$t('common.please_enter_link')"
                    lazy-rules
                    :rules="[(val) => isUrlHttp(val) || $t('error_msg.invalid_link_format')]"
                  ></q-input>
                </div>
              </div>
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mt-xl row justify-end">
            <q-btn color="primary" class="submit-btn" type="submit" :loading="isLoading">{{ $t("btn.save") }}</q-btn>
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
  import isUrlHttp from "is-url-http"
  import { useCommon } from "src/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { getSettings, putSettings } from "src/api/common"
  import * as Request from "src/api/request.type"
  import type * as Response from "src/api/response.type"
  import { WITHDRAWAL_PASSWORD, OPEN_LOBBY_MODE } from "src/utils/constants"
  import { usePermission } from "@/hook/usePermission"

  type LinksKey = keyof Request.PutSettings["customer_support_links"]
  const $q = useQuasar()
  const { t } = useI18n()
  const { stringEnumToArray } = useCommon()
  // 活動類型
  const openLobbyModeDropdownList = computed(() =>
    stringEnumToArray(OPEN_LOBBY_MODE.Enums).map((e) => {
      return {
        label: t(OPEN_LOBBY_MODE.I18nKeys[e as OPEN_LOBBY_MODE.Enums]),
        value: e
      }
    })
  )
  const { permission } = usePermission()
  const isLoading = ref(false)
  const splitterModel = ref(100)
  const form = reactive<Request.PutSettings>({
    require_withdrawal_password: WITHDRAWAL_PASSWORD.Enums.Require,
    customer_support_links: {
      live_chat: {
        url: "",
        enable: false
      },
      line: {
        url: "",
        enable: false
      },
      telegram: {
        url: "",
        enable: false
      }
    },
    open_lobby_mode: OPEN_LOBBY_MODE.Enums.NEW_TAB
  })

  async function setSettings() {
    const { search, status } = useSearch(putSettings)
    isLoading.value = true
    await search(form)
    isLoading.value = false

    if (status) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  onMounted(async () => {
    const { search, tableData, status } = useSearch(getSettings)
    isLoading.value = true
    await search()
    isLoading.value = false

    if (status) {
      const result = tableData.value as Response.GetSettings

      if ("withdrawal_password" in result) {
        form.require_withdrawal_password = result.withdrawal_password
      }

      if ("open_lobby_mode" in result) {
        form.open_lobby_mode = result.open_lobby_mode
      }

      if ("customer_support_links" in result) {
        const links = JSON.parse(result.customer_support_links)
        Object.keys(links).forEach((link) => {
          const linksKey = link as LinksKey
          form.customer_support_links[linksKey] = links[linksKey]
        })
      }
    }
  })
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
      width: 29.9375rem;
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
      :deep(.q-field__bottom) {
        bottom: -1rem;
      }
    }
    .enable {
      border: 1px solid #c2c2ca;
      border-radius: 6px;
      padding-right: 45px;
    }
    .link-container {
      width: 43.75rem;
      border: 1px solid #c2c2ca;
      border-radius: 0.5rem;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      .link-row {
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: #040207e0;
      }
    }
    .submit-btn {
      width: 12rem;
      height: 2.875rem;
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
</style>
