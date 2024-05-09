<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPage action-label-i18n-key="btn.edit" />
  </div>

  <div class="q-pa-md">
    <q-card class="q-pa-md memberLevelSettingsWrapper">
      <q-card-section>
        <div class="text-h6 text-bold">{{ $t("common.edit_member_level") }}</div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section>
        <div class="text-bold q-mb-md text-left">*{{ $t("table_header.level_name") }}</div>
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
                    v-model.trim="form.lang[language.current]"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </div>
              </q-tab-panel>
            </q-tab-panels>
          </div>
          <div class="col-12 col-sm q-col-gutter-md avatarWrapper">
            <div class="label text-left">{{ $t("common.vip_avatar") }}</div>
            <div class="row q-pt-none" style="padding-top: 0.3125rem; align-items: center; display: flex">
              <div class="q-mr-md avatarImg">
                <PreviewImage
                  :parentImage="form.img"
                  :defaultImage="addAvatarDefault()"
                  :aspectRatio="'52/52'"
                  @update:modelValue="updateImgUrl"
                  imageToBase64
                />
              </div>
              <!-- TODO: 是否需要拿掉 -->
              <div class="col q-mr-md text-left avatarTips">
                *{{ $t("common.vip_avatar_tip_1") }}
                <br />
                {{ $t("common.vip_avatar_tip_2") }}
              </div>
              <div class="">
                <q-btn outline color="pink-7" @click="onDeleteAvatar">
                  {{ $t("btn.remove") }}
                  <q-icon class="q-ml-xs" size="xs" name="delete" />
                </q-btn>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm">
            <div class="label text-left">{{ $t("table_header.distribution_level") }}</div>
            <q-select
              v-model="form.distribution_level"
              :options="levelList"
              dense
              outlined
              emit-value
              map-options
              color="primary"
              style="max-width: 31.25rem; padding-top: 0.625rem"
            />
          </div>
          <div class="col-12 col-sm">
            <div class="label text-left">{{ $t("table_header.remark") }}</div>
            <q-input
              v-model="form.remark"
              outlined
              dense
              hide-bottom-space
              outline
              borderless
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
      <q-card-section>
        <div class="row q-col-gutter-md">
          <!-- 晉級設置 -->
          <div class="col-12 col-md-6 q-mb-md">
            <div class="text-bold q-mb-md text-left">{{ $t("common.promotion_settings") }}</div>
            <div class="row items-center">
              <div class="text-bold q-mb-md text-left">{{ $t("table_header.promotion_calculation_method") }}</div>
              <q-option-group v-model="form.level_up_tags" :options="levelUpTags" color="primary" class="row q-mb-md" />
            </div>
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
                      v-model="form.valid_bet_amount[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>

                  <!-- 存款金額 -->
                  <q-td key="deposit_amount">
                    {{ form }}
                    <!-- <q-number
                      v-model="form.deposit_amount[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      :placeholder="$t('common.please_enter_content')"
                    /> -->
                  </q-td>

                  <!-- 晉級禮金 -->
                  <q-td key="level_up_reward">
                    <q-number
                      v-model="form.promotion_bonus[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>

                  <!-- 生日禮金 -->
                  <q-td key="birthday_reward">
                    <q-number
                      v-model="form.promotion_birthday_bonus[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </q-td>
                </tr>
              </tbody>
            </q-markup-table>
          </div>

          <!-- 取款設置 -->
          <div class="col-12 col-md-6 q-mb-md">
            <div class="text-bold q-mb-md text-left">{{ $t("table_header.withdrawal_settings") }}</div>
            <div class="row items-center">
              <div class="text-bold q-mb-md text-left">{{ $t("table_header.number_of_withdrawals") }}</div>
              <div class="col">
                <q-input
                  v-model.number="form.ratio"
                  outlined
                  dense
                  hide-bottom-space
                  style="max-width: 10rem"
                  class="text-center q-mb-md"
                >
                  <template #before>
                    <q-btn round dense flat icon="remove" @click="addRatio(-1)" />
                  </template>

                  <template #after>
                    <q-btn round dense flat icon="add" @click="addRatio(1)" />
                  </template>
                </q-input>
              </div>
            </div>
            <q-markup-table square separator="none">
              <thead class="bg-success">
                <tr>
                  <th rowspan="2">{{ $t("table_header.currency") }}</th>
                  <th colspan="3">{{ $t("table_header.withdraw_limit_by_day") }}</th>
                </tr>
                <tr>
                  <th>{{ $t("table_header.withdraw_limit_amount_by_single") }}</th>
                  <th>{{ $t("table_header.withdraw_single_day_limit") }}</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="item in currencyList" :key="item.value">
                  <!-- 幣別 -->
                  <td key="currency">
                    {{ item.label }}
                  </td>

                  <!-- 單次取款限額 -->
                  <td key="single_limit_min" style="min-width: 12rem">
                    <div class="row items-center">
                      <q-number
                        v-if="form.single_withdraw_limit[item.value]"
                        v-model="form.single_withdraw_limit[item.value].min"
                        :options="generalOptions"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        borderless
                        :placeholder="$t('common.please_enter_content')"
                      />
                      <span class="q-mx-sm">-</span>
                      <q-number
                        v-if="form.single_withdraw_limit[item.value]"
                        v-model="form.single_withdraw_limit[item.value].max"
                        :options="generalOptions"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        borderless
                        :placeholder="$t('common.please_enter_content')"
                      />
                    </div>
                  </td>

                  <!-- 單日累積上限 -->
                  <td key="single_day_limit">
                    <q-number
                      v-model="form.total_withdraw_limit[item.value]"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </td>
                </tr>
              </tbody>
            </q-markup-table>
          </div>
        </div>
      </q-card-section>

      <!-- TODO: 先跳過 存款方式設置 -->
      <q-card-section>
        <div class="col-12 col-md-6 q-mb-md">
          <div class="text-bold q-mb-md">{{ $t("common.deposit_method_settings") }}</div>

          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.depositSettings.bankList"
              :group-options="bankList"
              @update:parentValue="handelBankCardTags"
              :selectAllLabel="$t('table_header.bank_card')"
            />
          </div>

          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.depositSettings.electronWalletList"
              :group-options="electronWalletList"
              @update:parentValue="handelElectronicWalletTags"
              :selectAllLabel="$t('table_header.electronic_wallet')"
            />
          </div>

          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.depositSettings.thirdPayList"
              :group-options="thirdPayList"
              @update:parentValue="handelThirdPaymentTags"
              :selectAllLabel="$t('table_header.third_party_payment')"
            />
          </div>
        </div>
      </q-card-section>

      <!-- TODO: 先跳過 取款方式設置 -->
      <q-card-section>
        <div class="col-12 col-md-6 q-mb-md">
          <div class="text-bold q-mb-md">{{ $t("common.withdrawal_method_settings") }}</div>

          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.withdrawSettings.bankList"
              :group-options="bankList"
              @update:parentValue="handelWithdrawBankCardTags"
              :selectAllLabel="$t('table_header.bank_card')"
            />
          </div>

          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.withdrawSettings.electronWalletList"
              :group-options="electronWalletList"
              @update:parentValue="handelWithdrawElectronicWalletTags"
              :selectAllLabel="$t('table_header.electronic_wallet')"
            />
          </div>

          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.withdrawSettings.thirdPayList"
              :group-options="thirdPayList"
              @update:parentValue="handelWithdrawThirdPaymentTags"
              :selectAllLabel="$t('table_header.third_party_payment')"
            />
          </div>
        </div>
      </q-card-section>

      <q-card-actions class="row q-gutter-md item-center justify-center">
        <q-btn style="min-width: 12rem" outline :label="$t('btn.cancel')" color="primary" @click="onCancel" />
        <q-btn
          style="min-width: 12rem"
          :label="$t('btn.check')"
          color="primary"
          :loading="loading"
          class="q-ml-md"
          @click="onSubmit"
        />
      </q-card-actions>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed, watch } from "vue"
  import { useQuasar } from "quasar"
  import { useRouter, useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import { useImage } from "@/hook/useImage"
  import { useForm } from "@/hook/useForm"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import SubPage from "layouts/SubPage/Index.vue"
  import { CURRENCY_TYPE, LANGUAGE_TYPE, LEVEL_UP_TYPE, MEMBER_LEVEL } from "@/utils/constants"
  import { getMemberLevelDetail, updateMemberLevelSettings } from "@/api/memberLevel"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import type * as Request from "@/api/request.type"

  const $q = useQuasar()
  const router = useRouter()
  const route = useRoute()
  const { t } = useI18n()
  const { moneyFormat } = useCommon()
  const { search, tableData } = useSearch(getMemberLevelDetail)
  const { addAvatarDefault } = useImage()
  const { convertValuesToNumber } = useForm()

  const generalOptions = {
    min: 0,
    precision: "0",
    nullValue: "0"
  }
  const languageList = computed(() => {
    const languageList = Object.values(LANGUAGE_TYPE.Enums)
    return languageList.map((e) => {
      const label = t(`${LANGUAGE_TYPE.I18nKeys[e]}`)
      const value = e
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

  const memberLevelId = ref(0)
  const loading = ref(false)
  const form = reactive<Request.AddMemberLevel>({
    remark: "",
    img: "",
    lang: {
      en: "",
      th: "",
      id: "",
      vi: "",
      "zh-cn": "",
      "zh-tw": ""
    },
    ratio: 0,
    level_up_tags: 0,
    distribution_level: 0,
    valid_bet_amount: {},
    deposit_amount: {},
    promotion_bonus: {},
    promotion_birthday_bonus: {},
    single_withdraw_limit: {},
    total_withdraw_limit: {},
    withdraw_count: {},
    deposit_method: {},
    withdraw_method: {}
  })

  function addRatio(num: number) {
    form.ratio += num
  }
  const bankList = computed(() => [
    {
      label: "銀行1",
      value: 1
    },
    {
      label: "銀行2",
      value: 2
    },
    {
      label: "銀行3",
      value: 3
    },
    {
      label: "銀行4",
      value: 4
    },
    {
      label: "銀行5",
      value: 5
    },
    {
      label: "銀行6",
      value: 6
    },
    {
      label: "銀行7",
      value: 7
    }
  ])
  const electronWalletList = computed(() => [
    {
      label: "銀行1",
      value: 1
    },
    {
      label: "銀行2",
      value: 2
    },
    {
      label: "銀行3",
      value: 3
    },
    {
      label: "銀行4",
      value: 4
    },
    {
      label: "銀行5",
      value: 5
    },
    {
      label: "銀行6",
      value: 6
    },
    {
      label: "銀行7",
      value: 7
    }
  ])
  const thirdPayList = computed(() => [
    {
      label: "銀行1",
      value: 1
    },
    {
      label: "銀行2",
      value: 2
    },
    {
      label: "銀行3",
      value: 3
    },
    {
      label: "銀行4",
      value: 4
    },
    {
      label: "銀行5",
      value: 5
    },
    {
      label: "銀行6",
      value: 6
    },
    {
      label: "銀行7",
      value: 7
    }
  ])

  const dataModel = reactive<{
    levelName: {
      [key: string]: string
    }
    remark: string
    depositSettings: {
      bankList: number[]
      electronWalletList: number[]
      thirdPayList: number[]
    }
    withdrawSettings: {
      bankList: number[]
      electronWalletList: number[]
      thirdPayList: number[]
    }
  }>({
    levelName: {},
    remark: "",
    depositSettings: {
      bankList: [],
      electronWalletList: [],
      thirdPayList: []
    },
    withdrawSettings: {
      bankList: [],
      electronWalletList: [],
      thirdPayList: []
    }
  })

  const levelList = computed(() =>
    enumToArray(MEMBER_LEVEL.Enums).map((item) => ({
      label: MEMBER_LEVEL.I18nKeys[MEMBER_LEVEL.Enums[item as keyof typeof MEMBER_LEVEL.Enums]]
        ? t(MEMBER_LEVEL.I18nKeys[MEMBER_LEVEL.Enums[item as keyof typeof MEMBER_LEVEL.Enums]])
        : t("common.unknow"),
      value: MEMBER_LEVEL.Enums[item as keyof typeof MEMBER_LEVEL.Enums]
    }))
  )

  function onDeleteAvatar() {
    form.img = ""
  }

  function updateImgUrl(value: string) {
    form.img = value
  }
  const levelUpTags = computed(() =>
    Object.values(LEVEL_UP_TYPE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(LEVEL_UP_TYPE.I18nKeys[item as keyof typeof LEVEL_UP_TYPE.I18nKeys]),
        value: item
      }))
  )

  const canSendApi = (): boolean => {
    if (!form.img) {
      $q.notify({
        type: "negative",
        message: `${t("table_header.please_select")}${t("common.vip_avatar")}`,
        position: "top",
        timeout: 1000
      })
      return false
    }
    return true
  }

  async function onSubmit() {
    if (!canSendApi()) {
      return
    }
    const withdrawCount = convertValuesToNumber(form.withdraw_count)
    const payload: Request.updateMemberLevel = {
      id: memberLevelId.value,
      img: form.img,
      lang: form.lang,
      valid_bet_amount: form.valid_bet_amount,
      promotion_bonus: form.promotion_bonus,
      promotion_birthday_bonus: form.promotion_birthday_bonus,
      deposit_amount: form.deposit_amount,
      single_withdraw_limit: form.single_withdraw_limit,
      total_withdraw_limit: form.total_withdraw_limit,
      withdraw_count: withdrawCount,
      deposit_method: form.deposit_method,
      withdraw_method: form.withdraw_method,
      remark: form.remark,
      // 預寫 等後端api
      // 派發等級
      distribution_level: form.distribution_level,
      // 晉級計算方式
      level_up_tags: form.level_up_tags,
      // 每日取款次數
      ratio: form.ratio,
      // 存款方式設置
      depositBankList: dataModel.depositSettings.bankList,
      depositElectronWalletList: dataModel.depositSettings.electronWalletList,
      depositThirdPayList: dataModel.depositSettings.thirdPayList,
      // 出款方式設置
      withdrawBankList: dataModel.depositSettings.bankList,
      withdrawElectronWalletList: dataModel.depositSettings.electronWalletList,
      withdrawThirdPayList: dataModel.depositSettings.thirdPayList
    }
    loading.value = true
    const { code, msg } = await updateMemberLevelSettings(payload)
    if (code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })

      setTimeout(() => {
        router.push({ name: "MemberLevelSetting" })
      }, 500)
    } else {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 300
      })
    }
    loading.value = false
  }

  function onCancel() {
    router.push({ name: "MemberLevelSetting" })
  }

  // TODO: 先跳過
  const handelBankCardTags = (value: number[]) => {
    dataModel.depositSettings.bankList = value
  }
  const handelElectronicWalletTags = (value: number[]) => {
    dataModel.depositSettings.electronWalletList = value
  }
  const handelThirdPaymentTags = (value: number[]) => {
    dataModel.depositSettings.thirdPayList = value
  }
  const handelWithdrawBankCardTags = (value: number[]) => {
    dataModel.withdrawSettings.bankList = value
  }
  const handelWithdrawElectronicWalletTags = (value: number[]) => {
    dataModel.withdrawSettings.electronWalletList = value
  }
  const handelWithdrawThirdPaymentTags = (value: number[]) => {
    dataModel.withdrawSettings.thirdPayList = value
  }

  onMounted(async () => {
    memberLevelId.value = parseInt(route.params.id as string)
    await search(memberLevelId.value)

    form.remark = tableData.value.remark
    form.img = tableData.value.img
    form.lang = tableData.value.lang
    form.valid_bet_amount = tableData.value.valid_bet_amount
    form.deposit_amount = tableData.value.deposit_amount
    form.promotion_bonus = tableData.value.promotion_bonus
    form.promotion_birthday_bonus = tableData.value.promotion_birthday_bonus
    form.single_withdraw_limit = tableData.value.single_withdraw_limit
    form.total_withdraw_limit = tableData.value.total_withdraw_limit
    form.withdraw_count = tableData.value.withdraw_count
    form.deposit_method = tableData.value.deposit_method
    form.withdraw_method = tableData.value.withdraw_method
  })
</script>

<style lang="scss" scoped>
  @import "@/css/memberLevelSettings.scss";
</style>
