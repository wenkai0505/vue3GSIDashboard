<template>
  <div class="q-pa-md">
    <q-card class="editWrapper_v2" style="background: #fff">
      <q-form>
        <q-card-section class="q-pt-lg">
          <div class="bold h1-bold text-center grey">{{ $t("edit_form.edit_commission_group") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row col-12 col-sm languageTabsWrapper">
            <div class="col-12">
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
                  class="q-px-none q-mr-md"
                  content-class="languageTabItem"
                />
              </q-tabs>

              <q-tab-panels v-model="language.current" animated swipeable>
                <q-tab-panel
                  v-for="(lang, key) in language.list"
                  :key="key"
                  :name="lang.value"
                  :label="lang.label"
                  class="q-px-none"
                >
                  <div class="text-h6 max-w">
                    <q-input
                      v-model.trim="formData.titles[lang.label]"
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
          </div>
          <div class="row q-mb-sm q-px-md edit_area_style1">
            <!-- 結算週期 -->
            <q-card class="my-card q-mt-sm bg-transparent">
              <div>
                <p class="h7-bold">{{ $t("table_header.settle_cycle") }}</p>
              </div>
              <q-card-actions class="q-px-none q-py-none" align="left">
                <q-option-group v-model="formData.period_type" color="primary" :options="settlementCycleList" inline>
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

                  <!--<template v-slot:label-2="opt">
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
                </template>-->

                  <!-- 季結算 -->
                  <template v-slot:label-3="opt">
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
                  </template>

                  <!-- 半年結算 -->
                  <template v-slot:label-4="opt">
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
                  </template>
                </q-option-group>
              </q-card-actions>
            </q-card>
          </div>
          <!-- 結算週期 -->
          <div class="text-bold row items-center q-mt-md">
            <div class="q-mr-md">{{ $t("table_header.settle_cycle") }}</div>
            <div>
              <q-option-group v-model="formData.period_type" color="primary" :options="settlementCycleList" inline>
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

                <!--<template v-slot:label-2="opt">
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
                </template>-->

                <!-- 季結算 -->
                <template v-slot:label-3="opt">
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
                </template>

                <!-- 半年結算 -->
                <template v-slot:label-4="opt">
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
                </template>
              </q-option-group>
            </div>
          </div>
          <div class="row items-center q-mt-md">
            <!-- 有效时间 -->
            <label class="q-mr-md text-bold">{{ $t("common.effective_time") }}</label>
            <div class="d-flex">
              <DateTimePicker
                :date-time-model="dateTimeSelector"
                :use-time-picker="true"
                :on-update-date-time="onUpdateDateTime"
              />
            </div>
          </div>
          <!-- 派發方式 -->
          <div class="row items-center q-mt-md">
            <div class="q-mr-md text-bold">{{ $t("table_header.reward_type") }}</div>
            <div class="text-bold row items-center">
              <div class="col">
                <q-option-group v-model="formData.dispatch_type" color="primary" :options="sendTypeList" inline />
              </div>
            </div>
          </div>
          <div class="row items-center q-mt-md" v-if="walletSwitch">
            <div class="q-mr-md text-bold">{{ $t("edit_form.bonus_type") }}</div>
            <div class="text-bold row items-center">
              <q-select
                v-model="formData.wallet_type"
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
          <div class="row items-center q-mt-md">
            <!-- 稽核倍數 -->
            <label class="q-mr-md text-bold">{{ $t("edit_form.audit_multiple") }}</label>

            <div class="row items-center no-wrap audit-multiple-container">
              <q-btn size="md" square flat @click="subStep">-</q-btn>
              <q-number
                v-model="formData.audit_rate"
                :options="generalOptions"
                dense
                borderless
                square
                class="audit-multiple"
              />
              <q-btn size="md" square flat @click="addStep">+</q-btn>
            </div>
          </div>
          <!-- 盈虧 -->
          <div class="row items-center q-mt-md">
            <div class="q-mr-md text-bold">{{ $t("table_header.reward_type") }}</div>
            <div class="text-bold row items-center">
              <div class="col">
                <q-option-group
                  v-model="formData.calculate_type"
                  color="primary"
                  :options="[
                    { label: $t(CALCULATE_TYPE.I18nKeys[CALCULATE_TYPE.Enums.ValidBet]), value: 1 },
                    { label: $t(CALCULATE_TYPE.I18nKeys[CALCULATE_TYPE.Enums.WinLose]), value: 2 }
                  ]"
                  inline
                />
              </div>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pa-none">
          <MemberLevelTags :parent-value="formData.level_ids" @update:parentValue="handelMemberLevelTags" />
          <BlockTags
            :parent-value="formData.label_ids"
            :showTitle="true"
            @update:labelValue="handelMergeTags"
            v-if="!spinShow"
          />
        </q-card-section>

        <q-card-section>
          <!-- 派發門檻（有效投注） -->
          <q-card-section class="q-pb-xs">
            <div class="text-h6 text-bold title">{{ distributionThresholdText }}</div>
          </q-card-section>
          <q-table
            v-if="formatTableData.distributionThresholdList"
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :columns="formatTableColumn"
            :rows="formatTableData.distributionThresholdList.slice(0, 1)"
            row-key="id"
            table-header-class="bg-success"
          >
            <template v-slot:body="props">
              <q-tr :key="props.row.currency_id">
                <q-td v-for="col in formatTableData.distributionThresholdList" :key="col.currency_name">
                  <q-input
                    type="number"
                    v-model.number="col.threshold"
                    class="col-6"
                    outlined
                    stack-label
                    input-class="text-right"
                    :min="0"
                  >
                  </q-input>
                </q-td>
              </q-tr>
            </template>
          </q-table>
          <!-- 單次結算派發上限 -->
          <q-card-section class="q-pb-xs">
            <div class="text-h6 text-bold title">{{ $t("edit_form.single_settlement_distribution_limit") }}</div>
          </q-card-section>
          <q-table
            v-if="formatTableData.dispatchAmountLimitList"
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :columns="formatTableColumn"
            :rows="formatTableData.dispatchAmountLimitList.slice(0, 1)"
            row-key="id"
            table-header-class="bg-success"
          >
            <template v-slot:body="props">
              <q-tr :key="props.row.id">
                <q-td v-for="col in formatTableData.dispatchAmountLimitList" :key="col.name">
                  <q-input
                    type="number"
                    v-model.number="col.amount"
                    class="col-6"
                    outlined
                    stack-label
                    input-class="text-right"
                    :min="0"
                  >
                  </q-input>
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </q-card-section>

        <q-card-section>
          <q-card-section class="q-pb-xs">
            <div class="text-h6 text-bold title">{{ $t("edit_form.commission_ratio_setting") }}</div>

            <div class="other-group">
              <div class="row items-center d-flex direction">
                <span>{{ $t("edit_form.set_by_category") }}</span>
                <q-btn
                  outline
                  color="main-color"
                  class="b-radius-30 q-mr-md"
                  :class="{ 'bg-main-color': item.value === selectedGameType }"
                  v-for="item in filteredGameTypeDropdownList"
                  :key="item.value"
                  @click="setGameType(item.value)"
                >
                  {{ item.label }}
                </q-btn>
                <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
                  <q-btn size="md" square flat @click="categorySubStep('categoryPercent')">-</q-btn>
                  <q-number
                    v-model="categoryPercent"
                    :options="generalOptions"
                    dense
                    borderless
                    square
                    class="audit-multiple"
                  >
                    <template v-slot:append> % </template>
                  </q-number>
                  <q-btn size="md" square flat @click="categoryAddStep('categoryPercent')">+</q-btn>
                </div>
                <q-btn color="main-color" class="q-mr-md" @click="onSettingCategory">
                  {{ $t("btn.settings") }}
                </q-btn>
              </div>

              <div class="row items-center d-flex direction">
                <span>{{ $t("edit_form.set_by_currency") }}</span>
                <q-btn
                  outline
                  color="main-color"
                  class="b-radius-30 q-mr-md"
                  :class="{ 'bg-main-color': item.value === selectedSetCurrency }"
                  v-for="item in currencyDropdownList"
                  :key="item.value"
                  @click="setCurrency(item.value)"
                >
                  {{ item.label }}
                </q-btn>
                <div class="q-pt-md">
                  <div class="row items-center no-wrap audit-multiple-container">
                    <q-btn size="md" square flat @click="categorySubStep('categoryCurrency')">-</q-btn>
                    <q-number
                      v-model="categoryCurrency"
                      :options="generalOptions"
                      dense
                      borderless
                      square
                      class="audit-multiple"
                    >
                      <template v-slot:append> % </template>
                    </q-number>
                    <q-btn size="md" square flat @click="categoryAddStep('categoryCurrency')">+</q-btn>
                  </div>
                </div>
                <q-btn color="main-color" class="q-mr-md" @click="onSettingCurrency">
                  {{ $t("btn.settings") }}
                </q-btn>
              </div>
            </div>
            <div class="row tableWrapper">
              <div class="col-12">
                <q-tabs
                  v-model="filteredGameType.current"
                  dense
                  class="bg-transparent text-grey-8"
                  active-color="main-color"
                  content-class="languageTab"
                  outside-arrows
                  style="width: 100%"
                >
                  <q-tab
                    outline
                    color="main-color"
                    class="b-radius-30 q-mr-md"
                    v-for="item in filteredGameType.list"
                    :key="item.value"
                    :name="item.value"
                    :label="item.label"
                  />
                </q-tabs>
                <q-tab-panels v-model="filteredGameType.current" animated swipeable>
                  <q-tab-panel
                    v-for="item in filteredGameType.list"
                    :name="item.value"
                    :value="item.value"
                    :label="item.value"
                    class="q-px-none"
                  >
                    <q-table
                      v-if="isLoading"
                      :rows="formatTableData.rebateRateConfigList[filteredGameType.current - 1].result"
                      :columns="formatGameTableColumn"
                      row-key="id"
                      hide-pagination
                      flat
                      :pagination="{
                        rowsPerPage: 100,
                        page: 1
                      }"
                    >
                      <template v-slot:body="props">
                        <q-tr>
                          <q-td key="provider_name">
                            {{ props.row.product_name }}
                          </q-td>
                          <q-td
                            v-for="(col, idx) in formatGameTableColumn.length - 1"
                            :key="props.row.currencyRate[idx]"
                          >
                            <q-input
                              type="number"
                              v-model.number="props.row.currencyRate[idx].rate"
                              class="col-6"
                              input-class="text-right"
                              outlined
                              stack-label
                              :min="0"
                              v-if="props.row.currencyRate[idx].product_code !== -1"
                            >
                              <template v-slot:append> % </template>
                            </q-input>

                            <q-input
                              type="number"
                              v-model.number="props.row.currencyRate[idx].rate"
                              class="col-6"
                              style="visibility: hidden"
                              v-else
                            >
                            </q-input>
                          </q-td>
                        </q-tr>
                      </template>
                    </q-table>
                  </q-tab-panel>
                </q-tab-panels>
              </div>
            </div>
          </q-card-section>
          <div></div>
        </q-card-section>
        <q-card-actions class="q-py-md" align="center">
          <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="btnSubmit" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed, watch } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { useWalletBouns } from "@/hook/useWalletBouns"
  import { getCommssionSettingSingleList, updateCommssionSetting } from "@/api/commissionManagement"

  import { getProductDropdown } from "@/api/product"
  import {
    CURRENCY_TYPE,
    GAME_TYPE,
    LANGUAGE_TYPE,
    SETTLEMENT_CYCLE,
    SEND_TYPE,
    BONUS_WALLET_TYPE,
    CALCULATE_TYPE
  } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/gameType"
  import BlockTags from "./component/BlockTags.vue"
  import memberTagOption from "@/components/forms/memberTagOption.vue"
  import MemberLevelTags from "./component/MemberLevelTags.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useDecimal } from "@/hook/useDecimal"
  import { useSiteStore } from "@/stores/siteStore"
  import { getCurrencyList } from "@/api/common"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import { format } from "date-fns"
  import type { GetCommissionSettingList } from "@/api/request.type"

  const queryStore = useQueryStore()
  const { preciseAdd, preciseSubtract } = useDecimal()
  const { walletSwitch } = useWalletBouns()

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const siteStore = useSiteStore()
  const categoryPercent = ref(0)
  const categoryCurrency = ref(0)
  const selectedGameType = ref(1)
  const selectedSetCurrency = ref(0)
  const $q = useQuasar()
  const isLoading = ref(false)
  const auditMultipleStep = 0.5
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
  }
  const form = reactive<GetCommissionSettingList[]>([
    {
      id: 0,
      titles: [],
      period_type: 0,
      audit_rate: 0,
      dispatch_type: 0,
      days_of_week: 0,
      dispatch_threshold: [],
      dispatch_amount_limit: [],
      level_ids: [],
      label_ids: [],
      rebate_rate_config: [],
      start_at: "",
      end_at: "",
      wallet_type: BONUS_WALLET_TYPE.Enums.GENERALLY,
      calculate_type: CALCULATE_TYPE.Enums.ValidBet
    }
  ])
  const { genWeeks, genMonths, genTimeFormat, numberEnumToArray } = useCommon()
  const dropdownData = reactive({
    weeks: genWeeks(),
    months: genMonths()
  })
  const cycleSettings = reactive({
    week: 0,
    month: 0,
    season: 0,
    halfYear: 0
  })
  const settlementCycleList = computed(() =>
    Object.values(SETTLEMENT_CYCLE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(SETTLEMENT_CYCLE.I18nKeys[item as keyof typeof SETTLEMENT_CYCLE.I18nKeys]),
        value: item
      }))
  )
  const sendTypeList = computed(() =>
    Object.values(SEND_TYPE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(SEND_TYPE.I18nKeys[item as keyof typeof SEND_TYPE.I18nKeys]),
        value: item
      }))
  )
  const gameTypeDropdownList = genEnumToDropdown(Enums, GAME_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })
  const filteredGameTypeDropdownList = computed(() => {
    console.log(gameTypeDropdownList)
    return gameTypeDropdownList.filter((item) => item.value !== 0)
  })
  const bounsDropdownList = computed(() => {
    return numberEnumToArray(BONUS_WALLET_TYPE.Enums).map((item) => {
      const label = t(BONUS_WALLET_TYPE.I18nKeys[item as keyof typeof BONUS_WALLET_TYPE.I18nKeys]) || "common.unknow"
      return {
        label,
        value: item as number
      }
    })
  })

  const languageList = computed(() => {
    const languageList = siteStore.langList
    return languageList.map((e) => {
      const label = e.label
      const value = e.value
      return {
        label,
        value
      }
    })
  })
  const language = ref({
    list: languageList,
    current: languageList?.value[0] ? languageList?.value[0].value : 0
  })

  const filteredGameType = reactive({
    list: filteredGameTypeDropdownList,
    current: filteredGameTypeDropdownList.value[0].value
  })

  const distributionThresholdText = computed(() =>
    formData.calculate_type === 1 ? t("edit_form.distribution_threshold") : t("edit_form.distribution_threshold_win")
  )

  // Watcher to log the selected filteredGameType and formatTableData
  /*watch(
    () => filteredGameType.current,
    (newVal, oldVal) => {
      console.log(`Selected filteredGameType: ${newVal}`)
      initTable()
      console.log("formatTableData:", formatTableData)
    }
  )*/
  // Set up init table columns
  type CurrencyRate = {
    rate: number
    currencyId: number
    product_code: number
  }
  type ResultItem = {
    currencyRate: CurrencyRate[]
  }
  type RebateRateConfig = {
    value: number
    result: ResultItem[]
  }
  type DistributionThreshold = {
    currency_id: string // 根据你的需求调整类型
    currency_name: string // 根据你的需求调整类型
    threshold: number
  }

  type DispatchAmountLimit = {
    currency_id: string // 根据你的需求调整类型
    currency_name: string // 根据你的需求调整类型
    amount: number | string
  }
  const formatTableData = reactive({
    distributionThresholdList: [] as DistributionThreshold[],
    dispatchAmountLimitList: [] as DispatchAmountLimit[],
    rebateRateConfigList: [] as RebateRateConfig[]
  })

  interface newItemType {
    label?: string
    value?: number
  }
  const currencyDropdownList = reactive<newItemType[]>([])

  interface FormatResultItem {
    game_type: string
    product_id: number
    currency_id: number
    rate: string
  }

  const getCurrency = async () => {
    const { data } = await getCurrencyList()

    if (!data || !Object.keys(data).length) {
      currencyDropdownList.length = 0
      return
    }
    for (const [currency, value] of Object.entries(data)) {
      const newItem = {
        label: currency,
        value: value
      } as newItemType
      currencyDropdownList.push(newItem)
    }
  }

  const formatTableColumn = computed((): CustomColumn[] => {
    return currencyDropdownList
      .map((currency) => {
        return {
          name: currency.value ? currency.value : "",
          label: currency.label || "",
          field: currency.label || "",
          sortable: false,
          align: "center"
        } as CustomColumn
      })
      .sort((a, b) => Number(a.name) - Number(b.name))
  })

  const formatGameTableColumn = computed((): CustomColumn[] => {
    const providerName = "provider_name"
    const gameColumns = currencyDropdownList.map((currency) => {
      return {
        name: currency.value ? currency.value : "",
        label: currency.label || "",
        field: currency.label || "",
        sortable: false,
        align: "center"
      } as CustomColumn
    })

    // 在開頭插入 providerName
    gameColumns.unshift({
      name: providerName,
      label: t("query_params.product_name"),
      field: providerName,
      sortable: false,
      align: "center"
    } as CustomColumn)

    return gameColumns.sort((a, b) => Number(a.name) - Number(b.name))
  })
  function goBack() {
    router.back()
  }

  function mapCurrency(productCurrency: string | undefined) {
    // 找到對應的物件
    const mappedCurrency = currencyDropdownList.find((item) => productCurrency === item.label)

    // 如果找到則返回物件，否則返回 false
    return mappedCurrency || false
  }

  interface productItem {
    product_code: number
    product_name: string
    game_type_id: number
    currency: string
  }

  const ProductDropdown = ref<productItem[]>([])

  const { search, spinShow, isSuccess, tableData } = useSearch(getCommssionSettingSingleList)
  let productList = ref<string[]>([])
  onMounted(async () => {
    await getCurrency()
    const { data }: { data: productItem[] } = await getProductDropdown()
    ProductDropdown.value = data
    const id = route.params.id as string
    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        } else {
          isLoading.value = true
          // 語系設定
          const result = siteStore.langList
          // formData.titles = result
          formData.titles = tableData.value.titles
          formData.period_type = tableData.value.period_type
          formData.dispatch_type = tableData.value.dispatch_type
          formData.audit_rate = Number(tableData.value.audit_rate)

          const start = new Date(tableData.value.start_at)
          const end = new Date(tableData.value.end_at)

          dateTimeSelector.from = genTimeFormat(start.toISOString().replace("Z", "") as any, "yyyy-MM-dd", false) || ""
          dateTimeSelector.to = genTimeFormat(end.toISOString().replace("Z", ""), "yyyy-MM-dd", false) || ""

          dateTimeSelector.fromHms = genTimeFormat(start.toISOString().replace("Z", ""), "HH:mm:ss", false)
          dateTimeSelector.toHms = genTimeFormat(end.toISOString().replace("Z", ""), "HH:mm:ss", false)

          formData.level_ids = tableData.value.level_ids.map((e: any) => e)
          formData.label_ids = tableData.value.label_ids.map((e: any) => e)
          // 派發门槛（有效投注）
          formData.dispatch_threshold = tableData.value.dispatch_threshold || []
          // 單次結算派發上限
          formData.dispatch_amount_limit = tableData.value.dispatch_amount_limit

          // 佣金比例設定
          formData.rebate_rate_config = tableData.value.rebate_rate_config
          initTable()
          // 結算週期
          cycleSettings.week = tableData.value.days_of_week ? tableData.value.days_of_week : dropdownData.weeks[0].value
          cycleSettings.month = dropdownData.months[0].value
          cycleSettings.season = dropdownData.months[0].value
          cycleSettings.halfYear = dropdownData.months[0].value

          formData.wallet_type = walletSwitch.value ? tableData.value.wallet_type : BONUS_WALLET_TYPE.Enums.GENERALLY
          formData.calculate_type = tableData.value.calculate_type
        }
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        //goBack()
      })
  })

  const initTable = () => {
    // 派發门槛（有效投注）
    formatTableData.distributionThresholdList = formatTableColumn.value.map((column) => {
      const currency_id = column.name
      const distributionItem = form[0].dispatch_threshold.find(
        (item) => item.currency_id.toString() === currency_id.toString()
      )
      const currency_name = column.label
      const threshold = distributionItem ? parseFloat(distributionItem.threshold.toString()) : 0
      return {
        currency_id,
        currency_name,
        threshold
      }
    })

    // 沒有資料的話給預設
    if (!form[0].dispatch_threshold || form[0].dispatch_threshold.length === 0) {
      formatTableData.distributionThresholdList = formatTableColumn.value.map((column) => ({
        currency_id: column.name,
        currency_name: column.label,
        threshold: 0
      }))
    }

    // 單次結算派發上限
    formatTableData.dispatchAmountLimitList = formatTableColumn.value.map((column) => {
      const currency_id = column.name
      const distributionItem = form[0].dispatch_amount_limit.find(
        (item: { currency_id: number; amount: string }) => item.currency_id === Number(currency_id)
      )
      const currency_name = column.label
      const amount = distributionItem ? parseFloat(distributionItem.amount) : 0
      return {
        currency_id,
        currency_name: currency_name,
        amount: amount
      }
    })

    // 沒有資料的話給預設
    if (!form[0].dispatch_amount_limit || form[0].dispatch_amount_limit.length === 0) {
      formatTableData.dispatchAmountLimitList = formatTableColumn.value.map((column) => ({
        currency_id: column.name,
        currency_name: column.label,
        amount: 0
      }))
    }

    // 佣金比例設定
    if (formatGameTableColumn.value.length !== 0) {
      const filteredResult = filteredGameType.list.map((gameType) => {
        // 筛选出符合当前 gameType 的数据
        const filteredItems = ProductDropdown.value.filter((item) => item.game_type_id === gameType.value)
        const result = filteredItems.map((product) => {
          const currencyRate = formatGameTableColumn.value
            .map((currencyColumn) => {
              if (currencyColumn.name === "provider_name") return null // 跳过 provider_name 列

              const mapC = mapCurrency(product.currency)
              const defaultData = {
                currencyId: Number(currencyColumn.name),
                currency_name: currencyColumn.label,
                rate: 0,
                game_type: gameType.value,
                product_name: product.product_name,
                //product_code: -1
                product_code: product.product_code
              }
              /*//如果幣別mapiing不到那就所有幣別可以輸入 例如IDR2 先保留
              if (!mapC) {
                const matchingProductMapping = filteredItems.find((item) => item.product_name === product.product_name)
                defaultData.product_code = matchingProductMapping?.product_code ?? -1
              } else {
                const matchingProduct = filteredItems.find(
                  (item) => item.currency === currencyColumn.label && item.product_name === product.product_name
                )
                defaultData.product_code = matchingProduct ? matchingProduct.product_code : -1
              }*/
              return defaultData
            })
            .filter(Boolean) // 过滤掉 null 值

          return {
            game_type: gameType.value,
            product_name: product.product_name,
            product_code: product.product_code,
            currencyRate
          }
        })

        return {
          ...gameType,
          result
        }
      })

      formatTableData.rebateRateConfigList = filteredResult

      const rateMap = new Map()
      formData.rebate_rate_config.forEach(
        (item: { game_type: string; product_code: number; currency_id: number; rate: string }) => {
          rateMap.set(`${item.product_code}-${item.currency_id}-${item.game_type}`, item.rate)
        }
      )

      // 更新 formatTableData.rebateRateConfigList
      formatTableData.rebateRateConfigList.forEach((gameType) => {
        gameType.result.forEach(
          (product: { currencyRate: { product_code: number; rate: number; currencyId: number }[] }) => {
            product.currencyRate.forEach(
              (currency: { product_code: number; currencyId: number; rate: number; game_type: number }) => {
                // 生成匹配键
                const key = `${currency.product_code}-${currency.currencyId}-${currency.game_type}`
                if (rateMap.has(key)) {
                  // 更新 rate
                  currency.rate = rateMap.get(key)
                }
              }
            )
          }
        )
      })
    }
  }

  const setCurrency = (value: any) => {
    categoryPercent.value = 0
    selectedSetCurrency.value = value
  }

  const setGameType = (value: any) => {
    categoryPercent.value = 0
    selectedGameType.value = value
  }
  const [formData] = form
  const handelMemberLevelTags = (value: number[]) => {
    formData.level_ids = value
  }
  const handelMergeTags = (value: never[]) => {
    console.log(value)
    formData.label_ids = value
  }

  function onCancel() {
    router.push({ name: "CommissionSettingList" })
  }

  const onSubmit = async () => {
    // Ensure dispatch_threshold is correctly structured
    formData.dispatch_threshold = formatTableData.distributionThresholdList.map((item: any) => ({
      currency_id: item.currency_id,
      threshold: item.threshold.toFixed(4) // Ensure threshold is formatted as string with 4 decimal places
    }))

    // Ensure dispatch_amount_limit is correctly structured
    formData.dispatch_amount_limit = formatTableData.dispatchAmountLimitList.map((item: any) => ({
      currency_id: item.currency_id,
      amount: item.amount.toFixed(4) // Ensure amount is formatted as string with 4 decimal places
    }))

    // Set the day of week to match the required format (0 for Sunday, 6 for Saturday)
    formData.days_of_week = cycleSettings.week === 7 ? 0 : cycleSettings.week

    // Get the rebate rate configuration data
    let formatResult: any[] = []
    formatTableData.rebateRateConfigList.forEach((item) => {
      item.result.forEach((product: any) => {
        product.currencyRate.forEach((pitem: { rate: number; currencyId: number; product_code: number }) => {
          if (pitem.rate !== 0 && pitem.product_code !== -1) {
            formatResult.push({
              game_type: product.game_type,
              product_code: pitem.product_code,
              currency_id: pitem.currencyId,
              rate: pitem.rate.toString()
            })
          }
        })
      })
    })

    formData.rebate_rate_config = formatResult

    formData.start_at =
      format(new Date(dateTimeSelector.from || 0), "yyyy-MM-dd") + " " + (dateTimeSelector.fromHms || "")

    formData.end_at = format(new Date(dateTimeSelector.to || 0), "yyyy-MM-dd") + " " + (dateTimeSelector.toHms || "")
    // Keep titles as an array
    /*formData.titles = formData.titles.map((title) => ({
      label: title.label,
      name: title.name
    }))*/

    // Add other required fields
    formData.id = route.params.id as string

    try {
      const response = await updateCommssionSetting(formData)

      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      setTimeout(() => {
        router.push({ name: "CommissionSettingList" })
        isLoading.value = false
      }, 500)
    } catch (error) {
      // Log the error response
      console.log("Error Response:", error)
    }
  }

  const onSettingCurrency = () => {
    formatTableData.rebateRateConfigList.forEach((item) => {
      // 目前有鎖定當下產品tab 如果不要拿掉判斷就好
      if (item.value === filteredGameType.current) {
        item.result.forEach((resultItem) => {
          resultItem.currencyRate.forEach((rateItem) => {
            if (rateItem.currencyId === selectedSetCurrency.value) {
              rateItem.rate = Number(categoryCurrency.value)
            }
          })
        })
      }
    })
  }
  const onSettingCategory = () => {
    formatTableData.rebateRateConfigList.forEach((item) => {
      if (item.value === selectedGameType.value) {
        item.result.forEach((resultItem) => {
          resultItem.currencyRate.forEach((rateItem) => {
            rateItem.rate = Number(categoryPercent.value)
          })
        })
      }
    })
  }
  const dateTimeSelector = reactive<{ from?: string; to?: string; fromHms?: string; toHms?: string }>({
    from: undefined,
    to: undefined,
    fromHms: undefined,
    toHms: undefined
  })
  const onUpdateDateTime = (newValue: { from: string; to: string; fromHms?: string; toHms?: string }) => {
    if (!newValue) {
      dateTimeSelector.from = undefined
      dateTimeSelector.to = undefined
      dateTimeSelector.fromHms = undefined
      dateTimeSelector.toHms = undefined
      return
    }
    dateTimeSelector.from = newValue.from
    dateTimeSelector.to = newValue.to
    dateTimeSelector.fromHms = newValue.fromHms
    dateTimeSelector.toHms = newValue.toHms
  }

  function addStep() {
    formData.audit_rate =
      typeof formData.audit_rate === "string" ? parseFloat(formData.audit_rate) : formData.audit_rate
    if (typeof formData.audit_rate !== "number" || isNaN(formData.audit_rate)) {
      formData.audit_rate = 0
    }
    formData.audit_rate = preciseAdd(formData.audit_rate as number, auditMultipleStep)
  }
  function subStep() {
    formData.audit_rate =
      typeof formData.audit_rate === "string" ? parseFloat(formData.audit_rate) : formData.audit_rate
    if (typeof formData.audit_rate !== "number" || isNaN(formData.audit_rate)) {
      formData.audit_rate = 0
    }
    if (formData.audit_rate) {
      formData.audit_rate = preciseSubtract(formData.audit_rate, auditMultipleStep)
    }
  }

  function updateCategoryValue(category: string, operation: (a: number, b: number) => number) {
    let target = category === "categoryPercent" ? categoryPercent : categoryCurrency

    target.value = typeof target.value === "string" ? parseFloat(target.value) : target.value

    if (typeof target.value !== "number" || isNaN(target.value)) {
      target.value = 0
    }
    target.value = operation(target.value as number, auditMultipleStep)
    if (target.value <= 0) {
      target.value = 0
    }
  }

  function categoryAddStep(category: string) {
    updateCategoryValue(category, preciseAdd)
  }
  function categorySubStep(category: string) {
    updateCategoryValue(category, preciseSubtract)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";

  .radio-group {
    display: flex;
    flex-direction: column;
    width: 40%;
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

  .container {
    flex-direction: column;
  }

  .other-group > * {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    margin: 1.8em 0;
  }

  .title {
    font-size: 14px;
  }

  .download {
    cursor: pointer;
    text-decoration: underline;
    color: #5298ff;
  }

  .bg-main-color {
    background: #6e39cb !important;
    color: white !important;
  }
  .tableWrapper {
    .q-tab--active {
      background: #6e39cb !important;
      color: white !important;
    }
  }

  .b-radius-30 {
    border-radius: 30px;
  }
  ::v-deep(.q-field__control) {
    min-width: 80px;
  }
  .audit-multiple ::v-deep(.q-field__native) input {
    text-align: right;
  }
  ::v-deep(.q-tab__indicator) {
    display: none;
  }

  ::v-deep(.languageTab) {
    justify-content: left !important;
  }
</style>
