<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section class="q-pl-sm">
      <div class="text-subtitle1 text-bold">{{ $t("edit_form.front_end_information") }}</div>
    </q-card-section>
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-6 q-pl-sm">
          <div>{{ $t("table_header.payer_name") }}</div>
          <q-input
            v-model="form.name"
            square
            borderless
            dense
            class="edit-input"
            :placeholder="$t('common.please_enter_content')"
          />
          <div class="q-mt-lg">{{ $t("edit_form.front_end_display") }}</div>
          <div class="enable">
            <q-toggle
              v-model="form.display"
              :color="form.display ? 'positive' : 'negative'"
              :false-value="false"
              :true-value="true"
              stack-label
              size="xl"
              :label="form.display ? $t('common.enable') : $t('common.disable')"
            />
          </div>
        </div>
        <div class="col-6">
          <div>LOGO</div>
          <PreviewImage
            :parentImage="form.logoImgUrl"
            :defaultImage="addPaymentLogoDefault()"
            :aspectRatio="'200/80'"
            @update:modelValue="updateImgUrl"
            @update:imgFile="updateImgFile"
            :maxFileSize="10240000"
            imageToBase64
          />
          <div class="row justify-evenly items-center q-mt-md">
            <div>{{ $t("edit_form.add_payment_logo_tip") }}</div>
            <q-btn outline color="red" icon-right="delete_outline" @click="deleteImage">{{
              $t("common.delete")
            }}</q-btn>
          </div>
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="rounded-borders">
        <div class="q-pl-sm">
          {{ $t("edit_form.services") }}
        </div>
        <div class="row">
          <q-checkbox
            v-model="form.deposit"
            :label="$t(SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.DepositFlow])"
            class="q-mr-xl"
          />
          <!--<q-checkbox
            v-model="form.withdraw"
            :label="$t(SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.WithdrawalFlow])"
            disable
          />-->
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="rounded-borders">
        <div class="q-pl-sm">
          {{ $t("edit_form.fund_method") }}
        </div>
        <div class="row">
          <q-checkbox
            v-for="fundMethod in fundMethods"
            :key="`fundMethod-${fundMethod}`"
            v-model="form.type"
            :label="$t(FUND_METHOD_TYPE.I18nKeys[fundMethod as FUND_METHOD_TYPE.Enums])"
            :true-value="fundMethod"
            class="q-mr-xl no-indet"
          />
        </div>
      </div>
    </q-card-section>

    <q-card-section align="center">
      <q-btn color="main-color" class="q-px-xl q-py-sm" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { computed, onMounted, nextTick } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { storeToRefs } from "pinia"
  import { useCashFlowStore } from "@/stores/cashflowStore"
  import { useStepper } from "@/hook/useStepper"
  import { useImage } from "@/hook/useImage"
  import { genEnumToArray } from "@/stores/queryStore"
  import { SERVICE_TYPE, FUND_METHOD_TYPE } from "@/utils/constants"
  import { uploadPaymentImage } from "@/api/paymentGateway"
  import type * as Request from "@/api/request.type"
  import PreviewImage from "@/components/forms/PreviewImage.vue"

  const $q = useQuasar()
  const { t } = useI18n()
  const { nextPrevStep } = useStepper()
  const cashFlowStore = useCashFlowStore()

  const { gatewayItem: form } = storeToRefs(cashFlowStore)

  const fundMethods = computed(() => {
    const methods = genEnumToArray(FUND_METHOD_TYPE.Enums)
    return methods.filter(
      (method) =>
        ![
          FUND_METHOD_TYPE.Enums.ThirdPartyPayment,
          FUND_METHOD_TYPE.Enums.ApplePay,
          FUND_METHOD_TYPE.Enums.Paypal,
          FUND_METHOD_TYPE.Enums.CryptoWalletThird,
          FUND_METHOD_TYPE.Enums.ExternalChannelTransfer
        ].includes(method as FUND_METHOD_TYPE.Enums)
    )
  })
  // 上傳圖片
  const { addPaymentLogoDefault } = useImage()
  const updateImgFile = (value: File) => {
    form.value.logoImgFile = value
    form.value.logo_image_id = 0
  }
  const updateImgUrl = (value: string) => {
    form.value.logoImgUrl = value
  }
  const deleteImage = () => {
    form.value.logoImgUrl = ""
    form.value.logoImgFile = undefined
    form.value.logo_image_id = 0
  }

  const canSendApi = (): boolean => {
    if (!form.value.name) {
      $q.notify({
        type: "negative",
        message: `${t("table_header.please_enter")}${t("table_header.payer_name")}`,
        position: "top",
        timeout: 1000
      })
      return false
    }
    if (!form.value.type) {
      $q.notify({
        type: "negative",
        message: `${t("table_header.please_select")}${t("edit_form.fund_method")}`,
        position: "top",
        timeout: 1000
      })
      return false
    }
    if (!form.value.deposit && !form.value.withdraw) {
      $q.notify({
        type: "negative",
        message: t("error_msg.deposit_withdraw_is_required"),
        position: "top",
        timeout: 1000
      })
      return false
    }
    if (!form.value.logo_image_id && !form.value.logoImgFile) {
      $q.notify({
        type: "negative",
        message: t("error_msg.logo_image_is_required"),
        position: "top",
        timeout: 1000
      })
      return false
    }

    return true
  }

  const onSubmit = async () => {
    // 檢查欄位規則，不符合則return掉
    if (!canSendApi()) {
      return
    }

    if (form.value.logo_image_id) {
      nextPrevStep(true)
      return
    }

    if (form.value.logoImgFile) {
      const payload: Request.UploadPaymentImage = {
        image: form.value.logoImgFile
      }
      const { code, data, msg } = await uploadPaymentImage(payload)
      if (code !== 0) {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
        return
      }
      form.value.logo_image_id = data.image_id
      nextPrevStep(true)
    }
  }

  onMounted(() => {
    if (form.value.logo_image_id === 0) {
      nextTick(() => {
        deleteImage()
      })
    }
  })
</script>

<style lang="scss" scoped>
  @import "@/css/form.scss";
  .enable {
    width: 47%;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
</style>
