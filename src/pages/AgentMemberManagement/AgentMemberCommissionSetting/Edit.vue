<template>
  <div class="q-pa-md">
    <q-card class="q-pa-md editLevelWrapper">
      <q-card-section>
        <div class="text-h6 text-bold">{{ $t("common.edit_commission_group") }}</div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-6">
            <q-input
              v-model="formData.commission_name"
              outlined
              stack-label
              :label="$t('table_header.commission_name')"
            />
          </div>
          <div class="col-6">
            <q-input v-model="effectTime" outlined stack-label :label="$t('table_header.valid_time')">
              <template #prepend>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="effectTime" mask="YYYY-MM-DD">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="">
        <!-- 結算週期 -->
        <div class="text-bold row items-baseline q-mb-md">
          <div class="col-6">
            <div class="q-pt-sm">
              {{ $t("table_header.settle_cycle") }}
            </div>
            <div class="radio-group">
              <div>
                <q-radio
                  v-model="formData.settlement_cycle"
                  val="allday"
                  :label="$t('settlement_cycle.daily')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>00:00 - 23:59</label>
                </div>
              </div>
              <div>
                <q-radio
                  v-model="formData.settlement_cycle"
                  val="everyWeek"
                  :label="$t('settlement_cycle.weekly')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>{{ $t("edit_form.weekly") }}</label>
                  <q-select v-model="formData.every_week" :options="weekList" map-options dense outlined />
                </div>
              </div>

              <div>
                <q-radio
                  v-model="formData.settlement_cycle"
                  val="everyMounth"
                  :label="$t('settlement_cycle.monthly')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>{{ $t("edit_form.per_month") }}</label>
                  <q-select v-model="formData.every_mounth" :options="dayList" map-options dense outlined />
                  <label>{{ $t("edit_form.day") }}</label>
                </div>
              </div>

              <div>
                <q-radio
                  v-model="formData.settlement_cycle"
                  val="season"
                  :label="$t('settlement_cycle.sessionly')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>{{ $t("edit_form.every") }}01，04，07，10{{ $t("edit_form.month") }}</label>
                  <q-select v-model="formData.season" :options="dayList" map-options dense outlined />
                  <label>{{ $t("edit_form.day") }}</label>
                </div>
              </div>
              <div>
                <q-radio
                  v-model="formData.settlement_cycle"
                  val="halfYear"
                  :label="$t('settlement_cycle.half_year')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>{{ $t("edit_form.every") }}01，07{{ $t("edit_form.month") }}</label>
                  <q-select v-model="formData.half_year" :options="dayList" map-options dense outlined />
                  <label>{{ $t("edit_form.day") }}</label>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="q-pt-sm">
              <!--
              <div>
                <label>{{ $t("common.effective_time") }}</label>
                <div class="d-flex">
                  <q-input v-model="formData.effect_time" outlined stack-label :label="$t('common.select_date')">
                    <template #prepend>
                      <q-icon name="event" color="main-color" />
                    </template>
                  </q-input>
                </div>
              </div>-->
              <div class="q-pt-md">
                <label>{{ $t("query_params.distribution_type") }}</label>
                <div class="d-flex">
                  <q-radio v-model="formData.reward_type" val="1" :label="$t('reward_type.auto')" />
                  <q-radio
                    v-model="formData.reward_type"
                    val="2"
                    :label="$t('reward_type.manual')"
                    style="width: 50%"
                  />
                </div>
              </div>
              <div class="q-pt-md">
                <label>{{ $t("edit_form.audit_multiple") }}</label>

                <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
                  <q-btn size="md" square flat @click="formData.audit_multiple -= auditMultipleStep">-</q-btn>
                  <q-number
                    v-model="formData.audit_multiple"
                    :options="generalOptions"
                    dense
                    borderless
                    square
                    class="audit-multiple"
                  />
                  <q-btn size="md" square flat @click="formData.audit_multiple += auditMultipleStep">+</q-btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-card-section class="q-pb-xs">
        <!-- 阻擋派發標籤 -->
        <SelectAllOptionGroup
          :parent-value="formData.blockDepositTags"
          :group-options="depositTags"
          :select-all-label="$t('member_tag_type.deposit')"
          :title="$t('edit_form.block_dispatch_tag_title')"
          @update:parentValue="handelBlockDepositTags"
        />
        <SelectAllOptionGroup
          :parent-value="formData.blockWithdrawalTags"
          :group-options="withdrawalTags"
          :select-all-label="$t('member_tag_type.withdraw')"
          @update:parentValue="handelBlockWithDrawalTags"
        />
        <SelectAllOptionGroup
          :parent-value="formData.blockPromotionTags"
          :group-options="promotionTags"
          :select-all-label="$t('member_tag_type.promotion')"
          @update:parentValue="handelBlockPromotionTags"
        />
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <!-- 綁定會員層級 -->
        <SelectAllOptionGroup
          :parent-value="formData.memberLevelTags"
          :group-options="memberLevelTags"
          :title="$t('edit_form.bind_membership_level')"
          @update:parentValue="handelMemberLevelTags"
        />
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <!-- 可開幣別 -->
        <SelectAllOptionGroup
          :parent-value="formData.currency"
          :group-options="currencyTags"
          :select-all-label="$t('btn.select_all')"
          :title="$t('common.available_currencies')"
          @update:parentValue="handelCurrencyTags"
        />
      </q-card-section>

      <!-- 優惠金額設定 -->
      <q-card-section class="q-pb-xs">
        <div class="text-subtitle2 text-bold q-pb-lg">{{ $t("edit_form.distribution_threshold") }}</div>
        <q-markup-table square separator="none">
          <thead class="bg-success">
            <tr>
              <th v-for="item in currencyList" :key="item">{{ item }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td v-for="item in currencyList" :key="item">
                <q-number
                  v-model="formData.promotionAmount[item].money"
                  :options="generalOptions"
                  dense
                  borderless
                  square
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
        <!-- 依倍率計算 -->
        <div class="text-subtitle2 text-bold q-pt-lg q-pb-lg">
          {{ $t("edit_form.single_settlement_discount limit") }}
        </div>

        <q-markup-table square separator="none">
          <thead class="bg-success">
            <tr>
              <th width="80px"></th>
              <th v-for="item in currencyList" :key="item">{{ item }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ $t("edit_form.magnification") }}</td>
              <td v-for="item in currencyList" :key="item">
                <q-number
                  v-model="formData.promotionAmount[item].multiple"
                  :options="optionsParcent"
                  dense
                  borderless
                  square
                />
              </td>
            </tr>
            <tr>
              <td>{{ $t("edit_form.upper_limit") }}</td>
              <td v-for="item in currencyList" :key="item">
                <q-number
                  v-model="formData.promotionAmount[item].max"
                  :options="generalOptions"
                  dense
                  borderless
                  square
                  :placeholder="$t('edit_form.max_input_placeholder')"
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </q-card-section>

      <q-card-section class="q-pb-xs">
        <div class="text-subtitle2 text-bold q-pb-lg">{{ $t("edit_form.commission_ratio_setting") }}</div>
        <div class="d-flex">
          <span class="q-mr-md">{{ $t("edit_form.quick_settings") }}</span>
          <q-btn
            v-for="item in lvList"
            :key="item.value"
            :outline="item.value !== formData.lv"
            color="main-color"
            class="b-radius-30 q-mr-md"
            :class="{ 'bg-main-color': item.value === formData.lv }"
            @click="setLv(item.value)"
          >
            {{ item.label }}
          </q-btn>
          <div class="row items-center no-wrap audit-multiple-container audit-multiple-bottom">
            <q-btn size="md" square flat @click="formData.audit_multiple_lv -= auditMultipleStep">-</q-btn>
            <q-number
              v-model="formData.audit_multiple_lv"
              :options="generalOptions"
              dense
              borderless
              square
              class="audit-multiple"
            />
            <q-btn size="md" square flat @click="formData.audit_multiple_lv += auditMultipleStep">+</q-btn>
          </div>
          <q-btn outline color="main-color" class="b-radius-30 q-mr-md">
            {{ $t("btn.settings") }}
          </q-btn>
        </div>
        <div class="q-pt-md d-flex" style="justify-content: space-between">
          <div>
            <q-btn
              v-for="item in filteredGameTypeDropdownList"
              :key="item.value"
              :outline="item.value !== formData.game_type"
              color="main-color"
              class="b-radius-30 q-mr-md"
              :class="{ 'bg-main-color': item.value === formData.game_type }"
              @click="setGameType(item.value)"
            >
              {{ item.label }}
            </q-btn>
          </div>
          <div class="d-flex">
            <span class="q-mr-md">{{ $t("common.apply_to_other_categories") }}</span>
            <q-select
              v-model="formData.other_type"
              :options="otherList"
              map-options
              dense
              outlined
              style="width: 165px"
            />
            <q-btn outline color="main-color" class="b-radius-30 q-mr-md">
              {{ $t("btn.apply") }}
            </q-btn>
          </div>
        </div>
      </q-card-section>

      <q-card-section class="q-pb-xs">
        <q-markup-table square separator="none">
          <thead class="bg-success">
            <tr>
              <th width="80px">{{ $t("common.offline") }}</th>
              <th v-for="item in currencyList" :key="item">{{ item }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(lvData, lvKey) in formData.lv_settings" :key="lvKey">
              <td>{{ lvData.lv }}</td>
              <td v-for="(currencyData, currencyKey) in lvData.currencies" :key="currencyKey">
                <q-number v-model="currencyData.multiple" :options="optionsParcent" dense borderless square />
              </td>
            </tr>
          </tbody>
        </q-markup-table>

        <div class="d-flex q-pt-md q-pb-lg">
          <q-btn
            outline
            color="main-color"
            icon="add"
            align="center"
            class="b-radius-30 q-mr-md add_btn"
            @click="addLv"
          >
          </q-btn>
          <q-btn outline color="main-color" icon="remove" align="center" class="b-radius-30 add_btn" @click="minusLv">
          </q-btn>
        </div>
      </q-card-section>
      <q-card-actions class="row q-gutter-md item-center justify-center">
        <q-btn style="min-width: 12rem" outline :label="$t('btn.cancel')" color="primary" @click="onCancel" />
        <q-btn style="min-width: 12rem" :label="$t('btn.check')" color="primary" class="q-ml-md" @click="onSubmit" />
      </q-card-actions>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useQuasar } from "quasar"
  import { useRouter, useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import { getAgentMemberCommissionSettingDetail } from "@/api/agentMemberManagements"
  import type { GetAgentMemberCommissionSettingDetail, CurrencyAmount } from "@/api/response.type"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import { EVENT_TYPE, PRODUCT_TYPE } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/productType"
  import { SETTLEMENT_CYCLE } from "@/utils/constants"

  const { t } = useI18n()
  const { moneyFormat, genTimeFormat, roundTo } = useCommon()
  //const { search, tableData } = useSearch(getMemberLevelDetail)
  const $q = useQuasar()
  const route = useRoute()
  const router = useRouter()
  // 稽核倍數
  const auditMultipleStep = 0.01
  const form = reactive<GetAgentMemberCommissionSettingDetail>([
    {
      id: 1,
      commission_name: "",
      settlement_cycle: "allday",
      every_week: 1,
      every_mounth: 1,
      season: 1,
      half_year: 1,
      effect_time: 0,
      reward_type: 1,
      audit_multiple: 1,
      blockDepositTags: [],
      blockWithdrawalTags: [],
      blockPromotionTags: [],
      memberLevelTags: [],
      currency: [],
      promotionAmount: {
        PHP: { money: 1, multiple: 10, max: "" },
        KVND: { money: 1, multiple: 10, max: "" },
        SGD: { money: 1, multiple: 10, max: "" },
        MYR: { money: 1, multiple: 10, max: "" },
        CNY: { money: 1, multiple: 10, max: "" },
        THB: { money: 1, multiple: 10, max: "" },
        USD: { money: 1, multiple: 10, max: "" },
        KRW: { money: 1, multiple: 10, max: "" },
        HKD: { money: 1, multiple: 10, max: "" },
        IDR: { money: 1, multiple: 10, max: "" }
      },
      game_type: 1,
      lv: 1,
      audit_multiple_lv: 1,
      other_type: 1,
      lv_settings: [
        {
          lv: "lv1",
          currencies: [
            { name: "PHP", multiple: 0 },
            { name: "KVND", multiple: 0 },
            { name: "SGD", multiple: 0 },
            { name: "MYR", multiple: 0 },
            { name: "CNY", multiple: 0 },
            { name: "THB", multiple: 0 },
            { name: "USD", multiple: 0 },
            { name: "KRW", multiple: 0 },
            { name: "HKD", multiple: 0 },
            { name: "IDR", multiple: 0 }
          ]
        },
        {
          lv: "lv2",
          currencies: [
            { name: "PHP", multiple: 0 },
            { name: "KVND", multiple: 0 },
            { name: "SGD", multiple: 0 },
            { name: "MYR", multiple: 0 },
            { name: "CNY", multiple: 0 },
            { name: "THB", multiple: 0 },
            { name: "USD", multiple: 0 },
            { name: "KRW", multiple: 0 },
            { name: "HKD", multiple: 0 },
            { name: "IDR", multiple: 0 }
          ]
        }
      ]
    }
  ])

  const [formData] = form
  const dayList = ref<number[]>([])
  const effectTime = ref("")
  const { search, spinShow, isSuccess, tableData } = useSearch(getAgentMemberCommissionSettingDetail)
  function goBack() {
    router.back()
  }
  onMounted(() => {
    for (let i: number = 1; i <= 31; i++) {
      dayList.value.push(i)
    }
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        let data = tableData.value[0]
        formData.commission_name = data.commission_name
        effectTime.value = genTimeFormat(data.effect_time!, "yyyy-MM-dd") as string
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })
  const settlementCycleList = computed(() =>
    Object.values(SETTLEMENT_CYCLE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(SETTLEMENT_CYCLE.I18nKeys[item as keyof typeof SETTLEMENT_CYCLE.I18nKeys]),
        value: item
      }))
  )
  const weekList = computed(() => [
    {
      label: "一",
      value: 1
    },
    {
      label: "二",
      value: 2
    },
    {
      label: "三",
      value: 3
    },
    {
      label: "四",
      value: 4
    },
    {
      label: "五",
      value: 5
    },
    {
      label: "六",
      value: 6
    },
    {
      label: "日",
      value: 7
    }
  ])

  const lvList = computed(() => [
    {
      label: "Lv1",
      value: 1
    },
    {
      label: "Lv2",
      value: 2
    },
    {
      label: "Lv3",
      value: 3
    },
    {
      label: "Lv4",
      value: 4
    },
    {
      label: "Lv5",
      value: 5
    },
    {
      label: "Lv6",
      value: 6
    },
    {
      label: "Lv7",
      value: 7
    },
    {
      label: "Lv8",
      value: 8
    },
    {
      label: "Lv9",
      value: 9
    },
    {
      label: "Lv10",
      value: 10
    }
  ])
  const otherList = computed(() => [
    {
      label: "p2p",
      value: 1
    },
    {
      label: "c2c",
      value: 2
    }
  ])

  const depositTags = computed(() => [
    { label: t("block_dispatch_tag.deposit_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.deposit_prohibited_apay"), value: 1 },
    { label: t("block_dispatch_tag.deposit_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.deposit_prohibited_help2"), value: 3 }
  ])

  const withdrawalTags = computed(() => [
    { label: t("block_dispatch_tag.withdrawal_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_bank_card"), value: 1 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_help2"), value: 3 }
  ])
  const promotionTags = computed(() => [
    { label: t("block_dispatch_tag.distribution_prohibited_rebate"), value: 0 },
    { label: t("block_dispatch_tag.distribution_prohibited_referral"), value: 1 },
    { label: t("block_dispatch_tag.distribution_prohibited_promotions"), value: 2 },
    { label: t("block_dispatch_tag.distribution_prohibited_vip_upgrade"), value: 3 },
    { label: t("block_dispatch_tag.distribution_prohibited_relief_funds"), value: 4 }
  ])
  const memberLevelTags = computed(() => [
    { label: t("membership_level.general_member"), value: 0 },
    { label: t("membership_level.bronze_vip"), value: 1 },
    { label: t("membership_level.silver_vip"), value: 2 },
    { label: t("membership_level.gold_vip"), value: 3 },
    { label: t("membership_level.platinum_vip"), value: 4 },
    { label: t("membership_level.diamond_vip"), value: 5 }
  ])
  type currencyKeys = keyof CurrencyAmount<undefined>
  const currencyList: currencyKeys[] = ["PHP", "KVND", "SGD", "MYR", "CNY", "THB", "USD", "KRW", "HKD", "IDR"]
  const currencyTags = computed(() =>
    currencyList.map((e) => {
      const label = e
      const value = e
      return { label, value }
    })
  )

  const handelCurrencyTags = (value: string[]) => {
    formData.currency = value
  }
  const handelBlockDepositTags = (value: number[]) => {
    formData.blockDepositTags = value
  }
  const handelBlockWithDrawalTags = (value: number[]) => {
    formData.blockWithdrawalTags = value
  }
  const handelBlockPromotionTags = (value: number[]) => {
    formData.blockPromotionTags = value
  }
  const handelMemberLevelTags = (value: number[]) => {
    formData.memberLevelTags = value
  }
  const promotionAmountType = ref("money")

  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
  }
  const optionsParcent = {
    suffix: "%",
    min: 0,
    max: 100,
    minimumFractionDigits: "2"
  }
  const setLv = (value: number) => {
    formData.lv = value
  }
  const setGameType = (value: number) => {
    formData.game_type = value
  }
  const gameTypeDropdownList = genEnumToDropdown(Enums, PRODUCT_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })
  const filteredGameTypeDropdownList = computed(() => {
    return gameTypeDropdownList.filter((item) => item.value !== 0)
  })

  const addLv = () => {
    formData.lv_settings.push({
      lv: "lv" + (formData.lv_settings.length + 1),
      currencies: [
        { name: "PHP", multiple: 0 },
        { name: "KVND", multiple: 0 },
        { name: "SGD", multiple: 0 },
        { name: "MYR", multiple: 0 },
        { name: "CNY", multiple: 0 },
        { name: "THB", multiple: 0 },
        { name: "USD", multiple: 0 },
        { name: "KRW", multiple: 0 },
        { name: "HKD", multiple: 0 },
        { name: "IDR", multiple: 0 }
      ]
    })
  }
  const minusLv = () => {
    if (formData.lv_settings.length > 0) {
      formData.lv_settings.pop() // 刪除最後一個 lv 對象
    }
  }

  function onCancel() {
    router.push({ name: "AgentMemberCommissionSettingList" })
  }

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
      router.push({ name: "AgentMemberCommissionSettingList" })
      isLoading.value = false
    }, 500)
  }
</script>

<style lang="scss" scoped>
  /*
    ::v-deep(.q-tab) {
    width: 8%;
    flex: 0 0 auto;
  }

  .q-tab-panel {
    padding: 0 0 0 0;
  }
  :deep(.editLevelWrapper) {
    .label {
      line-height: 2.25rem;
    }

    .languageTabsWrapper {
      max-width: 30rem;

      .languageTab {
        flex: 0.5 1 auto;

        .languageTabItem {
          min-width: 1rem;
        }
      }
    }

    .avatarWrapper {
      flex: auto;

      .avatarImg {
        border-radius: 0.3125rem;
        font-size: 1.6875rem;
        width: 3.25rem;
        background: #eee;
        display: flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 1/1;
      }

      .avatarTips {
        font-size: 0.75rem;
      }
    }
  }*/
  .q-align-center {
    align-items: center;
  }

  .q-radio-w {
    /*width: 45%;*/
  }
  .radio-group {
    display: flex;
    flex-direction: column;
  }

  .radio-group > div {
    display: flex;
    margin-bottom: 0.8em;
  }

  .d-flex {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  }

  .direction {
    flex-direction: row !important;
    align-items: center !important;
  }

  .d-center {
    display: flex;
    justify-content: flex-start;
  }
  .audit-multiple-container {
    width: 50%;
    border: 1px solid #999;
    .q-btn {
      height: 40px;
      background-color: #f3f4ff;
    }
    .audit-multiple {
      border-left: 1px solid #999;
      border-right: 1px solid #999;
      ::v-deep(input.q-field__input) {
        text-align: center;
      }
    }
  }
  .audit-multiple-bottom {
    width: 150px;
  }
  .add_btn {
    width: 50%;
  }
  .q-markup-table.q-table__container {
    thead {
      tr {
        th {
          border: none !important;
          text-align: end;
          padding: 0;
          padding-right: 5px;
        }
      }
    }

    tbody {
      tr {
        &:hover {
          background-color: #fff !important;
        }
        background-color: #fff !important;
        td {
          padding: 0 !important;
          border-right: none !important;
          border-bottom: 1px solid #666 !important;
          text-align: end;
          ::v-deep(.q-field__control) {
            &::before {
              border: 0 !important;
            }
            padding-right: 5px;
          }
          ::v-deep(input.q-field__input) {
            text-align: end;
          }
        }
      }
    }
  }
</style>
