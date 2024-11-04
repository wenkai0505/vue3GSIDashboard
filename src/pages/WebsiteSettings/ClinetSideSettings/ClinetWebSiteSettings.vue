<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <q-form class="form-container" @submit="setSettings">
        <q-card class="q-pa-md bg-transparent" flat>
          <q-card-section class="q-pa-none q-mt-lg">
            <div>{{ $t("website_settings.gift_wallet_settings") }}</div>
            <div class="q-mt-xs link-container">
              <div class="row items-center q-gutter-md">
                <div>{{ $t("website_settings.enable_gift_wallet") }}：</div>
                <div class="enable">
                  <q-toggle
                    v-model="form.wallet_type_bonus_flag"
                    :color="form.wallet_type_bonus_flag ? 'positive' : 'negative'"
                    stack-label
                    size="lg"
                    :label="form.wallet_type_bonus_flag ? $t('common.enable') : $t('common.disable')"
                  />
                </div>
              </div>
              <div class="row items-center q-gutter-md">
                <div>{{ $t("website_settings.deduct_from_bets_first") }}：</div>
                <q-select
                  v-model="form.wallet_type_order"
                  :options="walletTypeOrderDropdownList"
                  class="select-open-lobby q-mt-xs"
                  dense
                  options-dense
                  outlined
                  emit-value
                  map-options
                />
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
  import { useCommon } from "src/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { getSettings, putSettings } from "src/api/common"
  import * as Request from "src/api/request.type"
  import type * as Response from "src/api/response.type"
  import { BONUS_WALLET_TYPE } from "src/utils/constants"

  const $q = useQuasar()
  const { t } = useI18n()
  const { numberEnumToArray } = useCommon()

  // 優先使用錢包類型
  const walletTypeOrderDropdownList = computed(() =>
    numberEnumToArray(BONUS_WALLET_TYPE.Enums).map((e) => {
      return {
        label: t(BONUS_WALLET_TYPE.LongI18nKeys[e as BONUS_WALLET_TYPE.Enums]),
        value: e
      }
    })
  )

  const isLoading = ref(false)
  const splitterModel = ref(100)
  const form = reactive<Request.PutSettings>({
    wallet_type_bonus_flag: false,
    wallet_type_order: BONUS_WALLET_TYPE.Enums.GENERALLY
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

      if ("wallet_type_bonus_flag" in result) {
        form.wallet_type_bonus_flag = result.wallet_type_bonus_flag
      }

      if ("wallet_type_order" in result) {
        form.wallet_type_order = result.wallet_type_order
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
</style>
