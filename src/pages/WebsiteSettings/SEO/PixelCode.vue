<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <div class="msk" v-if="!permission.edit"></div>
      <q-form class="form-container" @submit="handelSubmit">
        <q-card class="q-pa-md bg-transparent" flat>
          <q-card-section class="form-content">
            <template v-for="pixelCode in form.pixel_codes" :key="pixelCode.type">
              <h3 class="form-title">{{ $t(PIXEL_CODE_TYPE.I18nKeys[pixelCode.type]) }}</h3>
              <div class="form-value">
                <q-input
                  v-model="pixelCode.content"
                  dense
                  outlined
                  class="form-input"
                  :placeholder="$t('common.please_enter_content')"
                  autogrow
                ></q-input>
                <q-toggle
                  v-if="PIXEL_CODE_TYPE.ShowEnabled[pixelCode.type]"
                  v-model="pixelCode.is_enabled"
                  :color="pixelCode.is_enabled ? 'positive' : 'negative'"
                  :false-value="false"
                  :true-value="true"
                  stack-label
                  size="lg"
                  :label="pixelCode.is_enabled ? $t('common.enable') : $t('common.disable')"
                />
              </div>
            </template>
          </q-card-section>

          <q-card-section class="flex items-center justify-center gap-4">
            <q-btn color="primary" outline class="submit-btn" :loading="isLoading">{{ $t("btn.cancel") }}</q-btn>
            <q-btn color="primary" class="submit-btn" type="submit" :loading="isLoading" :disable="!permission.edit">{{
              $t("btn.check")
            }}</q-btn>
          </q-card-section>
        </q-card>
      </q-form>
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useSearch } from "@/hook/useSearch"
  import { getPixelCodes, putPixelCodes } from "src/api/pixelCodes"
  import * as Request from "src/api/request.type"
  import type * as Response from "src/api/response.type"
  import { PIXEL_CODE_TYPE } from "src/utils/constants"
  import { usePermission } from "@/hook/usePermission"

  const $q = useQuasar()
  const { t } = useI18n()

  const { permission } = usePermission()
  const isLoading = ref(false)
  const splitterModel = ref(100)

  const form = reactive<Request.PutPixelCodes>({
    pixel_codes: []
  })

  const handelGetPixelCodes = async () => {
    const { search, tableData, status } = useSearch(getPixelCodes)
    isLoading.value = true
    await search()
    isLoading.value = false

    if (status.value && tableData.value) {
      form.pixel_codes = tableData.value.map((item: Response.PixelCode) => {
        return {
          type: item.type,
          content: item.content,
          is_enabled: item.is_enabled
        }
      })
    }
  }
  async function handelSubmit() {
    const { search, status } = useSearch(putPixelCodes)
    isLoading.value = true
    await search(form)
    isLoading.value = false
    if (status.value) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  onMounted(async () => {
    await handelGetPixelCodes()
  })
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .form-container {
    max-width: 100%;

    .form-content {
      @apply grid grid-cols-[auto_1fr] gap-4 items-center;
      .form-title {
        @apply text-base font-bold;
      }

      .form-value {
        @apply flex items-center gap-4;
        .form-input {
          width: 35.625rem;
          :deep(.q-field__control) {
            border-radius: 0.25rem;
            min-height: 2.25rem;

            :deep(.q-field__native) {
              min-height: 2.25rem;
            }
          }
          :deep(.q-field__append) {
            border-radius: 0.25rem;
            min-height: 2.25rem;
          }
          :deep(.q-field__bottom) {
            bottom: -1rem;
          }
        }
      }
    }

    .submit-btn {
      width: 12rem;
      height: 2.25rem;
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
