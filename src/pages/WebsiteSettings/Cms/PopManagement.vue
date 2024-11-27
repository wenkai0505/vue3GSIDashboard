<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <div class="msk" v-if="!permission.edit"></div>
      <q-form class="form-container" @submit="setSettings">
        <q-card class="q-pa-md bg-transparent" flat>
          <q-card-section class="q-pa-none q-mt-lg">
            <div>{{ $t("website_settings.gift_wallet_settings") }}</div>
            <div class="q-mt-xs link-container">
              <div class="row items-center q-gutter-md">
                <div>{{ $t("website_settings.enable_gift_wallet") }}：</div>
                <div class="enable">
                  <q-toggle
                    v-model="form.age_confirmation"
                    :color="form.age_confirmation ? 'positive' : 'negative'"
                    :false-value="0"
                    :true-value="1"
                    stack-label
                    size="lg"
                    :label="form.age_confirmation ? $t('common.enable') : $t('common.disable')"
                  />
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
  import { ref, reactive, computed, onMounted, watchEffect } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useCommon } from "src/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useSiteStore } from "src/stores/siteStore"
  import { getSettings, putSettings } from "src/api/common"
  import * as Request from "src/api/request.type"
  import type * as Response from "src/api/response.type"

  import { usePermission } from "@/hook/usePermission"

  type ServiceKey = keyof Request.PutSettings["customer_services"]
  const $q = useQuasar()
  const { t } = useI18n()
  const { langList } = useSiteStore()
  const { stringEnumToArray, numberEnumToArray } = useCommon()

  const { permission } = usePermission()
  const isLoading = ref(false)
  const splitterModel = ref(100)
  const form = reactive<{ age_confirmation: number }>({
    // require_withdrawal_password: WITHDRAWAL_PASSWORD.Enums.Require,
    age_confirmation: 0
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
      form.age_confirmation = result.age_confirmation
    }
  })
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .form-container {
    max-width: 100%;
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
