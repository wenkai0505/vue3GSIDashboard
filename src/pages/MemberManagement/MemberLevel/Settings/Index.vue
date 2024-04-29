<template>
  <div class="q-pa-md">
    <q-card class="q-mb-md q-pb-md">
      <q-form>
        <q-card-section>
          <div class="text-bold row items-center q-px-lg">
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
                v-model="levelSettings.settlementCycle"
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
                        v-model="cycleSettings.week"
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
                            dropdownData.weeks.filter((item) => item.value === cycleSettings.week)[0]
                              ? $t(dropdownData.weeks.filter((item) => item.value === cycleSettings.week)[0].label)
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

                <!-- 月結算 -->
                <!-- <template v-slot:label-2="opt">
                  <div class="row items-center text-left" style="min-width: 15rem">
                    <div class="text-weight-bold" style="width: 4em">{{ opt.label }}</div>
                    <div class="col row items-center q-ml-xl">
                      {{ $t("common.every_month") }}
                      <q-select
                        v-model="cycleSettings.month"
                        :options="dropdownData.months"
                        outlined
                        dense
                        emit-value
                        map-options
                        color="primary"
                        class="q-mx-sm"
                      />
                      {{ $t("common.day") }}
                    </div>
                  </div>
                </template> -->

                <!-- 季結算 -->
                <!-- <template v-slot:label-3="opt">
                  <div class="row items-center text-left" style="min-width: 15rem">
                    <div class="text-weight-bold" style="width: 4em">{{ opt.label }}</div>
                    <div class="col row items-center q-ml-xl">
                      {{ $t("common.every_season_tip") }}
                      <q-select
                        v-model="cycleSettings.season"
                        :options="dropdownData.months"
                        outlined
                        dense
                        emit-value
                        map-options
                        color="primary"
                        class="q-mx-sm"
                      />
                      {{ $t("common.day") }}
                    </div>
                  </div>
                </template> -->

                <!-- 半年結算 -->
                <!-- <template v-slot:label-4="opt">
                  <div class="row items-center text-left" style="min-width: 15rem">
                    <div class="text-weight-bold">{{ opt.label }}</div>
                    <div class="col row items-center q-ml-xl">
                      {{ $t("common.every_half_tip") }}
                      <q-select
                        v-model="cycleSettings.halfYear"
                        :options="dropdownData.months"
                        outlined
                        dense
                        emit-value
                        map-options
                        color="primary"
                        class="q-mx-sm"
                      />
                      {{ $t("common.day") }}
                    </div>
                  </div>
                </template> -->
              </q-option-group>
            </div>
          </div>

          <!-- 晉升條件 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("common.level_up_condition") }}</div>
            <div class="col">
              <!-- 有效投注 -->
              <div>
                <q-checkbox
                  v-model="levelSettings.levelUpCondition.validBetting.status"
                  :label="$t('table_header.validate_bet')"
                  :disable="!allowEdit"
                />
              </div>
              <div class="q-pl-md row">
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
              </div>

              <!-- 存款金額 -->
              <div>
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
              </div>
            </div>
          </div>

          <!-- 跳級 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("common.skip_level") }}</div>
            <div class="col">
              <q-option-group
                v-model="levelSettings.skip"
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
                v-model="levelSettings.sendType"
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
                v-model="levelSettings.repeatDistributionType"
                color="primary"
                :options="repeatDistributionTypeList"
                :disable="!allowEdit"
                inline
              />
            </div>
          </div>

          <!-- 領取期限 -->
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

          <!-- 稽核倍率 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("common.audit_ratio") }}</div>
            <div class="col">
              <q-input
                v-model.number="levelSettings.ratio"
                outlined
                dense
                hide-bottom-space
                :disable="!allowEdit"
                style="max-width: 10rem"
                class="text-center"
              >
                <template #before>
                  <q-btn round dense flat icon="remove" :disable="!allowEdit" @click="addRatio(-0.01)" />
                </template>

                <template #after>
                  <q-btn round dense flat icon="add" :disable="!allowEdit" @click="addRatio(0.01)" />
                </template>
              </q-input>
            </div>
          </div>

          <!-- 阻擋派發標籤 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("common.block_send_tag") }}</div>
            <div class="col">
              <div class="text-grey-8 q-pl-sm" style="line-height: 2rem">{{ $t("common.tag_choice") }}</div>
              <!-- 入款標籤 -->
              <div class="col-12">
                <q-checkbox
                  v-model="levelSettings.blockSendTags.deposit.status"
                  :label="$t('common.deposit_tag')"
                  :disable="!allowEdit"
                  color="primary"
                />
              </div>
              <div class="col-12">
                <q-option-group
                  v-model="levelSettings.blockSendTags.deposit.list"
                  :options="blockTagList"
                  color="primary"
                  type="checkbox"
                  :disable="!allowEdit || !levelSettings.blockSendTags.deposit.status"
                  inline
                />
              </div>

              <!-- 出款標籤 -->
              <div class="col-12">
                <q-checkbox
                  v-model="levelSettings.blockSendTags.withdraw.status"
                  :label="$t('common.withdraw_tag')"
                  :disable="!allowEdit"
                  color="primary"
                />
              </div>
              <div class="col-12">
                <q-option-group
                  v-model="levelSettings.blockSendTags.withdraw.list"
                  :options="blockTagList"
                  color="primary"
                  type="checkbox"
                  :disable="!allowEdit || !levelSettings.blockSendTags.withdraw.status"
                  inline
                />
              </div>

              <!-- 優惠標籤 -->
              <div class="col-12">
                <q-checkbox
                  v-model="levelSettings.blockSendTags.promotion.status"
                  :label="$t('common.promote_tag')"
                  :disable="!allowEdit"
                  color="primary"
                />
              </div>
              <div class="col-12">
                <q-option-group
                  v-model="levelSettings.blockSendTags.promotion.list"
                  :options="blockTagList"
                  color="primary"
                  type="checkbox"
                  :disable="!allowEdit || !levelSettings.blockSendTags.promotion.status"
                  inline
                />
              </div>
            </div>
          </div>

          <!-- 阻擋晉級標籤 -->
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-3 col-sm-1">{{ $t("common.block_level_up_tag") }}</div>
            <div class="col">
              <div class="text-grey-8 q-pl-sm" style="line-height: 2rem">{{ $t("common.tag_choice") }}</div>
              <!-- 入款標籤 -->
              <div class="col-12">
                <q-checkbox
                  v-model="levelSettings.blockLevelUpTags.deposit.status"
                  :label="$t('common.deposit_tag')"
                  :disable="!allowEdit"
                  color="primary"
                />
              </div>
              <div class="col-12">
                <q-option-group
                  v-model="levelSettings.blockLevelUpTags.deposit.list"
                  :options="blockTagList"
                  color="primary"
                  type="checkbox"
                  :disable="!allowEdit || !levelSettings.blockLevelUpTags.deposit.status"
                  inline
                />
              </div>

              <!-- 出款標籤 -->
              <div class="col-12">
                <q-checkbox
                  v-model="levelSettings.blockLevelUpTags.withdraw.status"
                  :label="$t('common.withdraw_tag')"
                  :disable="!allowEdit"
                  color="primary"
                />
              </div>
              <div class="col-12">
                <q-option-group
                  v-model="levelSettings.blockLevelUpTags.withdraw.list"
                  :options="blockTagList"
                  color="primary"
                  type="checkbox"
                  :disable="!allowEdit || !levelSettings.blockLevelUpTags.withdraw.status"
                  inline
                />
              </div>

              <!-- 優惠標籤 -->
              <div class="col-12">
                <q-checkbox
                  v-model="levelSettings.blockLevelUpTags.promotion.status"
                  :label="$t('common.promote_tag')"
                  :disable="!allowEdit"
                  color="primary"
                />
              </div>
              <div class="col-12">
                <q-option-group
                  v-model="levelSettings.blockLevelUpTags.promotion.list"
                  :options="blockTagList"
                  color="primary"
                  type="checkbox"
                  :disable="!allowEdit || !levelSettings.blockLevelUpTags.promotion.status"
                  inline
                />
              </div>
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

    <div class="row q-mb-md justify-between">
      <q-select
        v-model="levelSettings.currentCurrency"
        :options="currencyTags"
        dense
        outlined
        emit-value
        map-options
        color="primary"
        style="max-width: 10rem"
        @update:modelValue="onCurrentCurrencyList"
      />
      <q-btn outline color="main-color" @click="onAdd">
        {{ $t("btn.add_level") }}
        <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
      </q-btn>
    </div>

    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="tableData"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #header="props">
        <q-tr :props="props">
          <q-th rowspan="2">{{ $t("table_header.distribution_level") }}</q-th>
          <q-th rowspan="2">{{ $t("table_header.level_name") }}</q-th>
          <q-th colspan="2">{{ $t("table_header.level_up_condition") }}</q-th>
          <q-th colspan="2">{{ $t("table_header.level_up_offer") }}</q-th>
          <q-th colspan="2">{{ $t("table_header.withdraw_limit_by_day") }}</q-th>
          <q-th rowspan="2">{{ $t("table_header.remark") }}</q-th>
          <q-th rowspan="2">{{ $t("table_header.actions") }}</q-th>
        </q-tr>
        <q-tr>
          <q-th>{{ $t("table_header.validate_bet") }}</q-th>
          <q-th>{{ $t("table_header.deposit_amount") }}</q-th>
          <q-th>{{ $t("table_header.level_up_reward") }}</q-th>
          <q-th>{{ $t("table_header.birthday_reward") }}</q-th>
          <q-th>{{ $t("table_header.withdraw_limit_amount") }}</q-th>
          <q-th>{{ $t("table_header.withdraw_count") }}</q-th>
        </q-tr>
      </template>
      <template #body="props">
        <q-tr :props="props">
          <!-- 派發等級 -->
          <q-td>{{ getDynamicLangValue(props.row.level) }}</q-td>
          <!-- 層級名稱 -->
          <q-td>{{ getDynamicLangValue(props.row.lang) }}</q-td>

          <!-- 有效投注 -->
          <q-td>{{ moneyFormat(getDynamicCurrencyValue(props.row.promotion_valid_bet)) }}</q-td>

          <!-- 存款金額 -->
          <q-td>{{ moneyFormat(getDynamicCurrencyValue(props.row.promotion_deposit)) }}</q-td>

          <!-- 晉級禮金 -->
          <q-td>{{ moneyFormat(getDynamicCurrencyValue(props.row.promotion_bonus)) }}</q-td>

          <!-- 生日禮金 -->
          <q-td>{{ moneyFormat(getDynamicCurrencyValue(props.row.promotion_birthday_bonus)) }}</q-td>

          <!-- 取款限額 -->
          <q-td>{{
            `${moneyFormat(getDynamicCurrencySingleWithdraw(props.row.single_withdraw_limit).min)} - ${moneyFormat(
              getDynamicCurrencySingleWithdraw(props.row.single_withdraw_limit).max
            )}`
          }}</q-td>

          <!-- 取款次數 -->
          <q-td>{{ moneyFormat(getDynamicCurrencyValue(props.row.withdraw_count)) }}</q-td>

          <!-- 備註 -->
          <q-td>{{ props.row.remark }}</q-td>

          <!-- 功能 -->
          <q-td>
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
  import { onMounted, ref, reactive, computed, watchEffect } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRouter } from "vue-router"
  import { clone } from "ramda"
  import { useMemberLevelStore } from "@/stores/memberLevel"
  import { useLanguageStore } from "@/stores/languageStore"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import {
    SETTLEMENT_CYCLE,
    SEND_TYPE,
    LEVEL_UP_CONDITION_SINCE,
    PROTECT_LEVEL,
    BLOCK_TAG,
    LANGUAGE_TYPE,
    REPEAT_DISTRIBUTION_TYPE
  } from "@/utils/constants"
  import { getMemberLevelSettings, getMemberLevelDetail, deleteMemberLevelSettings } from "@/api/memberLevel"
  import type * as Response from "@/api/response.type"
  import { getCurrencyList } from "@/api/common"

  const { t } = useI18n()
  const { moneyFormat, genTimeFormat, roundTo } = useCommon()
  const router = useRouter()
  const $q = useQuasar()
  const memberLevetStore = useMemberLevelStore()
  const languageStore = useLanguageStore()

  const { search, tableData, totalSize } = useSearch(getMemberLevelSettings)

  const allowEdit = ref(false)
  const levelSettings = reactive({
    settlementCycle: SETTLEMENT_CYCLE.Enums.Daily,
    sendType: SEND_TYPE.Enums.Auto,
    repeatDistributionType: REPEAT_DISTRIBUTION_TYPE.Enums.repeat,
    levelUpCondition: {
      validBetting: {
        status: true,
        type: LEVEL_UP_CONDITION_SINCE.Enums.FromBeginning,
        currentDate: genTimeFormat(new Date(), "yyyy/MM/dd")
      },
      withdrawAmount: {
        status: true,
        type: LEVEL_UP_CONDITION_SINCE.Enums.FromBeginning,
        currentDate: genTimeFormat(new Date(), "yyyy/MM/dd")
      }
    },
    skip: true,
    protectLevel: PROTECT_LEVEL.Enums.Never,
    ratio: 0,
    period: 0,
    periodCurrency: 0,
    blockSendTags: {
      withdraw: {
        status: true,
        list: [BLOCK_TAG.Enums.Deposit]
      },
      deposit: {
        status: true,
        list: [BLOCK_TAG.Enums.Deposit]
      },
      promotion: {
        status: true,
        list: [BLOCK_TAG.Enums.Deposit]
      }
    },
    blockLevelUpTags: {
      withdraw: {
        status: true,
        list: [BLOCK_TAG.Enums.Deposit]
      },
      deposit: {
        status: true,
        list: [BLOCK_TAG.Enums.Deposit]
      },
      promotion: {
        status: true,
        list: [BLOCK_TAG.Enums.Deposit]
      }
    },
    currentCurrency: 0
  })

  interface newItemType {
    label?: string
    value?: number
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
    currencyList.map((e) => {
      const label = e.label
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
    Object.values(SEND_TYPE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(SEND_TYPE.I18nKeys[item as keyof typeof SEND_TYPE.I18nKeys]),
        value: item
      }))
  )

  const repeatDistributionTypeList = computed(() =>
    Object.values(REPEAT_DISTRIBUTION_TYPE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(REPEAT_DISTRIBUTION_TYPE.I18nKeys[item as keyof typeof REPEAT_DISTRIBUTION_TYPE.I18nKeys]),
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

  const cycleSettings = reactive({
    week: 0,
    month: 0,
    season: 0,
    halfYear: 0
  })

  const { genWeeks, genMonths } = useCommon()
  const dropdownData = reactive({
    weeks: genWeeks(),
    months: genMonths()
  })

  function addRatio(num: number) {
    levelSettings.ratio = roundTo((levelSettings.ratio += num), 2)
  }

  function addPeriod(num: number) {
    levelSettings.period = roundTo((levelSettings.period += num), 2)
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
  async function onSave() {
    loading.value = true
    setTimeout(() => {
      loading.value = false

      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })

      allowEdit.value = false
    }, 1000)
  }
  async function onCurrentCurrencyList() {
    console.log(levelSettings.currentCurrency, "num,")
    await search()
  }

  watchEffect(() => {
    if (!levelSettings.ratio || isNaN(levelSettings.ratio) || levelSettings.ratio < 0) {
      levelSettings.ratio = 0
    }
  })

  onMounted(async () => {
    console.log("on settings")
    getCurrency()

    await search()

    cycleSettings.week = dropdownData.weeks[0].value
    cycleSettings.month = dropdownData.months[0].value
    cycleSettings.season = dropdownData.months[0].value
    cycleSettings.halfYear = dropdownData.months[0].value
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
      const { code, data, msg } = await getMemberLevelDetail(item.id)
      if (code === 0) {
        await memberLevetStore.copyMemberLevelItem(data)
        router.push({
          name: "AddMemberLevelSetting"
        })
      } else {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
      }
    } catch (error) {
      $q.loading.hide()
    }
    $q.loading.hide()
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
      await search()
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
    if (!data) return ""
    const nowLang = languageStore.currentLanguageOption.backendKey as LANGUAGE_TYPE.Enums
    if (nowLang in data) {
      return data[nowLang]
    } else {
      // 没有 MYR 的值，则取第一个值
      for (const key in data) {
        return data[key as LANGUAGE_TYPE.Enums]
      }
    }
    return ""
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
</style>
