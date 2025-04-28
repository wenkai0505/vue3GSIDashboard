<template>
  <div class="q-pa-md">
    <!--信用版不要顯示-->
    <q-card class="q-mb-md q-pb-md" v-if="!siteStore.isCredit">
      <q-form>
        <q-card-section>
          <div class="text-bold row items-center q-px-lg" v-if="permission.edit">
            {{ $t("common.member_level_settings") }}
            <q-btn
              color="main-color"
              class="q-ml-md"
              :outline="!allowEdit"
              :label="$t('btn.edit')"
              @click="onSettings()"
            />
          </div>
        </q-card-section>

        <q-card-section class="q-px-xl relative">
          <!-- 遮罩 -->
          <q-inner-loading :showing="!allowEdit">
            <div class="mask" />
          </q-inner-loading>

          <!-- 結算週期 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("table_header.settle_cycle") }}</div>
            <div class="col">
              <q-option-group
                v-model="levelSettings.settlement_type"
                color="primary"
                :options="settlementCycleList"
                :disable="!allowEdit"
                :inline="$q.platform.is.mobile"
              >
                <!-- 日結算 -->
                <template v-slot:label-0="opt">
                  <div class="row items-center" style="min-width: 15rem">
                    <div class="text-weight-bold" style="width: 4em">{{ opt.label }}</div>
                    <div class="col q-ml-xl">00:00 - 23:59</div>
                  </div>
                </template>

                <!-- 週結算 -->
                <template v-slot:label-1="opt">
                  <div class="row items-center text-left" style="min-width: 15rem">
                    <div class="text-weight-bold" style="width: 4em">{{ opt.label }}</div>
                    <div class="col row items-center q-ml-xl">
                      {{ $t("common.every_week") }}
                      <q-select
                        v-model="levelSettings.settlement_week"
                        :options="dropdownData.weeks"
                        outlined
                        dense
                        emit-value
                        map-options
                        color="primary"
                        class="q-ml-sm"
                      >
                        <template #selected>
                          {{
                            dropdownData.weeks.filter((item) => item.value === levelSettings.settlement_week)[0]
                              ? $t(
                                  dropdownData.weeks.filter((item) => item.value === levelSettings.settlement_week)[0]
                                    .label
                                )
                              : $t("common.unknow")
                          }}
                        </template>
                        <template #option="{ itemProps, opt, selected, toggleOption }">
                          <q-item v-bind="itemProps">
                            <q-item-section>
                              <q-item-label>{{ $t(opt.label) }}</q-item-label>
                            </q-item-section>
                          </q-item>
                        </template>
                      </q-select>
                    </div>
                  </div>
                </template>
              </q-option-group>
            </div>
          </div>

          <!-- 晉升條件 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("common.level_up_condition") }}</div>
            <div class="col">
              <!-- 有效投注 -->
              <div>
                <!--<q-checkbox
                  :model-value="levelSettings.promotion_condition === 1"
                  @update:model-value="(val) => (levelSettings.promotion_condition = val ? 1 : 0)"
                  :label="$t('table_header.validate_bet')"
                  :disable="!allowEdit"
                />
                <q-checkbox
                  :model-value="levelSettings.promotion_condition === 2"
                  @update:model-value="(val) => (levelSettings.promotion_condition = val ? 2 : 0)"
                  :label="$t('table_header.deposit_amount')"
                  :disable="!allowEdit"
                />-->
                <q-checkbox
                  :model-value="promotionCondition.includes(1)"
                  @update:model-value="(val) => updatePromotionConditions(1, val)"
                  :label="$t('table_header.validate_bet')"
                  :disable="!allowEdit"
                />
                <q-checkbox
                  :model-value="promotionCondition.includes(2)"
                  @update:model-value="(val) => updatePromotionConditions(2, val)"
                  :label="$t('table_header.deposit_amount')"
                  :disable="!allowEdit"
                />
              </div>

              <!--<div class="q-pl-md row">
                <q-option-group
                  v-model="levelSettings.levelUpCondition.validBetting.type"
                  color="primary"
                  :options="levelUpConditionSinceList"
                  :disable="!allowEdit"
                >
                  <template #label="opt">
                    <div class="row items-center no-wrap">
                      <span> {{ opt.label }} </span>

                      <q-input
                        v-if="opt.value === LEVEL_UP_CONDITION_SINCE.Enums.FromCurrent"
                        v-model="levelSettings.levelUpCondition.validBetting.currentDate"
                        mask="date"
                        outlined
                        dense
                        :rules="['date']"
                        class="q-ml-md"
                        hide-bottom-space
                        :disable="
                          !allowEdit ||
                          levelSettings.levelUpCondition.validBetting.type !==
                            LEVEL_UP_CONDITION_SINCE.Enums.FromCurrent
                        "
                      >
                        <template #prepend>
                          <q-icon name="event" class="cursor-pointer">
                            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                              <q-date v-model="levelSettings.levelUpCondition.validBetting.currentDate" minimal>
                                <div class="row items-center justify-end">
                                  <q-btn v-close-popup label="Close" color="primary" flat />
                                </div>
                              </q-date>
                            </q-popup-proxy>
                          </q-icon>
                        </template>
                      </q-input>
                    </div>
                  </template>
                </q-option-group>
              </div>-->

              <!-- 存款金額 -->
              <!--<div>
                <q-checkbox
                  v-model="levelSettings.levelUpCondition.withdrawAmount.status"
                  :label="$t('table_header.deposit_amount')"
                  :disable="!allowEdit"
                />
              </div>
             <div class="q-pl-md">
                <q-option-group
                  v-model="levelSettings.levelUpCondition.withdrawAmount.type"
                  color="primary"
                  :options="levelUpConditionSinceList"
                  :disable="!allowEdit"
                >
                  <template #label="opt">
                    <div class="row items-center no-wrap">
                      <span> {{ opt.label }} </span>

                      <q-input
                        v-if="opt.value === LEVEL_UP_CONDITION_SINCE.Enums.FromCurrent"
                        v-model="levelSettings.levelUpCondition.withdrawAmount.currentDate"
                        mask="date"
                        outlined
                        dense
                        :rules="['date']"
                        class="q-ml-md"
                        hide-bottom-space
                        :disable="
                          !allowEdit ||
                          levelSettings.levelUpCondition.withdrawAmount.type !==
                            LEVEL_UP_CONDITION_SINCE.Enums.FromCurrent
                        "
                      >
                        <template #prepend>
                          <q-icon name="event" class="cursor-pointer">
                            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                              <q-date v-model="levelSettings.levelUpCondition.withdrawAmount.currentDate" minimal>
                                <div class="row items-center justify-end">
                                  <q-btn v-close-popup label="Close" color="primary" flat />
                                </div>
                              </q-date>
                            </q-popup-proxy>
                          </q-icon>
                        </template>
                      </q-input>
                    </div>
                  </template>
                </q-option-group>
              </div>-->
            </div>
          </div>

          <!-- 跳級 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("common.skip_level") }}</div>
            <div class="col">
              <q-option-group
                v-model="levelSettings.can_skip"
                color="primary"
                :options="skipList"
                :disable="!allowEdit"
                inline
              />
            </div>
          </div>

          <!-- 派發方式 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("table_header.reward_type") }}</div>
            <div class="col">
              <q-option-group
                v-model="levelSettings.auto_payout"
                color="primary"
                :options="sendTypeList"
                :disable="!allowEdit"
                inline
              />
            </div>
          </div>

          <!-- 重複派發 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("edit_form.repeat_distribution") }}</div>
            <div class="col">
              <q-option-group
                v-model="levelSettings.is_repeat"
                color="primary"
                :options="repeatDistributionTypeList"
                :disable="!allowEdit"
                inline
              />
            </div>
          </div>

          <!-- 領取期限 -->
          <!--
          <div class="text-bold row items-center q-mb-md">
            <div class="col-sm-1">{{ $t("edit_form.collection_period") }}</div>
            <div class="row items-center">
              {{ $t("edit_form.after_distribution") }}
              <q-input
                v-model.number="levelSettings.period"
                outlined
                dense
                hide-bottom-space
                :disable="!allowEdit"
                style="max-width: 10rem"
                class="text-center"
              >
                <template #before>
                  <q-btn round dense flat icon="remove" :disable="!allowEdit" @click="addPeriod(-0.01)" />
                </template>

                <template #after>
                  <q-btn round dense flat icon="add" :disable="!allowEdit" @click="addPeriod(0.01)" />
                </template>
              </q-input>
              <span>{{ $t("edit_form.day") }}，{{ $t("edit_form.automatically_receive") }}</span>
            </div>
            <div class="q-px-md">
              <q-select
                v-model="levelSettings.periodCurrency"
                :options="currencyTags"
                dense
                outlined
                emit-value
                map-options
                color="primary"
                :disable="!allowEdit"
                style="max-width: 10rem"
              />
            </div>
            <span>{{ $t("edit_form.gift_money") }}</span>
          </div>
        -->
          <!-- 稽核倍率 -->
          <div class="text-bold row items-baseline">
            <div class="col-3 col-sm-1">{{ $t("common.audit_ratio") }}</div>
            <div class="col">
              <div class="q-mt-xs row items-center no-wrap audit-multiple-container" style="max-width: 10rem">
                <q-btn size="md" square flat @click="addRatio(-0.5)">-</q-btn>
                <q-number
                  v-model="levelSettings.audit_rate"
                  dense
                  borderless
                  square
                  class="audit-multiple"
                  :disable="!allowEdit"
                />
                <q-btn size="md" square flat @click="addRatio(0.5)">+</q-btn>
              </div>
            </div>
          </div>
          <!--錢包-->
          <div class="text-bold row items-baseline q-mt-lg">
            <div class="col-3 col-sm-1">{{ $t("table_header.wallet_type") }}</div>
            <div class="col">
              <div class="q-mt-xs row items-center no-wrap" style="max-width: 10rem">
                <q-select
                  v-model="levelSettings.wallet_type"
                  :options="bounsDropdownList"
                  class="edit-input"
                  outlined
                  dense
                  emit-value
                  map-options
                  standout="bg-white text-black"
                />
              </div>
            </div>
          </div>

          <!-- 阻擋派發標籤 -->
          <div class="text-bold row items-baseline q-mb-md" v-if="!loading">
            <div class="col-3 col-sm-1">{{ $t("common.block_send_tag") }}</div>
            <div class="col">
              <memberTagOption :parent-value="levelSettings.block_lebel" @update:labelValue="handelBlockTags" />
              <!--
              <div class="col-12">
                <q-option-group
                  v-model="levelSettings.blockSendTags.promotion.list"
                  :options="blockTagList"
                  color="primary"
                  type="checkbox"
                  :disable="!allowEdit || !levelSettings.blockSendTags.promotion.status"
                  inline
                />
              </div>-->
            </div>
          </div>

          <div class="row item-center justify-center">
            <q-btn
              style="min-width: 12rem"
              outline
              :label="$t('btn.cancel')"
              color="primary"
              :disable="!allowEdit"
              @click="onCancel"
            />
            <q-btn
              style="min-width: 12rem"
              :label="$t('btn.save')"
              color="primary"
              :loading="loading"
              class="q-ml-md"
              :disable="!allowEdit"
              @click="onSave"
            />
          </div>
        </q-card-section>
      </q-form>
    </q-card>

    <div class="row q-mb-md">
      <q-select
        class="q-mr-sm"
        v-model="levelSettings.currentCurrency"
        :options="currencyTags"
        dense
        outlined
        emit-value
        map-options
        color="primary"
        style="max-width: 10rem"
        v-if="!siteStore.isCredit"
      />
      <q-btn outline color="main-color" @click="onAdd" v-if="permission.edit">
        {{ $t("btn.add_level") }}
        <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
      </q-btn>
    </div>
    <!--現金版-->
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="tableData"
      row-key="id"
      table-header-class="bg-success"
      v-if="!siteStore.isCredit"
    >
      <template #header="props">
        <q-tr :props="props">
          <q-th rowspan="2">{{ $t("table_header.distribution_level") }}</q-th>
          <q-th rowspan="2">{{ $t("table_header.membership_level") }}</q-th>
          <q-th colspan="2">{{ $t("table_header.level_up_condition") }}</q-th>
          <q-th colspan="2">{{ $t("table_header.level_up_offer") }}</q-th>
          <q-th rowspan="2">{{ $t("table_header.remark") }}</q-th>
          <q-th rowspan="2" v-if="permission.edit">{{ $t("table_header.actions") }}</q-th>
        </q-tr>
        <q-tr>
          <q-th>{{ $t("table_header.validate_bet") }}</q-th>
          <q-th>{{ $t("table_header.deposit_amount") }}</q-th>
          <q-th>{{ $t("table_header.level_up_reward") }}</q-th>
          <q-th>{{ $t("table_header.birthday_reward") }}</q-th>
        </q-tr>
      </template>
      <template #body="props">
        <q-tr :props="props">
          <!-- 派發等級 -->
          <q-td>{{ props.row.level }}</q-td>
          <!-- 層級名稱 -->
          <q-td>{{ getDynamicLangValue(props.row.titles) }}</q-td>

          <!-- 有效投注 -->
          <q-td>{{ getCurrencyValue(props.row.condition, "valid_bet_amount") }}</q-td>

          <!-- 存款金額 -->
          <q-td>{{ getCurrencyValue(props.row.condition, "deposit_amount") }}</q-td>

          <!-- 晉級禮金 -->
          <q-td>
            {{ getCurrencyValue(props.row.reward, "promotion_bonus") }}
          </q-td>

          <!-- 生日禮金 -->
          <q-td>
            {{ getCurrencyValue(props.row.reward, "birthday_bonus") }}
          </q-td>
          <!-- 取款限額 -->
          <!-- <q-td>{{
            `${moneyFormat(getDynamicCurrencySingleWithdraw(props.row.single_withdraw_limit).min)} - ${moneyFormat(
              getDynamicCurrencySingleWithdraw(props.row.single_withdraw_limit).max
            )}`
          }}</q-td> -->

          <!-- 取款次數 -->
          <!-- <q-td>{{ moneyFormat(getDynamicCurrencyValue(props.row.withdraw_count)) }}</q-td> -->

          <!-- 備註 -->
          <q-td>{{ props.row.remark }}</q-td>

          <!-- 功能 -->
          <q-td v-if="permission.edit">
            <!-- 編輯 -->
            <q-btn flat fab-mini color="blue" @click="onEdit(props.row)">
              {{ $t("btn.edit") }}
            </q-btn>
            <!-- 複製 -->
            <q-btn flat fab-mini color="blue" @click="onCopy(props.row)">
              {{ $t("btn.copy") }}
            </q-btn>
            <q-btn v-if="!props.row.is_default" flat fab-mini color="red" @click="onDelete(props.row)">
              {{ $t("common.delete") }}
            </q-btn>
          </q-td>
        </q-tr>
      </template>
      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
    <!--信用版-->
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="tableData"
      row-key="id"
      table-header-class="bg-success"
      v-else
    >
      <template #header="props">
        <q-tr :props="props">
          <q-th rowspan="2">{{ $t("table_header.distribution_level") }}</q-th>
          <q-th rowspan="2">{{ $t("table_header.membership_level") }}</q-th>
          <q-th colspan="1">{{ $t("table_header.level_up_condition") }}</q-th>
          <q-th rowspan="2">{{ $t("table_header.remark") }}</q-th>
          <q-th rowspan="2" v-if="permission.edit">{{ $t("table_header.actions") }}</q-th>
        </q-tr>
        <q-tr>
          <q-th>{{ $t("table_header.validate_bet") }}</q-th>
        </q-tr>
      </template>
      <template #body="props">
        <q-tr :props="props">
          <!-- 派發等級 -->
          <q-td>{{ props.row.level }}</q-td>
          <!-- 層級名稱 -->
          <q-td>{{ getDynamicLangValue(props.row.titles) }}</q-td>

          <!-- 有效投注 -->
          <q-td>{{ moneyFormat(props.row.condition[0]?.valid_bet_amount) }}</q-td>

          <!-- 備註 -->
          <q-td>{{ props.row.remark }}</q-td>

          <!-- 功能 -->
          <q-td v-if="permission.edit">
            <!-- 編輯 -->
            <q-btn flat fab-mini color="blue" @click="onEdit(props.row)">
              {{ $t("btn.edit") }}
            </q-btn>
            <!-- 複製 -->
            <q-btn flat fab-mini color="blue" @click="onCopy(props.row)">
              {{ $t("btn.copy") }}
            </q-btn>
            <q-btn v-if="!props.row.is_default" flat fab-mini color="red" @click="onDelete(props.row)">
              {{ $t("common.delete") }}
            </q-btn>
          </q-td>
        </q-tr>
      </template>
      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
  </div>

  <!-- 刪除彈窗 -->
  <dialog-comp v-model="deleteDialog" :configs="dialogConfigs.delete" :loading="deleteLoading" />
</template>

<script lang="ts" setup>
  import { onMounted, ref, reactive, computed, watchEffect, watch } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRouter } from "vue-router"
  import { clone } from "ramda"
  import { useMemberLevelStore } from "@/stores/memberLevel"
  import { useLanguageStore } from "@/stores/languageStore"
  import { useQueryStore } from "@/stores/queryStore"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import {
    CURRENCY_TYPE,
    SETTLEMENT_CYCLE,
    SEND_TYPE,
    LEVEL_UP_CONDITION_SINCE,
    PROTECT_LEVEL,
    BLOCK_TAG,
    LANGUAGE_TYPE,
    REPEAT_DISTRIBUTION_TYPE,
    BONUS_WALLET_TYPE
  } from "@/utils/constants"
  import {
    getLevelSettings,
    getCashLevelSettings,
    getMemberLevelSingleDetail,
    updateMemberLevelDefaultSettings,
    getMemberLevelDefaultSettings,
    deleteMemberLevelSettings
  } from "@/api/memberLevel"
  import type * as Response from "@/api/response.type"
  import { getCurrencyList } from "@/api/common"
  import memberTagOption from "@/components/forms/memberTagOption.vue"
  import { usePermission } from "@/hook/usePermission"
  import { useSiteStore } from "@/stores/siteStore"
  import { useCurrencyStore } from "src/stores/currencyStore"

  const siteStore = useSiteStore()
  const { t } = useI18n()
  const { moneyFormat, genTimeFormat, roundTo, numberEnumToArray } = useCommon()
  const router = useRouter()
  const $q = useQuasar()
  const memberLevetStore = useMemberLevelStore()
  const languageStore = useLanguageStore()
  const store = useQueryStore()
  const { permission } = usePermission()
  const currencyStore = useCurrencyStore()

  const allowEdit = ref(false)
  const levelSettings = reactive({
    settlement_type: SETTLEMENT_CYCLE.Enums.Daily,
    settlement_week: 1,
    auto_payout: true,
    is_repeat: true,
    can_skip: true,
    promotion_condition: [1],
    audit_rate: 0 as number,
    block_lebel: [] as number[],
    currentCurrency: 0,
    wallet_type: BONUS_WALLET_TYPE.Enums.GENERALLY
  })

  const { search, tableData, totalSize } = useSearch(getLevelSettings)

  interface newItemType {
    label?: string
    value?: number
  }
  const handelBlockTags = (value: []) => {
    //formData.label = value
    levelSettings.block_lebel = value
  }

  const currencyList = reactive<newItemType[]>([])

  const getCurrency = async () => {
    const { data } = await getCurrencyList()

    if (!data || !Object.keys(data).length) {
      currencyList.length = 0
      return
    }
    for (const [currency, value] of Object.entries(data)) {
      const newItem = {
        label: currency,
        value: value
      } as newItemType
      currencyList.push(newItem)
    }
  }
  const currencyTags = computed(() =>
    store.currencyList.map((e) => {
      const label = CURRENCY_TYPE.Enums[e.value as CURRENCY_TYPE.Enums]
      const value = e.value
      return { label, value }
    })
  )

  const settlementCycleList = computed(() =>
    Object.values(SETTLEMENT_CYCLE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(SETTLEMENT_CYCLE.I18nKeys[item as keyof typeof SETTLEMENT_CYCLE.I18nKeys]),
        value: item
      }))
      .slice(0, 3)
  )

  const sendTypeList = computed(() =>
    [true, false].map((item) => ({
      label: item ? t("send_type.auto") : t("send_type.manual"),
      value: item
    }))
  )

  const repeatDistributionTypeList = computed(() =>
    [true, false].map((item) => ({
      label: item ? t("repeat_distribution_type.repeat") : t("repeat_distribution_type.not_repeating"),
      value: item
    }))
  )

  const levelUpConditionSinceList = computed(() =>
    Object.values(LEVEL_UP_CONDITION_SINCE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(LEVEL_UP_CONDITION_SINCE.I18nKeys[item as keyof typeof LEVEL_UP_CONDITION_SINCE.I18nKeys]),
        value: item
      }))
  )

  const skipList = computed(() =>
    [true, false].map((item) => ({
      label: item ? t("common.allow_skip") : t("common.disallow_skip"),
      value: item
    }))
  )

  const protectLevelList = computed(() =>
    Object.values(PROTECT_LEVEL.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(PROTECT_LEVEL.I18nKeys[item as keyof typeof PROTECT_LEVEL.I18nKeys]),
        value: item
      }))
  )

  const blockTagList = computed(() =>
    Object.values(BLOCK_TAG.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(BLOCK_TAG.I18nKeys[item as keyof typeof BLOCK_TAG.I18nKeys]),
        value: item
      }))
  )
  //錢包類型
  const bounsDropdownList = computed(() => {
    return numberEnumToArray(BONUS_WALLET_TYPE.Enums).map((item) => {
      const label = t(BONUS_WALLET_TYPE.I18nKeys[item as keyof typeof BONUS_WALLET_TYPE.I18nKeys]) || "common.unknow"
      return {
        label,
        value: item as number
      }
    })
  })
  const cycleSettings = reactive({
    week: 0,
    month: 0,
    season: 0,
    halfYear: 0
  })

  const { genWeeksStartSun, genMonths } = useCommon()
  const dropdownData = reactive({
    weeks: genWeeksStartSun(),
    months: genMonths()
  })

  function addRatio(num: number) {
    levelSettings.audit_rate = roundTo((levelSettings.audit_rate += num), 2)
  }

  let cacheLevelSettings: Partial<typeof levelSettings> = {}
  function onSettings() {
    cacheLevelSettings = clone(levelSettings)
    allowEdit.value = true
  }

  function onCancel() {
    Object.keys(levelSettings).forEach((column) => {
      ;(levelSettings as any)[column] = clone((cacheLevelSettings as any)[column])
    })
    allowEdit.value = false
  }

  const loading = ref(false)
  /*
  const isValidBettingChecked = computed(() => {
    return levelSettings.promotion_condition === 1
  })

  const isWithdrawAmountChecked = computed(() => {
    return levelSettings.promotion_condition === 2
  })*/
  const updatePromotionCondition = (value: number, isChecked: boolean) => {
    /*if (isChecked) {
        if (!levelSettings.promotion_condition.includes(value)) {
          levelSettings.promotion_condition.push(value)
        }
      } else {
        levelSettings.promotion_condition = levelSettings.promotion_condition.filter((item) => item !== value)
      }*/
    /*if (value === 1) {
      levelSettings.promotion_condition = isChecked ? 1 : 0
    } else if (value === 2) {
      levelSettings.promotion_condition = isChecked ? 2 : 0 // 如果需要更新为 2
    }*/
  }

  const adjustPromotionCondition = (promotionCondition: number[]) => {
    if (Array.isArray(promotionCondition)) {
      // 如果包含 1 和 2，改成 [3]
      if (promotionCondition.includes(1) && promotionCondition.includes(2)) {
        return 3
      }
      // 否則維持原本的排序
      return parseInt(promotionCondition.sort().join(","))
    }
    return promotionCondition // 非陣列時直接返回原值（防呆）
  }
  async function onSave() {
    loading.value = true
    //levelSettings.settlement_week = cycleSettings.week
    const payload = {
      ...levelSettings
    }
    payload.promotion_condition = adjustPromotionCondition(payload.promotion_condition)

    try {
      const { code, msg } = await updateMemberLevelDefaultSettings(payload)
      if (code === 0) {
        $q.notify({
          type: "positive",
          message: t("message.edit_success"),
          position: "top",
          timeout: 300
        })
        getLevelSettingsList()
        allowEdit.value = false
      } else {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 300
        })
      }
    } catch (error) {
      $q.notify({
        type: "negative",
        message: t("message.edit_fail"),
        position: "top",
        timeout: 300
      })
    } finally {
      loading.value = false
    }
  }

  function getCurrencyValue(dataList: Array<any>, key: string): string {
    const currencyData = dataList.find((item) => item.currency_id === levelSettings.currentCurrency)

    if (currencyData?.[key] === "-1" && ["promotion_bonus", "birthday_bonus"].includes(key)) {
      return ""
    }

    return currencyData ? currencyData[key] : ""
  }

  watchEffect(() => {
    if (!levelSettings.audit_rate || isNaN(levelSettings.audit_rate) || levelSettings.audit_rate < 0) {
      levelSettings.audit_rate = 0
    }
  })
  // 防呆處理函數
  const processPromotionCondition = (condition: string | number) => {
    if (condition === 3) {
      return [1, 2]
    }
    if (typeof condition === "string") {
      // 將逗號分隔的字串轉換為數字陣列
      return condition
        .split(",")
        .map((item) => parseInt(item.trim(), 10)) // 去除空格並轉換為數字
        .filter((item) => !isNaN(item)) // 過濾掉非數字的值
    } else if (typeof condition === "number") {
      // 如果是數字，直接包裝為陣列
      return [condition]
    }
    // 預設為空陣列
    return []
  }
  //取得層級設定
  async function getLevelDefaultSettings() {
    loading.value = true
    const res = await getMemberLevelDefaultSettings()

    if (res?.code === 0) {
      console.log(res.data)

      levelSettings.settlement_type = res.data.settlement_type
      levelSettings.settlement_week = res.data.settlement_week === 0 ? 1 : res.data.settlement_week
      levelSettings.can_skip = res.data.can_skip
      levelSettings.auto_payout = res.data.auto_payout
      levelSettings.is_repeat = res.data.is_repeat
      levelSettings.audit_rate = res.data.audit_rate ? parseFloat(res.data.audit_rate) : 0
      levelSettings.wallet_type = res.data.wallet_type
      levelSettings.promotion_condition = processPromotionCondition(res.data.promotion_condition)
      levelSettings.block_lebel = res.data.block_lebel
      loading.value = false
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
  }

  //取得列表
  async function getLevelSettingsList() {
    //現金版
    if (!siteStore.isCredit) {
      const res = await getCashLevelSettings({ currency_id: levelSettings.currentCurrency })
      if (res?.code === 0) {
        tableData.value = res.data
      } else {
        $q.notify({
          type: "negative",
          message: res.msg,
          position: "top",
          timeout: 300
        })
      }
    } else {
      await search()
    }
  }

  onMounted(async () => {
    await store.getCurrencyList()

    const currency = parseInt(currencyStore.currentCurrency)
    levelSettings.currentCurrency = currency !== 0 ? currency : store.currencyList[0].value
    //取得上方的層級編輯資料
    if (!siteStore.isCredit) {
      getLevelDefaultSettings()
    }
    getLevelSettingsList()
  })

  // 更新多選邏輯
  const updatePromotionConditions = (condition: number, isChecked: boolean) => {
    if (isChecked) {
      if (!levelSettings.promotion_condition.includes(condition)) {
        levelSettings.promotion_condition.push(condition)
      }
    } else {
      levelSettings.promotion_condition = levelSettings.promotion_condition.filter((item) => item !== condition)
    }
  }

  // 用 computed 轉換為後端所需格式 (逗號分隔字串)
  const promotionCondition = computed({
    get: () => levelSettings.promotion_condition,
    set: (value: number[]) => {
      levelSettings.promotion_condition = value
    }
  })
  function onAdd() {
    memberLevetStore.initMemberLevelItem()
    router.push({
      name: "AddMemberLevelSetting"
    })
  }

  async function onCopy(item: Response.MemberLevelItem) {
    $q.loading.show()
    try {
      const { code, data, msg } = await getMemberLevelSingleDetail(item.id)
      if (code === 0) {
        memberLevetStore.initMemberLevelItem()
        await memberLevetStore.copyMemberLevelItem(data)
        router.push({
          name: "AddMemberLevelSetting"
        })
        $q.loading.hide()
      } else {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
        $q.loading.hide()
      }
    } catch (error) {
      $q.loading.hide()
    }
  }
  function onEdit(item: Response.MemberLevelItem) {
    router.push({
      name: "EditMemberLevelSetting",
      params: {
        id: item.id
      }
    })
  }

  const dialogConfigs = reactive<{ delete: IDialogConfig }>({
    delete: {
      dialogLabelI18nKey: "common.sure_to_delete_member_level",
      type: DialogType.CONFIRM,
      useActions: true,
      submitFunction: handleDelete
    }
  })
  const dialogData = reactive({
    delete: {
      id: 0
    }
  })
  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    closeDialog: closeDeleteDialog,
    loading: deleteLoading,
    openLoading: openDeleteLoading,
    closeLoading: closeDeleteLoading
  } = useDialog()

  function onDelete(item: Response.MemberLevelItem) {
    dialogData.delete.id = item.id
    openDeleteDialog(item)
  }

  async function handleDelete() {
    openDeleteLoading()

    const { code, msg } = await deleteMemberLevelSettings(dialogData.delete.id)

    if (code === 0) {
      getLevelSettingsList()
      $q.notify({
        type: "positive",
        message: t("message.delete_success"),
        position: "top",
        timeout: 300
      })
    } else {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 300
      })
    }

    closeDeleteLoading()
    closeDeleteDialog()
  }

  function getDynamicLangValue(data: Response.MemberLevelLangTitle): string {
    if (!data || typeof data !== "object") {
      console.error("Invalid data format:", data) // Log error
      return ""
    }

    const nowLang = languageStore.currentLanguageOption.backendKey as LANGUAGE_TYPE.Enums
    if (nowLang in data) {
      return data[nowLang]
    } else {
      // Log to check the available keys
      console.log("Available keys in data:", Object.keys(data))
      // If the specific language key is not found, return the first value
      for (const key in data) {
        return data[key as LANGUAGE_TYPE.Enums]
      }
    }
    return "N/A" // Default value if no valid key found
  }

  function getDynamicCurrencyValue(data: Response.CurrencyValue) {
    if (!data) return ""

    if ("MYR" in data) {
      return data["MYR"]
    } else {
      // 没有 MYR 的值，则取第一个值
      for (const key in data) {
        return data[key]
      }
    }
    return ""
  }

  function getDynamicCurrencySingleWithdraw(data: Response.SingleWithdrawLimit) {
    if (!data)
      return {
        min: "",
        max: ""
      }

    if ("MYR" in data) {
      return data["MYR"]
    } else {
      // 没有 MYR 的值，则取第一个值
      for (const key in data) {
        return data[key]
      }
    }
    return {
      min: "",
      max: ""
    }
  }

  watch(
    () => currencyStore.currentCurrency,
    (newValue) => {
      if (!newValue) {
        return
      }
      levelSettings.currentCurrency = newValue
    }
  )
</script>

<style lang="scss" scoped>
  :deep(.mask) {
    width: 100%;
    height: 100%;
    display: block;
    background: rgba(0, 0, 0, 0.05);
    cursor: not-allowed;
    z-index: 1;
  }
  .audit-multiple-container {
    border: 0.0625rem solid #999;
    .q-btn {
      height: 1.25rem;
      background-color: #f3f4ff;
      font-size: 0.625rem;
    }
    .audit-multiple {
      border-left: 0.0625rem solid #999;
      border-right: 0.0625rem solid #999;
      ::v-deep(input.q-field__input) {
        text-align: center;
      }
    }
  }
  ::v-deep(.q-table thead th) {
    border-right: 0.15vw solid rgba(255, 255, 255, 0.71) !important;
    border-bottom: 0.15vw solid rgba(255, 255, 255, 0.71) !important;
  }
</style>
