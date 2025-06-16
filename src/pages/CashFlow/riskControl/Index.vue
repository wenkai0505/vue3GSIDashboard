<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form class="form-container">
        <q-card-section class="row q-mb-md">
          <div class="q-mb-md">
            <q-btn
              outline
              color="main-color"
              class="b-radius-30 q-mr-md q-mt-md"
              :class="{ 'bg-main-color': Number(item.value) === Number(selectedCurrency) }"
              v-for="item in queryStore.currencyList"
              :key="item.value"
              @click="setCurrency(item.value)"
            >
              {{ $t(item.label) }}
            </q-btn>
          </div>
          <div class="custom-select-box">
            <div class="q-mr-md">{{ $t("risk_control_settings.withdrawal_risk_control_toggle") }}</div>
            <!--<q-toggle
              v-model="settingForm.member_bank_register"
              color="green"
              :false-value="0"
              :true-value="1"
              keep-color
            />-->
          </div>
        </q-card-section>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted, watchEffect } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useCommon } from "src/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useSiteStore } from "src/stores/siteStore"
  import { getWebSiteRegSetting, updateWebSiteRegSetting } from "src/api/webSiteSetting"
  import * as Request from "src/api/request.type"
  import type * as Response from "src/api/response.type"
  import { REGMETHOD, MEMBER_COLUMN_NAME, LANGUAGE_TYPE, REGISTER_METHOD } from "src/utils/constants"
  import { usePermission } from "@/hook/usePermission"
  import { storeToRefs } from "pinia"
  import { useQueryStore } from "@/stores/queryStore"

  type ServiceKey = keyof Request.PutSettings["customer_services"]
  const $q = useQuasar()
  const { t } = useI18n()
  const queryStore = useQueryStore()

  const siteStore = useSiteStore()
  const { permission } = usePermission()
  const isLoading = ref(false)
  const splitterModel = ref(100)

  const selectedCurrency = ref(0)
  // 註冊類型
  const { numberEnumToArray } = useCommon()

  const form = ref<Response.GetRiskControl[]>([
    {
      currency_id: 33,
      agent_id: 102,
      is_enabled: true,
      conditions: {
        is_first_withdrawal: true,
        is_bonus_before: false,
        is_withdrawal_gt_deposit: true,
        is_amount_threshold: true,
        withdrawal_amount_threshold: "50.0000"
      },
      remark: "美元針對代理A的風控規則。",
      created_at: "2025-06-15T10:00:00Z",
      updated_at: "2025-06-16T10:30:00Z"
    },
    {
      currency_id: 35,
      agent_id: 102,
      is_enabled: true,
      conditions: {
        is_first_withdrawal: true,
        is_bonus_before: false,
        is_withdrawal_gt_deposit: true,
        is_amount_threshold: true,
        withdrawal_amount_threshold: "50.0000"
      },
      remark: "美元針對代理A的風控規則。",
      created_at: "2025-06-15T10:00:00Z",
      updated_at: "2025-06-16T10:30:00Z"
    }
  ])

  onMounted(async () => {
    isLoading.value = true
    await queryStore.getCurrencyList()
    console.log(queryStore.currencyList)
    Promise.all([getWebSiteRegSetting()])
      .then(([regData]) => {
        selectedCurrency.value = queryStore.currencyList[0].value
        isLoading.value = false
      })
      .catch((e: any) => {})
  })

  const setCurrency = (value: any) => {
    selectedCurrency.value = value
    console.log(selectedCurrency.value)
    /*gameTypePercent.value[index] = 0
    selectedSetCurrency.value[index] = value*/
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .form-container {
    .custom-select-box {
      display: flex;
      align-items: center;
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

  .bg-main-color {
    background: $mainColor !important;
    color: white !important;
  }
</style>
