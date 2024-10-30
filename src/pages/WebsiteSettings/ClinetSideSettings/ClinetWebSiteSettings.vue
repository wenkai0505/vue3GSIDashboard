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
              <div v-for="service in Object.keys(form.customer_services)" :key="service" class="link-row">
                <div class="title">{{ service }}</div>
                <!-- 不同的客服連結，欄位不同 -->
                <template v-if="service === CUSTOMER_SERVICES.StringKeys[CUSTOMER_SERVICES.Enums.Unus]">
                  <div class="column q-gutter-md no-wrap q-pt-xs">
                    <div class="enable">
                      <q-toggle
                        v-model="form.customer_services[service as  ServiceKey].enable"
                        :color="form.customer_services[service as  ServiceKey].enable ? 'positive' : 'negative'"
                        :false-value="false"
                        :true-value="true"
                        stack-label
                        size="lg"
                        :label="form.customer_services[service as  ServiceKey].enable ? $t('common.enable') : $t('common.disable')"
                      />
                    </div>
                    <q-input
                      v-model="form.customer_services[service as  ServiceKey].appID"
                      dense
                      outlined
                      class="input-url"
                    >
                      <template v-slot:before>
                        <span class="text-subtitle2 text-black q-pl-sm"> appID </span>
                      </template>
                    </q-input>
                    <q-input
                      v-model="form.customer_services[service as  ServiceKey].compID"
                      dense
                      outlined
                      class="input-url"
                    >
                      <template v-slot:before>
                        <span class="text-subtitle2 text-black q-pl-sm q-mr-lg"> compID </span>
                      </template>
                    </q-input>
                  </div>
                </template>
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
  import { WITHDRAWAL_PASSWORD, OPEN_LOBBY_MODE, CUSTOMER_SERVICES } from "src/utils/constants"
  import { usePermission } from "@/hook/usePermission"

  type ServiceKey = keyof Request.PutSettings["customer_services"]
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
    open_lobby_mode: OPEN_LOBBY_MODE.Enums.NEW_TAB,
    customer_services: {
      "Unus Live Chat": {
        appID: "",
        compID: "",
        enable: false
      }
    }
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

      if ("customer_services" in result) {
        const services = JSON.parse(result.customer_services)
        Object.keys(services).forEach((service) => {
          const serviceKey = service as ServiceKey
          form.customer_services[serviceKey] = services[serviceKey]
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
