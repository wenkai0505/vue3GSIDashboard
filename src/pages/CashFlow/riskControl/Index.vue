<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form class="form-container">
        <q-card-section>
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
          <div class="custom-select-box" v-if="currentFormItem">
            <div class="q-mr-md">{{ $t("risk_control_settings.withdrawal_risk_control_toggle") }} :</div>
            <q-toggle
              v-model="currentFormItem.is_enabled"
              color="green"
              :false-value="false"
              :true-value="true"
              keep-color
            />
          </div>

          <div class="column q-gutter-sm q-mt-md" v-if="currentFormItem">
            <div class="q-mr-md">{{ $t("risk_control_settings.withdrawal_risk_control_conditions") }} :</div>
            <q-checkbox
              v-model="currentFormItem.is_first_withdrawal"
              :label="$t('risk_control_settings.first_withdrawal')"
              color="main-color"
            />
            <q-checkbox
              v-model="currentFormItem.is_bonus_before"
              :label="$t('risk_control_settings.bonus_claimed')"
              color="main-color"
            />
            <q-checkbox
              v-model="currentFormItem.is_withdrawal_gt_deposit"
              :label="$t('risk_control_settings.total_withdrawal')"
              color="main-color"
            />
            <div class="row items-center">
              <q-checkbox
                v-model="currentFormItem.is_amount_threshold"
                :label="$t('risk_control_settings.withdrawal_amount_than')"
                color="main-color"
              />
              <q-input
                v-model.number="currentFormItem.withdrawal_amount_threshold"
                outlined
                dense
                style="width: 80px"
                class="q-ml-sm"
              />
            </div>
          </div>

          <!--<div class="custom-select-box" v-if="currentFormItem">
            <div class="q-mr-md">{{ $t("risk_control_settings.withdrawal_risk_control_toggle") }} :</div>
            <q-toggle
              v-model="currentFormItem.is_enabled"
              color="green"
              :false-value="false"
              :true-value="true"
              keep-color
            />
          </div>
          <div class="column q-gutter-sm q-mt-md" v-if="currentFormItem">
            <div class="q-mr-md">{{ $t("risk_control_settings.withdrawal_risk_control_conditions") }} :</div>
            <q-checkbox
              v-model="currentFormItem.conditions.is_first_withdrawal"
              :label="$t('risk_control_settings.first_withdrawal')"
              color="main-color"
            />
            <q-checkbox
              v-model="currentFormItem.conditions.is_bonus_before"
              :label="$t('risk_control_settings.bonus_claimed')"
              color="main-color"
            />
            <q-checkbox
              v-model="currentFormItem.conditions.is_withdrawal_gt_deposit"
              :label="$t('risk_control_settings.total_withdrawal')"
              color="main-color"
            />
            <div class="row items-center">
              <q-checkbox
                v-model="currentFormItem.conditions.is_amount_threshold"
                :label="$t('risk_control_settings.withdrawal_amount_than')"
                color="main-color"
              />
              <q-input
                v-model="currentFormItem.conditions.withdrawal_amount_threshold"
                outlined
                dense
                style="width: 80px"
                class="q-ml-sm"
              />
            </div>
          </div>-->
        </q-card-section>
        <q-card-actions class="q-py-md" align="center">
          <q-btn color="main-color" class="btnSubmit" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
        </q-card-actions>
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
  import { REGMETHOD } from "src/utils/constants"
  import { usePermission } from "@/hook/usePermission"
  import { storeToRefs } from "pinia"
  import { useQueryStore } from "@/stores/queryStore"
  import { getRisk, setRisk } from "@/api/paymentGateway"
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

  /* const form = ref<Response.GetRiskControl[]>([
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
         is_enabled: false,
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
     const currentFormItem = computed({
       get() {
         return form.value.find((item) => item.currency_id === Number(selectedCurrency.value))
       },
       set(newValue) {
         const index = form.value.findIndex((item) => item.currency_id === Number(selectedCurrency.value))
         if (index !== -1) {
           form.value[index] = { ...form.value[index], ...newValue }
         }
       }
     })*/
  const form = ref<Response.GetRiskControl>({
    settings: [
      {
        currency_id: 33,
        is_enabled: true,
        is_first_withdrawal: true,
        is_bonus_before: false,
        is_withdrawal_gt_deposit: true,
        is_amount_threshold: true,
        withdrawal_amount_threshold: 50
      },
      {
        currency_id: 35,
        is_enabled: false,
        is_first_withdrawal: true,
        is_bonus_before: false,
        is_withdrawal_gt_deposit: true,
        is_amount_threshold: true,
        withdrawal_amount_threshold: 50
      }
    ]
  })
  const currentFormItem = computed({
    get() {
      return form.value.settings.find((item) => item.currency_id === Number(selectedCurrency.value))
    },
    set(newValue) {
      const index = form.value.settings.findIndex((item) => item.currency_id === Number(selectedCurrency.value))
      if (index !== -1) {
        form.value.settings[index] = {
          ...form.value.settings[index],
          ...newValue
        }
      }
    }
  })
  onMounted(async () => {
    isLoading.value = true
    await queryStore.getCurrencyList()
    console.log(queryStore.currencyList)
    Promise.all([getRisk()])
      .then(([riskData]) => {
        selectedCurrency.value = queryStore.currencyList[0].value
        form.value = riskData.data
        const existingCurrencyIds = form.value.settings.map((setting) => setting.currency_id)
        queryStore.currencyList.forEach((currency) => {
          if (!existingCurrencyIds.includes(currency.value)) {
            form.value.settings.push({
              currency_id: currency.value,
              is_enabled: false,
              is_first_withdrawal: false,
              is_bonus_before: false,
              is_withdrawal_gt_deposit: false,
              is_amount_threshold: false,
              withdrawal_amount_threshold: 0
            })
          }
        })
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
  const onSubmit = async () => {
    try {
      for (let i = 0; i < form.value.settings.length; i++) {
        const threshold = form.value.settings[i].withdrawal_amount_threshold
        if (threshold === "" || isNaN(Number(threshold))) {
          form.value.settings[i].withdrawal_amount_threshold = 0
        }
      }
      const response = await setRisk(form.value)

      if (response?.code === 0) {
        $q.notify({
          type: "positive",
          message: t("message.edit_success"),
          position: "top",
          timeout: 300
        })
        setTimeout(() => {
          location.reload()
          isLoading.value = false
        }, 500)
      } else {
        $q.notify({
          type: "negative",
          message: response.msg,
          position: "top",
          timeout: 300
        })
      }
    } catch (error) {
      // Log the error response
      console.log("Error Response:", error)
    }
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable_v2.sass";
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
  ::v-deep(.q-field__control) {
    min-height: 20px;
    height: 25px;
  }
  ::v-deep(.q-field__control) {
    height: 35px;
  }
</style>
