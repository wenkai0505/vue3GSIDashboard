<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.edit_payment") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section>
          <div class="text-h6 text-bold">{{ $t("edit_form.front_end_information") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-xl">
            <div class="col-6">
              <div>{{ $t("table_header.payer_name") }}</div>
              <q-input v-model="form.name" outlined />
              <div class="enable q-mt-md">
                <q-toggle
                  v-model="form.status"
                  :color="form.status ? 'positive' : 'negative'"
                  :false-value="0"
                  :true-value="1"
                  stack-label
                  :loading="spinShow"
                  :label="form.status ? $t('common.enable') : $t('common.disable')"
                  size="xl"
                />
              </div>
            </div>
            <div class="col-6">
              <div>LOGO</div>
              <PreviewImage
                :parentImage="form.logo"
                :defaultImage="addPaymentLogoDefault()"
                :aspectRatio="'200/80'"
                @update:modelValue="updateLogoImgUrl"
                :maxFileSize="10240000"
              />
              <div class="row justify-evenly items-center q-mt-md">
                <div>{{ $t("edit_form.add_payment_logo_tip") }}</div>
                <q-btn outline color="red" icon-right="delete_outline" @click="deleteLogoImage">{{
                  $t("common.delete")
                }}</q-btn>
              </div>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="q-pa-sm rounded-borders">
            {{ $t("edit_form.services") }}
            <q-option-group
              name="accepted_genres"
              v-model="form.services"
              :options="servicesOptions"
              type="checkbox"
              color="primary"
              inline
              dense
            />
          </div>
        </q-card-section>
        <q-card-section>
          <div class="q-pa-sm rounded-borders">
            {{ $t("edit_form.fund_method") }}
            <q-option-group
              name="accepted_genres"
              v-model="form.fundMethod"
              :options="fundMethodOptions"
              type="checkbox"
              color="primary"
              inline
              dense
            />
          </div>
        </q-card-section>
        <q-card-section>
          <div class="text-h6 text-bold">{{ $t("edit_form.currency_and_limit_settings") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-6 p_select">
              <span>{{ $t("edit_form.currency") }}</span>
              <q-select outlined v-model="form.currency" emit-value map-options :options="dropdownData.currencyList" />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-6 p_select">
              <span>{{ $t("edit_form.deposit_limit") }}</span>
              <q-input v-model="form.depositMinAmount" type="number" outlined />
              <span class="q-mx-sm">~</span>
              <q-input v-model="form.depositMaxAmount" type="number" outlined />
            </div>
            <div class="col-6 p_select">
              <span>{{ $t("edit_form.withdrawal_limit") }}</span>
              <q-input v-model="form.withdrawalMinAmount" type="number" outlined />
              <span class="q-mx-sm">~</span>
              <q-input v-model="form.withdrawalMaxAmount" type="number" outlined />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="row custom">
            <div class="col-6 p_select">
              <span>{{ $t("edit_form.audit_ratio") }}</span>
              <q-input v-model="form.auditRatio" type="number" outlined class="q-mx-md" />
              <span>{{ $t("edit_form.multiple") }}</span>
            </div>
            <div class="col-6 row p_select">
              <span class="q-pt-md q-ml-sm">{{ $t("edit_form.management_fees") }}</span>
              <q-option-group v-model="form.managementMethod" :options="managementMethodOptions" color="primary">
                <template v-slot:label-0="opt">
                  <div class="row items-center">
                    <span class="custom-span">{{ opt.label }}</span>
                    <q-input
                      v-model="form.managementFees"
                      type="number"
                      outlined
                      style="margin-left: 10px"
                      :disable="form.managementMethod == 1"
                    />
                  </div>
                </template>
                <template v-slot:label-1="opt">
                  <div class="row items-center" style="margin-top: 10px">
                    <span class="custom-span">{{ opt.label }}</span>
                    <q-input
                      v-model="form.managementRatio"
                      type="number"
                      outlined
                      style="margin-left: 10px"
                      :disable="form.managementMethod == 0"
                    />
                    <span class="custom-font-size">%</span>
                  </div>
                </template>
              </q-option-group>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="row">
            <div class="col-6 p_select">
              <span>{{ $t("edit_form.usdt_rate") }}</span>
              <q-input v-model="form.usdtRate" type="number" outlined />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="text-h6 text-bold">{{ $t("edit_form.deposit_information") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row">
            <div class="col-6 p_select">
              <span>{{ $t("edit_form.branch_name") }}</span>
              <q-input v-model="form.branchName" :placeholder="t('common.please_enter_content')" outlined />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="row">
            <div class="col-6 p_select">
              <span>{{ $t("edit_form.bank_account") }}</span>
              <q-input
                v-model="form.bankAccount"
                type="number"
                :placeholder="t('common.please_enter_content')"
                outlined
              />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div>QR Code</div>
          <div class="row q-mt-sm">
            <div class="col-1">
              <PreviewImage
                :parentImage="form.qr_code"
                :defaultImage="addQrcodeDefault()"
                :aspectRatio="'100/100'"
                @update:modelValue="updateQrcodeImgUrl"
              />
            </div>
            <div class="row items-end">
              <q-btn outline color="red" icon-right="delete_outline" class="q-ml-md" @click="deleteQrcodeImage">{{
                $t("common.delete")
              }}</q-btn>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <span>{{ $t("edit_form.remark") }}</span>
          <div class="row">
            <div class="col-10">
              <q-input v-model="form.remark" type="textarea" :placeholder="t('common.please_enter_content')" outlined />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="text-h6 text-bold">{{ $t("common.block_send_tag") }}</div>
        </q-card-section>
        <q-card-section>
          <SelectAllOptionGroup
            :parentValue="form.depositBlockTag"
            :group-options="depositBlockTagOptions"
            @update:parentValue="handelBlockDepositTags"
            :selectAllLabel="$t('member_tag_type.deposit')"
            :title="$t('edit_form.block_dispatch_tag_title')"
          />
        </q-card-section>
        <q-card-section>
          <SelectAllOptionGroup
            :parentValue="form.withdrawalBlockTag"
            :group-options="withdrawalBlockTagOptions"
            @update:parentValue="handelBlockWithDrawalTags"
            :selectAllLabel="$t('member_tag_type.withdraw')"
          />
        </q-card-section>
        <q-card-section>
          <SelectAllOptionGroup
            :parentValue="form.promotionBlockTag"
            :group-options="promotionBlockTagOptions"
            @update:parentValue="handelBlockPromotionTags"
            :selectAllLabel="$t('member_tag_type.promotion')"
          />
        </q-card-section>

        <q-card-actions class="q-py-md" align="center">
          <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted, watch } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores"
  import { useImage } from "@/hook/useImage"
  import { useSearch } from "@/hook/useSearch"
  import { getAccountDetail } from "@/api/adminAccount"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import PreviewImage from "@/components/forms/PreviewImage.vue"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  interface IDropdownItem<T> {
    label: string
    value: T
  }
  const store = useQueryStore()

  const form = ref<{
    name?: string
    status?: number
    logo?: string
    services?: number[]
    fundMethod?: number[]
    currency?: number
    depositMinAmount?: number
    depositMaxAmount?: number
    withdrawalMinAmount?: number
    withdrawalMaxAmount?: number
    auditRatio?: number
    usdtRate?: number
    managementMethod?: number
    managementFees?: number
    managementRatio?: number
    branchName?: string
    bankAccount?: string
    qr_code?: string
    remark?: string
    depositBlockTag: number[]
    withdrawalBlockTag: number[]
    promotionBlockTag: number[]
  }>({
    name: "",
    status: 0,
    logo: "",
    services: [],
    fundMethod: [],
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
    remark: "",
    depositBlockTag: [],
    withdrawalBlockTag: [],
    promotionBlockTag: []
  })

  const selectAllDepositTag = ref(false)
  const selectAllWithdrawalTag = ref(false)
  const selectAllPromotionTag = ref(false)

  function goBack() {
    router.back()
  }

  const handelBlockDepositTags = (value: number[]) => {
    form.value.depositBlockTag = value
  }
  const handelBlockWithDrawalTags = (value: number[]) => {
    form.value.withdrawalBlockTag = value
  }
  const handelBlockPromotionTags = (value: number[]) => {
    form.value.promotionBlockTag = value
  }

  const servicesOptions = computed(() => [
    {
      label: t("edit_form.deposit"),
      value: 1
    },
    {
      label: t("edit_form.withdrawal"),
      value: 2
    }
  ])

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

  const fundMethodOptions = computed(() => [
    {
      label: t("edit_form.bank_transfer"),
      value: 1
    },
    {
      label: t("edit_form.qr_code"),
      value: 2
    },
    {
      label: t("edit_form.e_wallets"),
      value: 3
    },
    {
      label: t("edit_form.apple_pay"),
      value: 4
    },
    {
      label: t("edit_form.paypal"),
      value: 5
    }
  ])

  const depositBlockTagOptions = computed(() => [
    {
      label: t("member_tag_type.deposit_prohibited"),
      value: 1
    },
    {
      label: t("member_tag_type.xxx_pay_deposit_prohibited"),
      value: 2
    },
    {
      label: t("member_tag_type.label_A"),
      value: 3
    },
    {
      label: t("member_tag_type.label_A"),
      value: 4
    },
    {
      label: t("member_tag_type.label_A"),
      value: 5
    }
  ])

  const withdrawalBlockTagOptions = computed(() => [
    {
      label: t("member_tag_type.deposit_prohibited"),
      value: 1
    },
    {
      label: t("member_tag_type.xxx_pay_deposit_prohibited"),
      value: 2
    },
    {
      label: t("member_tag_type.label_A"),
      value: 3
    },
    {
      label: t("member_tag_type.label_A"),
      value: 4
    },
    {
      label: t("member_tag_type.label_A"),
      value: 5
    }
  ])

  const promotionBlockTagOptions = computed(() => [
    {
      label: t("member_tag_type.deposit_prohibited"),
      value: 1
    },
    {
      label: t("member_tag_type.xxx_pay_deposit_prohibited"),
      value: 2
    },
    {
      label: t("member_tag_type.label_A"),
      value: 3
    },
    {
      label: t("member_tag_type.label_A"),
      value: 4
    },
    {
      label: t("member_tag_type.label_A"),
      value: 5
    }
  ])

  let dropdownData = reactive({
    currencyList: [] as IDropdownItem<number>[]
  })

  // 上傳圖片
  const { addPaymentLogoDefault, addQrcodeDefault } = useImage()
  const updateLogoImgUrl = (value: string) => {
    form.value.logo = value
  }
  const deleteLogoImage = () => {
    form.value.logo = ""
  }
  const updateQrcodeImgUrl = (value: string) => {
    form.value.qr_code = value
  }
  const deleteQrcodeImage = () => {
    form.value.qr_code = ""
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getAccountDetail)

  onMounted(() => {
    store.getCurrencyList()
    store.currencyList.forEach((currency, index) => {
      dropdownData.currencyList.push({
        label: currency === "All" ? t("common.all") : currency,
        value: index
      })
    })
    //     const id = route.params.id as string

    //     Promise.all([search({ id: parseInt(id) })])
    //       .then(() => {
    //         // 查無資料則踢回上一頁
    //         if (!isSuccess.value) {
    //           goBack()
    //         }
    //         // form.account = tableData.value.account
    //         // form.name = tableData.value.name
    //         // form.update_time = tableData.value.update_time
    //         // form.permission_level = tableData.value.permission_level
    //         // form.permission_content = tableData.value.permission_content
    //         // form.enable_or_disable = tableData.value.enable_or_disable
    //         // form.status = tableData.value.status
    //         // form.phone = tableData.value.phone
    //         // form.email = tableData.value.email
    //         // form.password = tableData.value.password
    //         // form.remark = tableData.value.remark
    //         // form.verify_binding = tableData.value.verify_binding
    //       })
    //       .catch((e: any) => {
    //         // 取得資料失敗則踢回上一頁
    //         goBack()
    //       })
  })

  function onCancel() {
    router.push({ name: "CashflowManagementList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  function onSubmit() {
    console.log(form.value.depositBlockTag.length)
    // isLoading.value = true
    // $q.notify({
    //   type: "positive",
    //   message: t("message.edit_success"),
    //   position: "top",
    //   timeout: 300
    // })

    // setTimeout(() => {
    //   router.push({ name: "CashflowManagementList" })
    //   isLoading.value = false
    // }, 500)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  .p_select {
    display: flex;
    span {
      align-items: center;
      display: flex;
      margin-right: 15px;
    }
    ::v-deep(.q-select) {
      width: 55%;
    }
  }

  .custom-font-size {
    margin-left: 10px;
    font-size: 24px;
  }

  .custom-span {
    width: 100px;
  }

  .custom > .p_select > span {
    height: 50%;
  }
  ::v-deep(.q-textarea .q-field__control) {
    height: 56px;
  }
  ::v-deep(.q-select .q-field__control) {
    height: 56px;
  }

  .bg-transparent {
    box-shadow: none;
    background-color: transparent;
  }

  .flex-column {
    display: flex;
    flex-direction: column;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
  }

  .custom-box-label {
    font-family: Noto Sans TC;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0em;
    text-align: left;
    margin-bottom: 12px;
  }

  .custom-box {
    border: none;
    border-radius: 0px;
    margin-bottom: 4px;
    padding: 2px 8px;
    text-align: left;
    cursor: pointer;
    padding-top: 7px;
    padding-bottom: 7px;
    padding-left: 15px;
    border-bottom: 1px solid #c2c2ca;
    align-items: center;
    display: flex;
    justify-content: space-between;
  }
  .custom-box:last-child {
    border-bottom: none;
  }
  .enable {
    width: 47%;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }

  ::v-deep(.q-option-group) {
    margin-top: 0.625rem;
    .q-checkbox {
      margin-right: 1.25rem;
    }
  }
</style>
