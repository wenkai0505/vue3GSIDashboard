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
                :name="lang"
                :label="lang"
                class="q-px-none"
                content-class="languageTabItem"
              />
            </q-tabs>

            <q-tab-panels v-model="language.current" animated swipeable>
              <q-tab-panel v-for="(lang, key) in language.list" :name="lang" :label="lang" class="q-px-none">
                <div class="text-h6">
                  <q-input
                    v-model.trim="dataModel.levelName[lang]"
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
                <q-icon name="cloud_upload" />
                <!-- <q-img /> -->
              </div>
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
            <div class="label text-left">{{ $t("table_header.remark") }}</div>
            <q-input
              v-model="dataModel.remark"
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
            <q-table
              square
              hide-pagination
              :rows-per-page-options="[0]"
              :rows="tableData.level_up_settings"
              row-key="currency"
              table-header-class="bg-success"
            >
              <template #header="props">
                <q-tr :props="props">
                  <q-th rowspan="2">{{ $t("table_header.currency") }}</q-th>
                  <q-th colspan="2">{{ $t("table_header.level_up_condition") }}</q-th>
                  <q-th colspan="2">{{ $t("table_header.level_up_offer") }}</q-th>
                </q-tr>
                <q-tr>
                  <q-th>{{ $t("table_header.validate_bet") }}</q-th>
                  <q-th>{{ $t("table_header.deposit_amount") }}</q-th>
                  <q-th>{{ $t("table_header.level_up_reward") }}</q-th>
                  <q-th>{{ $t("table_header.birthday_reward") }}</q-th>
                </q-tr>
              </template>

              <template #body="props">
                <q-tr>
                  <!-- 幣別 -->
                  <q-td key="currency" :props="props">
                    {{ props.row.currency ? $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") : "" }}
                  </q-td>

                  <!-- 有效投注 -->
                  <q-td key="valid_betting" :props="props">
                    <q-input
                      v-model.number="props.row.valid_betting"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                    />
                  </q-td>

                  <!-- 存款金額 -->
                  <q-td key="deposit_amount" :props="props">
                    <q-input
                      v-model.number="props.row.deposit_amount"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                    />
                  </q-td>

                  <!-- 晉級禮金 -->
                  <q-td key="level_up_reward" :props="props">
                    <q-input
                      v-model.number="props.row.level_up_reward"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                    />
                  </q-td>

                  <!-- 生日禮金 -->
                  <q-td key="birthday_reward" :props="props">
                    <q-input
                      v-model.number="props.row.birthday_reward"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                    />
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </div>

          <!-- 取款設置 -->
          <div class="col-12 col-md-6 q-mb-md">
            <div class="text-bold q-mb-md text-left">{{ $t("table_header.withdrawal_settings") }}</div>
            <q-table
              square
              hide-pagination
              :rows-per-page-options="[0]"
              :rows="tableData.withdraw_settings"
              row-key="currency"
              table-header-class="bg-success"
            >
              <template #header="props">
                <q-tr :props="props">
                  <q-th rowspan="2">{{ $t("table_header.currency") }}</q-th>
                  <q-th colspan="3">{{ $t("table_header.withdraw_limit_by_day") }}</q-th>
                </q-tr>
                <q-tr>
                  <q-th>{{ $t("table_header.withdraw_limit_amount_by_single") }}</q-th>
                  <q-th>{{ $t("table_header.withdraw_single_day_limit") }}</q-th>
                  <q-th>{{ $t("table_header.withdraw_count") }}</q-th>
                </q-tr>
              </template>

              <template #body="props">
                <q-tr>
                  <!-- 幣別 -->
                  <q-td key="currency" :props="props">
                    {{ props.row.currency ? $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") : "" }}
                  </q-td>

                  <!-- 單次取款限額 -->
                  <q-td key="single_limit_min" :props="props" style="min-width: 12rem">
                    <div class="row items-center">
                      <q-input
                        v-model.number="props.row.single_limit_min"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        borderless
                        class="col"
                      />
                      <span class="q-mx-sm">-</span>
                      <q-input
                        v-model.number="props.row.single_limit_max"
                        outlined
                        dense
                        hide-bottom-space
                        outline
                        borderless
                        class="col"
                      />
                    </div>
                  </q-td>

                  <!-- 單日累積上限 -->
                  <q-td key="single_day_limit" :props="props">
                    <q-input
                      v-model.number="props.row.single_day_limit"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                    />
                  </q-td>

                  <!-- 取款次數 -->
                  <q-td key="withdraw_num" :props="props">
                    <q-input
                      v-model.number="props.row.withdraw_num"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                    />
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </div>
        </div>
      </q-card-section>

      <!-- 存款方式設置 -->
      <q-card-section>
        <div class="col-12 col-md-6 q-mb-md">
          <div class="text-bold q-mb-md">{{ $t("common.deposit_method_settings") }}</div>

          <!-- 銀行卡 -->
          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.depositSettings.bankList"
              :group-options="bankList"
              @update:parentValue="handelBankCardTags"
              :selectAllLabel="$t('table_header.bank_card')"
            />
          </div>

          <!-- 電子錢包 -->
          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.depositSettings.electronWalletList"
              :group-options="electronWalletList"
              @update:parentValue="handelElectronicWalletTags"
              :selectAllLabel="$t('table_header.electronic_wallet')"
            />
          </div>

          <!-- 第三方支付 -->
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

      <!-- 取款方式設置 -->
      <q-card-section>
        <div class="col-12 col-md-6 q-mb-md">
          <div class="text-bold q-mb-md">{{ $t("common.withdrawal_method_settings") }}</div>

          <!-- 銀行卡 -->
          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.withdrawSettings.bankList"
              :group-options="bankList"
              @update:parentValue="handelWithdrawBankCardTags"
              :selectAllLabel="$t('table_header.bank_card')"
            />
          </div>

          <!-- 電子錢包 -->
          <div class="col-12">
            <SelectAllOptionGroup
              :parentValue="dataModel.withdrawSettings.electronWalletList"
              :group-options="electronWalletList"
              @update:parentValue="handelWithdrawElectronicWalletTags"
              :selectAllLabel="$t('table_header.electronic_wallet')"
            />
          </div>

          <!-- 第三方支付 -->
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
  import { ref, reactive, onMounted, computed } from "vue"
  import { useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import { getMemberLevelDetail } from "@/api/member"
  import SubPage from "layouts/SubPage/Index.vue"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  let languageList = ["英", "泰", "印", "越", "簡", "繁"]
  const language = reactive({
    list: languageList,
    current: languageList[0]
  })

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

  const { moneyFormat } = useCommon()
  const { search, tableData } = useSearch(getMemberLevelDetail)
  const $q = useQuasar()
  const router = useRouter()
  const { t } = useI18n()

  const loading = ref(false)
  function onSubmit() {
    loading.value = true
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    setTimeout(() => {
      router.push({ name: "MemberLevelSetting" })
      loading.value = false
    }, 500)
  }

  function onCancel() {
    router.push({ name: "MemberLevelSetting" })
  }

  onMounted(() => {
    languageList.forEach((item) => {
      dataModel.levelName[item] = ""
    })

    search()
  })

  function onDeleteAvatar() {
    console.log("delete avatar")
  }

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
</script>

<style lang="scss" scoped>
  @import "@/css/memberLevelSettings.scss";
</style>
