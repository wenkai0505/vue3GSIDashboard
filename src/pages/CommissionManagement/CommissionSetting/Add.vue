<template>
  <div class="q-pa-md">
    <div class="q-pl-md q-pt-md q-pr-md">
      <SubPage action-label-i18n-key="btn.add" />
    </div>
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("edit_form.add_commission_group") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>

        <q-card-section>
          <StepperComp :step-labels-i18n-key="stepLabelsI18nKey" :step-tips-i18n-key="stepTipsI18nKey">
            <template #step1>
              <q-card-section>
                <div class="row col-12 col-sm languageTabsWrapper">
                  <div class="col-6">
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
                        :label="lang.value"
                        class="q-px-none"
                      >
                        <div class="text-h6">
                          <q-input
                            v-if="formData && formData.titles && formData.titles[key]"
                            v-model.trim="formData.titles[key].name"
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
                <!-- 結算週期 -->
                <div class="text-bold row items-baseline q-mb-md">
                  <div class="col-3 col-sm-1">{{ $t("table_header.settle_cycle") }}</div>
                  <div class="col">
                    <q-option-group
                      v-model="formData.period_type"
                      color="primary"
                      :options="settlementCycleList"
                      :inline="$q.platform.is.mobile"
                    >
                      <!-- 日結算 -->
                      <template v-slot:label-0="opt">
                        <div class="row items-center" style="min-width: 15rem">
                          <div class="text-weight-bold" style="width: 10em">{{ opt.label }}</div>
                          <div class="col q-ml-xl">00:00 - 23:59</div>
                        </div>
                      </template>

                      <!-- 週結算 -->
                      <template v-slot:label-1="opt">
                        <div class="row items-center text-left" style="min-width: 15rem">
                          <div class="text-weight-bold" style="width: 10em">{{ opt.label }}</div>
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
                                    ? $t(
                                        dropdownData.weeks.filter((item) => item.value === cycleSettings.week)[0].label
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

                      <!-- 月結算 -->
                      <template v-slot:label-2="opt">
                        <div class="row items-center text-left" style="min-width: 15rem">
                          <div class="text-weight-bold" style="width: 10em">{{ opt.label }}</div>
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
                      </template>

                      <!-- 季結算 -->
                      <template v-slot:label-3="opt">
                        <div class="row items-center text-left" style="min-width: 15rem">
                          <div class="text-weight-bold" style="width: 10em">{{ opt.label }}</div>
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
                          <div class="text-weight-bold" style="width: 10em">{{ opt.label }}</div>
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
                  <div class="col-4">
                    <div class="q-pt-sm">
                      <!-- 有效时间 -->
                      <label>{{ $t("common.effective_time") }}</label>
                      <div class="d-flex">
                        <DateTimePicker :date-time-model="dateTimeSelector" :on-update-date-time="onUpdateDateTime" />
                      </div>
                      <!-- 派發方式 -->
                      <div class="q-pt-md">
                        <div class="col-3 col-sm-1">{{ $t("table_header.reward_type") }}</div>
                        <div class="text-bold row items-baseline q-mb-md">
                          <div class="col">
                            <q-option-group
                              v-model="formData.dispatch_type"
                              color="primary"
                              :options="sendTypeList"
                              inline
                            />
                          </div>
                        </div>
                      </div>
                      <!-- 稽核倍數 -->
                      <div class="q-pt-md">
                        <label>{{ $t("edit_form.audit_multiple") }}</label>

                        <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
                          <q-btn
                            size="md"
                            square
                            flat
                            @click="formData.audit_rate ? (formData.audit_rate -= auditMultipleStep) : 0"
                            >-</q-btn
                          >
                          <q-number
                            v-model="formData.audit_rate"
                            :options="generalOptions"
                            dense
                            borderless
                            square
                            class="audit-multiple"
                          />
                          <q-btn size="md" square flat @click="formData.audit_rate += auditMultipleStep">+</q-btn>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </q-card-section>

              <q-card-section align="center">
                <q-btn outline color="main-color" class="q-mr-md" @click="onCancel">
                  {{ $t("btn.cancel") }}
                </q-btn>
                <q-btn color="main-color" @click="stepOne">{{ $t("btn.next_step") }}</q-btn>
              </q-card-section>
            </template>

            <template #step2>
              <q-card-section>
                <MemberLevelTags :parent-value="formData.level_ids" @update:parentValue="handelMemberLevelTags" />
                <BlockTags :parent-value="formData.label_ids" @update:parentValue="handelMergeTags" />
              </q-card-section>

              <q-card-section align="center">
                <q-btn color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
                <q-btn class="q-ml-md" color="main-color" @click="nextPrevStep(true)">{{ $t("btn.next_step") }}</q-btn>
              </q-card-section>
            </template>

            <template #step3>
              <q-card-section>
                <!-- 派發门槛（有效投注） -->
                <q-card-section class="q-pb-xs">
                  <div class="text-h6 text-bold title">{{ $t("edit_form.distribution_threshold") }}</div>
                </q-card-section>
                <q-table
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
                          <!-- <template v-slot:append> % </template> -->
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
                          <!-- <template v-slot:append> % </template> -->
                        </q-input>
                      </q-td>
                    </q-tr>
                  </template>
                </q-table>
              </q-card-section>

              <q-card-section align="center">
                <q-btn color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
                <q-btn class="q-ml-md" color="main-color" @click="nextPrevStep(true)">{{ $t("btn.next_step") }}</q-btn>
              </q-card-section>
            </template>

            <template #step4>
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
                      <q-btn size="md" square flat @click="categoryPercent ? (categoryPercent -= auditMultipleStep) : 0"
                        >-</q-btn
                      >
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
                      <q-btn size="md" square flat @click="categoryPercent += auditMultipleStep">+</q-btn>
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
                          <q-btn
                            size="md"
                            square
                            flat
                            @click="categoryCurrency ? (categoryCurrency -= auditMultipleStep) : 0"
                            >-</q-btn
                          >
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
                          <q-btn size="md" square flat @click="categoryCurrency += auditMultipleStep">+</q-btn>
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
                                  >
                                    <template v-slot:append> % </template>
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
                <q-btn color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
                <q-btn color="main-color" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
              </q-card-actions>
            </template>
          </StepperComp>
        </q-card-section>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { postCommssionSetting } from "@/api/commissionManagement"
  import { CURRENCY_TYPE, GAME_TYPE, LANGUAGE_TYPE, SETTLEMENT_CYCLE, SEND_TYPE } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/gameType"
  import BlockTags from "./component/BlockTags.vue"
  import MemberLevelTags from "./component/MemberLevelTags.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSiteStore } from "@/stores/siteStore"
  import { getCurrencyList } from "@/api/common"
  import StepperComp from "@/components/stepper/Index.vue"
  import { useStepper } from "@/hook/useStepper"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useCommissionStore } from "@/stores/commissionStore"
  import { storeToRefs } from "pinia"
  import { useQueryStore } from "@/stores/queryStore"
  import type { GetCommissionSettingList } from "@/api/request.type"
  const queryStore = useQueryStore()
  const commissionStore = useCommissionStore()
  commissionStore.initCommissionItem()
  const { commissionItem: formData } = storeToRefs(commissionStore)

  // 步驟標頭
  const stepLabelsI18nKey = [
    "step_label.add_commission_group",
    "step_label.distribution_blocking_membership",
    "step_label.commission_distribution_setting",
    "step_label.commission_ratio_setting"
  ]

  // 步驟概述
  const stepTipsI18nKey = [
    "step_tip.commission_distribution_rules_setting",
    "step_tip.commission_distribution_rules_setting_1",
    "step_tip.commission_distribution_rules_setting_2",
    "step_tip.product_commission_ratio_setting"
  ]

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const siteStore = useSiteStore()
  const { nextPrevStep } = useStepper()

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
  const { genWeeks, genMonths, genTimeFormat } = useCommon()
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
    return gameTypeDropdownList.filter((item) => item.value !== 0)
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
  // Set up init table columns
  type CurrencyRate = {
    rate: number
    currencyId: number
  }
  type ResultItem = {
    currencyRate: CurrencyRate[]
  }
  type RebateRateConfig = {
    value: number
    result: ResultItem[]
  }
  type DistributionThreshold = {
    thresholdValue: number
  }
  type DispatchAmountLimit = {
    limitValue: number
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
      label: providerName,
      field: providerName,
      sortable: false,
      align: "center"
    } as CustomColumn)

    return gameColumns.sort((a, b) => Number(a.name) - Number(b.name))
  })
  let productList = ref<string[]>([])
  onMounted(async () => {
    await getCurrency()
    await queryStore.getProductDropdownList()
    productList.value = queryStore.productDropdown.map((product) => product.label)
    initTable()
  })
  const initTable = () => {
    isLoading.value = true
    // 派發门槛（有效投注）
    formatTableData.distributionThresholdList = formatTableColumn.value.map((column) => {
      const currency_id = column.name
      const currency_name = column.label
      const threshold = 0
      return {
        currency_id,
        currency_name: currency_name,
        threshold: threshold
      }
    })
    // 單次結算派發上限
    formatTableData.dispatchAmountLimitList = formatTableColumn.value.map((column) => {
      const currency_id = column.name
      const currency_name = column.label
      const amount = "0"
      return {
        currency_id,
        currency_name: currency_name,
        amount: amount
      }
    })
    // 佣金比例設定
    if (formatGameTableColumn.value.length !== 0) {
      formatTableData.rebateRateConfigList = filteredGameType.list.map((item) => {
        let result = []

        formatGameTableColumn.value.forEach((column) => {
          const currency_id = column.name
          const currency_name = column.label

          Object.values(productList.value).forEach((product, idx) => {
            const game_type = item.value
            const product_id = idx + 1
            const rate = 0

            const index = result.findIndex((res) => res.product_name === product)

            if (index !== -1) {
              result[index].currencyRate.push({
                currencyId: currency_id,
                currency_name,
                rate,
                game_type,
                product_id,
                product_name: product
              })
            } else {
              result.push({
                game_type: game_type || 0,
                product_name: product,
                product_id: product_id || idx + 1,
                currencyRate: [
                  {
                    currencyId: currency_id,
                    currency_name,
                    rate,
                    game_type,
                    product_id,
                    product_name: product
                  }
                ]
              })
            }
          })
        })

        const formatDeepResult = JSON.parse(JSON.stringify(result))
        const formatResult = formatDeepResult.map((res) => {
          const clonedResult = { ...res }
          if (clonedResult.currencyRate.length > 0) {
            clonedResult.currencyRate = clonedResult.currencyRate.slice(1)
          }
          return clonedResult
        })

        return {
          ...item,
          result: formatResult
        }
      })
    }
    // 語系設定
    const result = siteStore.langList
    formData.value.titles = result
    cycleSettings.week = dropdownData.weeks[0].value
    cycleSettings.month = dropdownData.months[0].value
    cycleSettings.season = dropdownData.months[0].value
    cycleSettings.halfYear = dropdownData.months[0].value
  }
  const setCurrency = (value: any) => {
    categoryPercent.value = 0
    selectedSetCurrency.value = value
  }

  const setGameType = (value: any) => {
    categoryPercent.value = 0
    selectedGameType.value = value
  }
  const handelMemberLevelTags = (value: never[]) => {
    formData.value.level_ids = value
  }
  const handelMergeTags = (value: never[]) => {
    formData.value.label_ids = value
  }

  function onCancel() {
    router.push({ name: "CommissionSettingList" })
  }

  const onSubmit = async () => {
    formData.value.distribution_threshold = formatTableData.distributionThresholdList.map((item) => {
      return {
        currency_id: item.currency_id,
        threshold: item.threshold
      }
    })
    formData.value.dispatch_amount_limit = formatTableData.dispatchAmountLimitList.map((item) => {
      return {
        currency_id: item.currency_id,
        amount: item.amount.toString()
      }
    })
    const result = formData.value.titles.reduce((acc, current) => {
      acc[current.label] = current.name
      return acc
    }, {})
    formData.value.titles = result
    // 0~6, 0表示星期日
    formData.value.days_of_week = cycleSettings.week - 1
    formData.value.id = route.params.id as string

    const formatResult = formatTableData.rebateRateConfigList.map((res) => {
      return res.result.flatMap((rateItem) => {
        return rateItem.currencyRate.map((item) => {
          const { game_type, product_id, currencyId, rate } = item
          return { game_type, product_id, currencyId, rate: rate.toString() }
        })
      })
    })
    formData.value.rebate_rate_config = formatResult.flat()
    if (dateTimeSelector.from !== undefined && dateTimeSelector.to !== undefined) {
      formData.value.start_at = genTimeFormat(dateTimeSelector.from as any, "yyyy-MM-dd HH:mm:ss") || ""
      formData.value.end_at = genTimeFormat(dateTimeSelector.to as any, "yyyy-MM-dd HH:mm:ss") || ""
    }
    await post(formData.value)
  }
  function errorMsg(msg: string) {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 1000
    })
  }

  const stepOne = () => {
    if (dateTimeSelector.from === undefined || dateTimeSelector.to === undefined) {
      errorMsg("error_msg.please_enter_date")
      return
    } else {
      nextPrevStep(true)
    }
  }
  const post = async (formData: GetCommissionSettingList) => {
    const { code, msg } = await postCommssionSetting(formData)
    if (code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 1000
      })
    } else {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
    }

    setTimeout(() => {
      router.push({ name: "CommissionSettingList" })
      isLoading.value = false
    }, 500)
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
  const dateTimeSelector = reactive<{ from?: string; to?: string }>({
    from: undefined,
    to: undefined
  })
  const onUpdateDateTime = (newValue: { from: string; to: string }) => {
    if (!newValue) {
      dateTimeSelector.from = undefined
      dateTimeSelector.to = undefined
      return
    }
    dateTimeSelector.from = newValue.from
    dateTimeSelector.to = newValue.to
  }
</script>

<style scoped>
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
  ::v-deep(.languageTab) {
    justify-content: left !important;
  }
  .audit-multiple ::v-deep(.q-field__native) input {
    text-align: right;
  }
</style>
