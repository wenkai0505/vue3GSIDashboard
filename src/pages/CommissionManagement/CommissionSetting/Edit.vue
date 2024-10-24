<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("edit_form.edit_commission_group") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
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
                  :label="lang.label"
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
          <div class="text-bold row items-baseline q-mb-md q-mt-lg">
            <div class="col-3 col-sm-1">{{ $t("table_header.settle_cycle") }}</div>
            <div class="col-5">
              <q-option-group
                v-model="formData.period_type"
                color="primary"
                :options="settlementCycleList"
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
                <template v-slot:label-2="opt">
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
                </template>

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
            <div class="col-2 q-mr-xl">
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
                      <q-option-group v-model="formData.dispatch_type" color="primary" :options="sendTypeList" inline />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-2">
              <div class="q-pt-sm">
                <div class="col-3 col-sm-1">{{ $t("table_header.wallet_type") }}</div>
                <div class="text-bold row items-baseline q-mb-md">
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
            </div>
          </div>
          <div class="text-bold row items-baseline q-mb-md">
            <div class="col-4">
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
        </q-card-section>
        <q-card-section>
          <MemberLevelTags :parent-value="formData.level_ids" @update:parentValue="handelMemberLevelTags" />
          <BlockTags :parent-value="formData.label_ids" @update:parentValue="handelMergeTags" />
        </q-card-section>

        <q-card-section>
          <!-- 派發门槛（有效投注） -->
          <q-card-section class="q-pb-xs">
            <div class="text-h6 text-bold title">{{ $t("edit_form.distribution_threshold") }}</div>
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
                    <q-btn size="md" square flat @click="categoryCurrency ? (categoryCurrency -= auditMultipleStep) : 0"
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
                      flat
                    >
                      <template v-slot:body="props">
                        <q-tr>
                          <q-td key="provider_name">
                            {{ props.row.product_name }}
                          </q-td>
                          <q-td v-for="(rate, idx) in props.row.currencyRate" :key="idx">
                            <q-input
                              type="number"
                              v-model.number="rate.rate"
                              class="col-6"
                              outlined
                              stack-label
                              input-class="text-right"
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
  import { getCommssionSettingSingleList, updateCommssionSetting } from "@/api/commissionManagement"
  import {
    CURRENCY_TYPE,
    GAME_TYPE,
    LANGUAGE_TYPE,
    SETTLEMENT_CYCLE,
    SEND_TYPE,
    BONUS_WALLET_TYPE
  } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/gameType"
  import BlockTags from "./component/BlockTags.vue"
  import MemberLevelTags from "./component/MemberLevelTags.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSiteStore } from "@/stores/siteStore"
  import { getCurrencyList } from "@/api/common"
  import DateTimePicker from "@/components/query/dateTimePicker.vue"
  import { useQueryStore } from "@/stores/queryStore"

  const queryStore = useQueryStore()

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
  const form = reactive([
    {
      titles: [],
      period_type: 0,
      audit_rate: 0,
      dispatch_type: 0,
      days_of_week: 0,
      distribution_threshold: [],
      dispatch_amount_limit: [],
      level_ids: [],
      label_ids: [],
      rebate_rate_config: [],
      start_at: "",
      end_at: "",
      wallet_type: BONUS_WALLET_TYPE.Enums.GENERALLY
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

  // Watcher to log the selected filteredGameType and formatTableData
  watch(
    () => filteredGameType.current,
    (newVal, oldVal) => {
      console.log(`Selected filteredGameType: ${newVal}`)
      initTable()
      console.log("formatTableData:", formatTableData)
    }
  )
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
  function goBack() {
    router.back()
  }
  const { search, isSuccess, tableData } = useSearch(getCommssionSettingSingleList)
  let productList = ref<string[]>([])
  onMounted(async () => {
    await getCurrency()
    await queryStore.getProductDropdownList()
    productList.value = queryStore.productDropdown.map((product) => product.label)
    console.log(productList.value)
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
          console.log("onMounted", formData.titles)
          formData.period_type = tableData.value.period_type
          formData.dispatch_type = tableData.value.dispatch_type
          formData.audit_rate = Number(tableData.value.audit_rate)
          dateTimeSelector.from = genTimeFormat(tableData.value.start_at as any, "yyyy-MM-dd HH:mm:ss") || ""
          dateTimeSelector.to = genTimeFormat(tableData.value.end_at as any, "yyyy-MM-dd HH:mm:ss") || ""
          formData.level_ids = tableData.value.level_ids.map((e: any) => e)
          formData.label_ids = tableData.value.label_ids.map((e: any) => e)
          // 派發门槛（有效投注）
          formData.distribution_threshold = tableData.value.dispatch_threshold || []
          console.log(formData.distribution_threshold)
          // 單次結算派發上限
          formData.dispatch_amount_limit = tableData.value.dispatch_amount_limit
          console.log("tableData", tableData.value)
          console.log(formData.dispatch_amount_limit)

          // 佣金比例設定
          formData.rebate_rate_config = tableData.value.rebate_rate_config
          initTable()
          // 結算週期
          cycleSettings.week = tableData.value.days_of_week ? tableData.value.days_of_week : dropdownData.weeks[0].value
          cycleSettings.month = dropdownData.months[0].value
          cycleSettings.season = dropdownData.months[0].value
          cycleSettings.halfYear = dropdownData.months[0].value

          formData.wallet_type = tableData.value.wallet_type || BONUS_WALLET_TYPE.Enums.GENERALLY
        }
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  const initTable = () => {
    // 派發门槛（有效投注）
    formatTableData.distributionThresholdList = formatTableColumn.value.map((column) => {
      const currency_id = column.name
      const distributionItem = form[0].distribution_threshold.find((item) => item.currency_id === currency_id)
      const currency_name = column.label
      const threshold = distributionItem ? parseFloat(distributionItem.threshold) : 0
      return {
        currency_id,
        currency_name,
        threshold
      }
    })

    // 沒有資料的話給預設
    if (!form[0].distribution_threshold || form[0].distribution_threshold.length === 0) {
      formatTableData.distributionThresholdList = formatTableColumn.value.map((column) => ({
        currency_id: column.name,
        currency_name: column.label,
        threshold: 0
      }))
    }

    // 單次結算派發上限
    formatTableData.dispatchAmountLimitList = formatTableColumn.value.map((column) => {
      const currency_id = column.name
      const distributionItem = form[0].dispatch_amount_limit.find((item) => item.currency_id === currency_id)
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
      formatTableData.rebateRateConfigList = filteredGameType.list.map((item) => {
        let result = []

        formatGameTableColumn.value.forEach((column) => {
          const currency_id = column.name
          const currency_name = column.label

          Object.values(productList.value).forEach((product, idx) => {
            const rebateRateConfigItem = form[0].rebate_rate_config.find(
              (config) =>
                config.currency_id === currency_id && config.product_id === idx + 1 && config.game_type === item.value
            )

            const game_type = item.value
            const product_id = rebateRateConfigItem ? parseFloat(rebateRateConfigItem.product_id) : idx + 1
            const rate = rebateRateConfigItem ? parseFloat(rebateRateConfigItem.rate) : 0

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
    formData.label_ids = value
  }

  function onCancel() {
    router.push({ name: "CommissionSettingList" })
  }

  const onSubmit = async () => {
    // Ensure distribution_threshold is correctly structured
    formData.distribution_threshold = formatTableData.distributionThresholdList.map((item) => ({
      currency_id: item.currency_id,
      threshold: item.threshold.toFixed(4) // Ensure threshold is formatted as string with 4 decimal places
    }))

    // Ensure dispatch_amount_limit is correctly structured
    formData.dispatch_amount_limit = formatTableData.dispatchAmountLimitList.map((item) => ({
      currency_id: item.currency_id,
      amount: item.amount.toFixed(4) // Ensure amount is formatted as string with 4 decimal places
    }))

    // Set the day of week to match the required format (0 for Sunday, 6 for Saturday)
    formData.days_of_week = cycleSettings.week === 0 ? 6 : cycleSettings.week - 1

    // Get the rebate rate configuration data
    const formatResult = formatTableData.rebateRateConfigList.flatMap((res) =>
      res.result.flatMap((rateItem) =>
        rateItem.currencyRate.map((item) => ({
          game_type: item.game_type,
          product_id: item.product_id,
          currency_id: item.currencyId,
          rate: item.rate.toFixed(2) // Ensure rate is formatted as string with 2 decimal places
        }))
      )
    )

    formData.rebate_rate_config = formatResult

    formData.start_at = genTimeFormat(tableData.value.start_at as any, "yyyy-MM-dd HH:mm:ss") || ""
    formData.end_at = genTimeFormat(tableData.value.end_at as any, "yyyy-MM-dd HH:mm:ss") || ""

    // Keep titles as an array
    formData.titles = formData.titles.map((title) => ({
      label: title.label,
      name: title.name
    }))

    console.log("Request Payload:", formData.titles)

    // Add other required fields
    formData.id = route.params.id as string

    // Log the request payload
    console.log("Request Payload:", formData)

    try {
      const response = await updateCommssionSetting(formData)
      // Log the response
      console.log("Response:", response)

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

      $q.notify({
        type: "negative",
        message: error.msg || t("message.edit_failure"),
        position: "top",
        timeout: 300
      })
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
  .audit-multiple ::v-deep(.q-field__native) input {
    text-align: right;
  }
</style>
