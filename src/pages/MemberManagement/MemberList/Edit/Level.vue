<template>
  <q-card class="q-py-md no-shadow editWrapper">
    <q-form>
      <q-card-section>
        <div class="text-bold q-mb-md text-left">{{ $t("table_header.level_name") }}</div>
        <div class="row q-col-gutter-md">
          <div class="col-12 col-sm languageTabsWrapper">
            <q-tabs
              v-model="language.current"
              dense
              class="bg-transparent text-grey-8"
              active-color="main-color"
              content-class="languageTab"
              outside-arrows
            >
              <q-tab
                v-for="(lang, key) in language.list"
                :key="key"
                :name="lang.value"
                :label="lang.label"
                class="q-px-none"
                content-class="languageTabItem"
              />
            </q-tabs>

            <q-tab-panels v-model="language.current" animated swipeable>
              <q-tab-panel
                v-for="(lang, key) in language.list"
                :name="lang.value"
                :label="lang.value"
                class="q-px-none"
              >
                <div class="text-h6">
                  <q-input
                    v-model.trim="formData.lang[language.current]"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    disable
                    :placeholder="$t('common.please_enter_content')"
                  />
                </div>
              </q-tab-panel>
            </q-tab-panels>
          </div>

          <div class="col-12 col-sm">
            <div class="label text-left">{{ $t("table_header.remark") }}</div>
            <q-input
              v-model="formData.remark"
              outlined
              dense
              hide-bottom-space
              outline
              borderless
              disable
              :placeholder="$t('common.please_enter_content')"
              class="q-pt-none"
              style="max-width: 31.25rem; padding-top: 0.625rem"
            />
          </div>
        </div>
      </q-card-section>

      <q-card-section>
        <q-separator />
      </q-card-section>

      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <!-- 晉級設置 -->
          <div class="col-12 col-md-6 q-mb-md multiTable">
            <div class="text-bold q-mb-md text-left">{{ $t("common.promotion_settings") }}</div>
            <q-markup-table square separator="none">
              <thead thead class="bg-success">
                <tr>
                  <th rowspan="2">{{ $t("table_header.currency") }}</th>
                  <th colspan="2">{{ $t("table_header.level_up_condition") }}</th>
                  <th colspan="2">{{ $t("table_header.level_up_offer") }}</th>
                </tr>
                <tr>
                  <th>{{ $t("table_header.validate_bet") }}</th>
                  <th>{{ $t("table_header.deposit_amount") }}</th>
                  <th>{{ $t("table_header.level_up_reward") }}</th>
                  <th>{{ $t("table_header.birthday_reward") }}</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="item in currencyList" :key="item.value">
                  <!-- 幣別 -->
                  <td key="currency">
                    {{ item.label }}
                  </td>

                  <!-- 有效投注 -->
                  <q-td key="valid_betting">
                    <q-number
                      v-model="formData.valid_bet_amount[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>

                  <!-- 存款金額 -->
                  <q-td key="deposit_amount">
                    <q-number
                      v-model="formData.promotion_deposit[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>

                  <!-- 晉級禮金 -->
                  <q-td key="level_up_reward">
                    <q-number
                      v-model="formData.promotion_bonus[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>

                  <!-- 生日禮金 -->
                  <q-td key="birthday_reward">
                    <q-number
                      v-model="formData.promotion_birthday_bonus[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>
                </tr>
              </tbody>
            </q-markup-table>
          </div>

          <div class="col-12 col-md-6 q-mb-md multiTable">
            <div class="text-bold q-mb-md text-left">{{ $t("table_header.deposit_settings") }}</div>
            <q-markup-table square separator="none">
              <thead thead class="bg-success">
                <tr>
                  <th rowspan="2">{{ $t("table_header.currency") }}</th>
                  <th colspan="4">{{ $t("table_header.deposit_fee") }}</th>
                </tr>

                <tr>
                  <th>{{ $t("table_header.bank_card") }}</th>
                  <th>{{ $t("table_header.third_party_payment") }}</th>
                  <th>{{ $t("table_header.electronic_wallet") }}</th>
                  <th>{{ $t("table_header.audit_ratio") }}</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="item in currencyList" :key="item.value">
                  <!-- 幣別 -->
                  <td key="currency">
                    {{ item.label }}
                  </td>

                  <!-- 銀行卡 -->
                  <q-td key="deposit_bank_card">
                    <q-input
                      v-model="formData.deposit_bank_card[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>

                  <!-- 第三方支付 -->
                  <q-td key="deposit_third_payment">
                    <q-input
                      v-model="formData.deposit_third_payment[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>
                  <!--電子錢包 -->
                  <q-td key="deposit_electronic_wallet">
                    <q-input
                      v-model="formData.deposit_electronic_wallet[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>

                  <!-- 倍數 -->
                  <q-td key="deposit_audit_ratio">
                    <q-input
                      v-model="formData.deposit_audit_ratio[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>
                </tr>
              </tbody>
            </q-markup-table>
          </div>
          <!--end-->
          <div class="col-12 q-mb-md multiTable">
            <div class="text-bold q-mb-md text-left">{{ $t("table_header.withdrawal_settings") }}</div>
            <q-markup-table square separator="none">
              <thead thead class="bg-success">
                <tr>
                  <th rowspan="2">{{ $t("table_header.currency") }}</th>
                  <th colspan="2">{{ $t("table_header.withdraw_limit_by_day") }}</th>
                  <th colspan="4">{{ $t("table_header.withdrawal_fee") }}</th>
                </tr>

                <tr>
                  <th>{{ $t("table_header.withdraw_limit_amount") }}</th>
                  <th>{{ $t("table_header.withdraw_count") }}</th>
                  <th>{{ $t("table_header.bank_card") }}</th>
                  <th>{{ $t("table_header.third_party_payment") }}</th>
                  <th>{{ $t("table_header.electronic_wallet") }}</th>
                  <th>{{ $t("table_header.failure_to_meet_fees") }}</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="item in currencyList" :key="item.value">
                  <!-- 幣別 -->
                  <td key="currency">
                    {{ item.label }}
                  </td>
                  <q-td key="single_limit_min">
                    <div class="q-flex q-item-center">
                      <q-number
                        v-if="formData.single_withdraw_limit[item.value]"
                        v-model="formData.single_withdraw_limit[item.value].min"
                        :options="generalOptions"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        class="q-mr-sm"
                        disable
                        style="width: 50%"
                      />
                      <q-number
                        v-else
                        v-model="default_limit"
                        :options="generalOptions"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        class="q-mr-sm"
                        disable
                        style="width: 50%"
                      />
                      -
                      <q-number
                        v-if="formData.single_withdraw_limit[item.value]"
                        v-model="formData.single_withdraw_limit[item.value].max"
                        :options="generalOptions"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        class="q-ml-sm"
                        disable
                        style="width: 50%"
                      />
                      <q-number
                        v-else
                        v-model="default_limit"
                        :options="generalOptions"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        disable
                        class="q-ml-sm"
                        style="width: 50%"
                      />
                    </div>
                  </q-td>

                  <!-- 取款次數 -->
                  <q-td key="withdraw_num">
                    <q-number
                      v-model="formData.withdraw_count[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>

                  <!-- 銀行卡 -->
                  <q-td key="deposit_bank_card">
                    <q-input
                      v-model="formData.withdraw_bank_card[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>

                  <!-- 第三方支付 -->
                  <q-td key="deposit_third_payment">
                    <q-input
                      v-model="formData.withdraw_third_payment[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>
                  <!--電子錢包 -->
                  <q-td key="deposit_electronic_wallet">
                    <q-input
                      v-model="formData.withdraw_electronic_wallet[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>

                  <!-- 倍數 -->
                  <q-td key="deposit_audit_ratio">
                    <q-input
                      v-model="formData.withdraw_audit_ratio[item.value]"
                      :options="precision"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      disable
                      :placeholder="'0%'"
                    />
                  </q-td>
                </tr>
              </tbody>
            </q-markup-table>
          </div>
        </div>
      </q-card-section>

      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("common.deposit_method_settings") }}</div>
      </q-card-section>

      <q-card-section class="q-pt-xs" v-if="!spinShow">
        <!--
        <SelectAllOptionGroup
          :parentValue="formData.deposit_bank_card"
          :group-options="bankCardTags"
          :read-only="readOnly"
          @update:parentValue="handelBankCardTags"
          :selectAllLabel="$t('table_header.bank_card')"
        />-->
        <div v-for="(label, value) in typeList" :key="value">
          <SelectAllOptionGroup
            :parentValue="formData.deposit_label"
            :group-options="getDepositList(value)"
            :read-only="readOnly"
            @update:parentValue="handelDepositTags"
            :selectAllLabel="label"
          />
        </div>
      </q-card-section>

      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("common.withdrawal_method_settings") }}</div>
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div v-for="(label, value) in typeList" :key="value">
          <SelectAllOptionGroup
            :parentValue="formData.withdraw_label"
            :group-options="getWithdrawList(value)"
            :read-only="readOnly"
            @update:parentValue="handelWithdrawTags"
            :selectAllLabel="label"
          />
        </div>
      </q-card-section>

      <q-card-actions v-if="!readOnly" class="q-py-md" align="center">
        <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
          {{ $t("btn.cancel") }}
        </q-btn>
        <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
      </q-card-actions>
    </q-form>
  </q-card>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { getMemberLevel, getMemberDetail, getPaymentTypeList, getGatewayList } from "@/api/member"
  import { QTableProps } from "quasar"
  import type { MemberInfoLevelItem } from "@/api/response.type"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import { CURRENCY_TYPE, LANGUAGE_TYPE } from "@/utils/constants"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const store = useQueryStore()
  const default_limit = ref(0)
  const readOnly = ref(true)
  const spinShow = ref(true)
  const languageList = computed(() => {
    const languageList = store.langList
    return languageList.map((e) => {
      const label = e.label
      const value = e.value
      return {
        label,
        value
      }
    })
  })
  const language = reactive({
    list: languageList,
    current: languageList.value[0].value
  })

  const { enumToArray } = useCommon()
  const currencyList = computed(() => {
    const currencies: CURRENCY_TYPE.Enums[] = enumToArray(CURRENCY_TYPE.Enums)

    return currencies.map((e) => {
      const currencyId = CURRENCY_TYPE.Enums[e] as any as CURRENCY_TYPE.Enums
      const label = t(CURRENCY_TYPE.I18nKeys[currencyId as CURRENCY_TYPE.Enums])
      const value = e
      return { label, value }
    })
  })

  const generalOptions = {
    min: 0,
    precision: "0",
    nullValue: "0"
  }
  const precision = {
    min: "0%",
    precision: "0%",
    nullValue: "0%"
  }
  const form = reactive<MemberInfoLevelItem>([
    {
      lang: {
        en: "Test",
        th: "",
        id: "",
        vi: "",
        "zh-cn": "",
        "zh-tw": "測試"
      },
      remark: "",
      //先塞假資料 待API
      valid_bet_amount: { USD: "10000" },
      promotion_deposit: { USD: "10000" },
      promotion_bonus: { USD: "10000" },
      deposit_amount: { USD: "10000" },
      promotion_birthday_bonus: { USD: "10000" },
      deposit_bank_card: { USD: "10%" },
      deposit_electronic_wallet: { USD: "10%" },
      deposit_third_payment: { USD: "10%" },
      deposit_audit_ratio: { USD: "10%" },
      single_withdraw_limit: {
        USD: {
          max: "200",
          min: "100"
        }
      },
      total_withdraw_limit: {
        USD: "10000"
      },
      withdraw_count: {
        USD: 100
      },
      withdraw_bank_card: { USD: "10%" },
      withdraw_electronic_wallet: { USD: "10%" },
      withdraw_third_payment: { USD: "10%" },
      withdraw_audit_ratio: { USD: "10%" },
      deposit_label: [1, 2],
      withdraw_label: [3, 4]
    }
  ])

  function goBack() {
    router.back()
  }

  const [formData] = form
  let typeList = reactive({})
  let depositList = reactive([])
  let withdrawList = reactive([])
  onMounted(async () => {
    await store.getLangList()
    try {
      const memberLevel = await getMemberInfo(parseInt(route.params.id as string))
      typeList = await getTypeList()

      //待API完成
      /*const getTypeDetailPromises = Object.keys(typeList).map((id) => getTypeDetail(id))
      await Promise.all(getTypeDetailPromises)*/
      /*測試用*/
      const getTypeDetailPromises = await getTypeDetail(1)

      await getMemberLevelDetail(memberLevel)
    } catch (error) {
      // 取得資料失敗則踢回上一頁
      //goBack()
    }
  })
  //取得充值提款的支付類型列表
  const getTypeList = async () => {
    try {
      //const list = await getPaymentTypeList()
      //假資料
      const list = {
        "1": t("table_header.money_transfer"),
        "2": t("table_header.electronic_wallet"),
        "3": t("table_header.third_party_payment")
      }
      return list
    } catch (error) {
      //goBack()
    }
  }
  //取得該筆存提款的清單(用支付類型列表來取得
  const getTypeDetail = async (id: number) => {
    try {
      //const detail = await getGatewayList(id)
      //假資料
      const detail = [
        {
          id: 1,
          name: t("bank_card.farmers"),
          type: 1,
          display: true,
          deposit: true,
          withdraw: true,
          currency: 1,
          operational_status: false
        },
        {
          id: 2,
          name: t("bank_card.hsbc"),
          type: 1,
          display: true,
          deposit: true,
          withdraw: true,
          currency: 1,
          operational_status: false
        },
        {
          id: 3,
          name: t("electronic_wallet.gc"),
          type: 2,
          display: true,
          deposit: true,
          withdraw: true,
          currency: 1,
          operational_status: false
        },
        {
          id: 4,
          name: t("electronic_wallet.go"),
          type: 3,
          display: true,
          deposit: true,
          withdraw: true,
          currency: 1,
          operational_status: false
        }
      ]
      //整理出充值跟提款各要顯示的列表
      detail.forEach((item) => {
        if (item.deposit && item.withdraw) {
          depositList.push(item)
          withdrawList.push(item)
        } else if (item.deposit) {
          depositList.push(item)
        } else if (item.withdraw) {
          withdrawList.push(item)
        }
      })

      return detail
    } catch (error) {
      // goBack()
    }
  }
  //取得層級資料
  const getMemberLevelDetail = async (id: number) => {
    try {
      const sendData = {
        id: id
      }
      const { data } = await getMemberLevel(sendData)
      spinShow.value = false

      if (!data || !Object.keys(data).length) {
        //goBack()
        return
      }
      formData.remark = "OK"
    } catch (error) {
      // goBack()
    }
  }

  const getMemberInfo = async (id: number) => {
    const sendData = {
      id: id
    }
    const { data } = await getMemberDetail(sendData)
    if (!data || !Object.keys(data).length) {
      goBack()
      return
    }

    return data.member_level
  }
  //選出充值各type的值
  const getDepositList = (type: number) => {
    const filteredData = depositList.filter((item) => item.type === parseInt(type))
    const transformedData = filteredData.map(({ id, name }) => ({ label: name, value: id }))
    return transformedData
  }

  const getWithdrawList = (type: number) => {
    const filteredData = withdrawList.filter((item) => item.type === parseInt(type))
    const transformedData = filteredData.map(({ id, name }) => ({ label: name, value: id }))
    return transformedData
  }

  const handelDepositTags = (value: number[]) => {
    console.log(value)
    //formData.deposit_label = value
  }
  const handelWithdrawTags = (value: number[]) => {
    console.log(value)
    //formData.deposit_label = value
  }
  const promotionTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "validate_bet",
      label: t("table_header.validate_bet"),
      field: "validate_bet",
      sortable: false,
      align: "center"
    },
    {
      name: "deposit_amount",
      label: t("table_header.deposit_amount"),
      field: "deposit_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "level_up_reward",
      label: t("table_header.level_up_reward"),
      field: "level_up_reward",
      sortable: false,
      align: "center"
    },
    {
      name: "birthday_reward",
      label: t("table_header.birthday_reward"),
      field: "birthday_reward",
      sortable: false,
      align: "center"
    }
  ])
  const withdrawalSettingsTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "bank_card",
      label: t("table_header.bank_card"),
      field: "bank_card",
      sortable: false,
      align: "center"
    },
    {
      name: "third_party_payment",
      label: t("table_header.third_party_payment"),
      field: "third_party_payment",
      sortable: false,
      align: "center"
    },
    {
      name: "electronic_wallet",
      label: t("table_header.electronic_wallet"),
      field: "electronic_wallet",
      sortable: false,
      align: "center"
    },
    {
      name: "audit_ratio",
      label: t("table_header.audit_ratio"),
      field: "audit_ratio",
      sortable: false,
      align: "center"
    }
  ])
  const WithdrawLimitTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "withdraw_limit_amount",
      label: t("table_header.withdraw_limit_amount"),
      field: "withdraw_limit_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "withdraw_count",
      label: t("table_header.withdraw_count"),
      field: "withdraw_count",
      sortable: false,
      align: "center"
    },
    {
      name: "bank_card",
      label: t("table_header.bank_card"),
      field: "bank_card",
      sortable: false,
      align: "center"
    },
    {
      name: "third_party_payment",
      label: t("table_header.third_party_payment"),
      field: "third_party_payment",
      sortable: false,
      align: "center"
    },
    {
      name: "electronic_wallet",
      label: t("table_header.electronic_wallet"),
      field: "electronic_wallet",
      sortable: false,
      align: "center"
    },
    {
      name: "failure_to_meet_fees",
      label: t("table_header.failure_to_meet_fees"),
      field: "failure_to_meet_fees",
      sortable: false,
      align: "center"
    }
  ])
  function onCancel() {
    router.push({ name: "MemberList" })
  }

  /*const $q = useQuasar()
    const isLoading = ref(false)
    function onSubmit() {
      isLoading.value = true
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })

      // 待確定修改後是否退回到會員列表
      setTimeout(() => {
        router.push({ name: "MemberList" })
        isLoading.value = false
      }, 500)
    }*/

  /* const handelBankCardTags = (value: number[]) => {
      formData.deposit_bank_card = value
    }
    const handelElectronicWalletTags = (value: number[]) => {
      formData.deposit_electronic_wallet = value
    }
    const handelThirdPaymentTags = (value: number[]) => {
      formData.deposit_third_payment = value
    }
    const handelWithdrawBankCardTags = (value: number[]) => {
      formData.withdraw_bank_card = value
    }
    const handelWithdrawElectronicWalletTags = (value: number[]) => {
      formData.withdraw_electronic_wallet = value
    }
    const handelWithdrawThirdPaymentTags = (value: number[]) => {
      formData.withdraw_third_payment = value
    }*/
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  ::v-deep(.q-tab) {
    width: 10%;
    flex: 0 0 auto;
  }

  .q-tab-panel {
    padding: 0 0 0 0;
  }

  /*輸入框相關*/
  ::v-deep(.q-field--outlined .q-field__control) {
    border-radius: 7px;
  }

  ::v-deep(.q-field--outlined .q-field__control:before) {
    border: 1px solid rgba(0, 0, 0, 0.24) !important;
    transition: border-color 0.36s cubic-bezier(0.4, 0, 0.2, 1) !important;
  }

  ::v-deep(.q-field--outlined .q-field__control:hover:before) {
    border: 1px solid rgba(0, 0, 0, 0.24);
    box-shadow: unset;
  }

  ::v-deep(.q-field--disabled .q-field__control) {
    background-color: rgba(194, 194, 202, 0.3);
  }

  /*輸入框相關 end*/

  /* .q-field--outlined .q-field__control:hover:before {
    border: none !important;
    box-shadow: 0px 6px 12px #4a54605f;
  }*/
  .multiTable {
    .no-hover .q-td:hover,
    .no-hover .q-tr:hover {
      background-color: transparent !important;
      color: inherit !important;
    }
    .q-item-center {
      align-items: center;
    }
    .no-box-shadow {
      box-shadow: none;
    }
    ::v-deep(.q-table) {
      border: none !important;
    }
    .q-table__container .q-table tbody tr:nth-child(even) {
      background-color: initial !important;
    }

    ::v-deep(.q-field__native, .q-field__input) {
      text-align: end !important;
    }
    ::v-deep(.q-field--outlined .q-field__control) {
      background: rgba(194, 194, 202, 0.4);
      border-radius: 6px;
      //height: 36px;
    }
    ::v-deep(.q-field__input) {
      text-align: end;
    }

    ::v-deep(.q-table th) {
      padding: 0 0 0 0 !important;
      border-top: white 1px solid;
    }
    ::v-deep(.q-table td) {
      border-bottom: #dbe0f2 1px solid;
      border-top: #dbe0f2 1px solid;
    }
    ::v-deep(.q-table__container .q-table tbody tr td:not(:last-child)) {
      border-right: 0 !important;
    }
    ::v-deep(.q-table__container .q-table thead) {
      background-color: #652dcc !important;
      color: white;
    }
  }
</style>
