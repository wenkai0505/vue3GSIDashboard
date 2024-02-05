<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section>
      <div class="text-h6 text-bold">{{ $t("edit_form.currency_and_limit_settings") }}</div>
    </q-card-section>
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="row items-center col-6 p_select">
          <span>{{ $t("edit_form.currency") }}</span>
          <q-select
            outlined
            v-model="form.currency"
            emit-value
            map-options
            :options="dropdownData.currencyList"
            square
            class="q-ml-md col-6"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="row items-center col-6 p_select">
          <span>{{ $t("edit_form.deposit_limit") }}</span>
          <q-input v-model="form.depositMinAmount" type="number" outlined square class="q-ml-md" />
          <span class="q-mx-sm">~</span>
          <q-input v-model="form.depositMaxAmount" type="number" outlined square />
        </div>
        <div class="row items-center col-6 p_select">
          <span>{{ $t("edit_form.withdrawal_limit") }}</span>
          <q-input v-model="form.withdrawalMinAmount" type="number" outlined square class="q-ml-md" />
          <span class="q-mx-sm">~</span>
          <q-input v-model="form.withdrawalMaxAmount" type="number" outlined square />
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="row custom">
        <div class="row items-center col-6 p_select">
          <span>{{ $t("edit_form.audit_ratio") }}</span>
          <q-input v-model="form.auditRatio" type="number" outlined square class="q-mx-md" />
          <span>{{ $t("edit_form.multiple") }}</span>
        </div>
        <div class="row col-6 row p_select">
          <span class="q-pt-md q-ml-sm">{{ $t("edit_form.management_fees") }}</span>
          <q-option-group
            v-model="form.managementMethod"
            :options="managementMethodOptions"
            color="primary"
            class="q-ml-md"
          >
            <template v-slot:label-0="opt">
              <div class="row items-center">
                <span class="custom-span col-3">{{ opt.label }}</span>
                <q-input
                  v-model="form.managementFees"
                  type="number"
                  outlined
                  square
                  :disable="form.managementMethod == 1"
                  class="col-7 q-mx-sm"
                />
              </div>
            </template>
            <template v-slot:label-1="opt">
              <div class="row items-center" style="margin-top: 10px">
                <span class="custom-span col-3">{{ opt.label }}</span>
                <q-input
                  v-model="form.managementRatio"
                  type="number"
                  outlined
                  square
                  :disable="form.managementMethod == 0"
                  class="col-7 q-mx-sm"
                />
                <span class="custom-font-size q-ml-xs">%</span>
              </div>
            </template>
          </q-option-group>
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="row">
        <div class="row items-center col-6 p_select">
          <span>{{ $t("edit_form.usdt_rate") }}</span>
          <q-input v-model="form.usdtRate" type="number" outlined square class="q-ml-md" />
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="text-h6 text-bold">{{ $t("edit_form.deposit_information") }}</div>
    </q-card-section>
    <q-card-section>
      <div class="row">
        <div class="row items-center col-6 p_select">
          <span>{{ $t("edit_form.branch_name") }}</span>
          <q-input
            v-model="form.branchName"
            :placeholder="t('common.please_enter_content')"
            outlined
            square
            class="q-ml-md col-9"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="row">
        <div class="row items-center col-6 p_select">
          <span>{{ $t("edit_form.bank_account") }}</span>
          <q-input
            v-model="form.bankAccount"
            type="number"
            :placeholder="t('common.please_enter_content')"
            outlined
            square
            class="q-ml-md col-9"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div>QR Code</div>
      <div class="row">
        <div class="col-2">
          <PreviewImage
            :parentImage="form.qr_code"
            :defaultImage="addQrcodeDefault()"
            :aspectRatio="'100/100'"
            @update:modelValue="updateImgUrl"
          />
        </div>
        <div class="row items-end">
          <q-btn outline color="red" icon-right="delete_outline" class="q-ml-md" @click="deleteImage">{{
            $t("common.delete")
          }}</q-btn>
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <span>{{ $t("edit_form.remark") }}</span>
      <q-input v-model="form.remark" type="textarea" :placeholder="t('common.please_enter_content')" outlined square />
    </q-card-section>
    <q-card-section align="center" class="q-mt-xl">
      <q-btn color="main-color" class="q-px-xl" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, computed } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores"
  import { useImage } from "@/hook/useImage"
  import PreviewImage from "@/components/forms/PreviewImage.vue"

  const { nextPrevStep } = useStepper()
  const { t } = useI18n()

  interface IDropdownItem<T> {
    label: string
    value: T
  }
  const store = useQueryStore()

  const form = reactive({
    currency: 1,
    depositMinAmount: 0,
    depositMaxAmount: 1,
    withdrawalMinAmount: 0,
    withdrawalMaxAmount: 1,
    auditRatio: 1,
    usdtRate: 0,
    managementMethod: 0,
    managementFees: 0,
    managementRatio: 0,
    branchName: "",
    bankAccount: "",
    qr_code: "",
    remark: ""
  })

  // 上傳圖片
  const { addQrcodeDefault } = useImage()
  const updateImgUrl = (value: string) => {
    form.qr_code = value
  }
  const deleteImage = () => {
    form.qr_code = ""
  }

  let dropdownData = reactive({
    currencyList: [] as IDropdownItem<number>[]
  })

  const managementMethodOptions = computed(() => [
    {
      label: t("edit_form.fixed_amount"),
      value: 0
    },
    {
      label: t("edit_form.ratio"),
      value: 1
    }
  ])
  onMounted(() => {
    store.getCurrencyList()
    store.currencyList.forEach((currency, index) => {
      dropdownData.currencyList.push({
        label: currency === "All" ? t("common.all") : currency,
        value: index
      })
    })
  })

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
  .add_card {
    width: 1100px;
    margin: 0 auto;
  }
</style>
