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
                      v-model.trim="language.current"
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
          </div>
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
                <div>
                  <label>{{ $t("common.effective_time") }}</label>
                  <div class="d-flex">
                    <q-input v-model="formData.effect_time" outlined stack-label :label="$t('common.select_date')">
                      <template #prepend>
                        <q-icon name="event" color="main-color" />
                      </template>
                    </q-input>
                  </div>
                </div>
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
        <q-card-section>
          <MemberLevelTags />
          <BlockTags />
        </q-card-section>

        <q-card-section>
          <div>
            <q-card-section class="q-pb-xs">
              <div class="text-h6 text-bold title">{{ $t("edit_form.distribution_threshold") }}</div>
            </q-card-section>
            <q-table
              square
              hide-pagination
              :rows-per-page-options="[0]"
              :columns="tableColumn"
              :rows="tableData"
              row-key="id"
              table-header-class="bg-success"
            >
              <template v-slot:body="props">
                <q-tr :key="props.row.id">
                  <q-td v-for="col in tableColumn" :key="col.name">
                    <q-input
                      type="number"
                      v-model.number="props.row[col.field as any]"
                      class="col-6"
                      outlined
                      stack-label
                    />
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </div>

          <div>
            <q-card-section class="q-pb-xs">
              <div class="text-h6 text-bold title">{{ $t("edit_form.single_settlement_distribution_limit") }}</div>
            </q-card-section>
            <q-table
              square
              hide-pagination
              :rows-per-page-options="[0]"
              :columns="tableColumn"
              :rows="tableData"
              row-key="id"
              table-header-class="bg-success"
            >
              <template v-slot:body="props">
                <q-tr :key="props.row.id">
                  <q-td v-for="col in tableColumn" :key="col.name">
                    <!-- Use 'type="number"' to ensure only numeric input -->
                    <!-- Use '.number' modifier on v-model to ensure the value is always a number -->
                    <q-input
                      type="number"
                      v-model.number="props.row[col.field as any]"
                      class="col-6"
                      outlined
                      stack-label
                    />
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </div>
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
                <q-input
                  v-model="categoryPercent"
                  type="number"
                  outlined
                  stack-label
                  @update:model-value="updateRatesByGameType"
                />
                <q-btn color="main-color" class="q-mr-md">
                  {{ $t("btn.settings") }}
                </q-btn>
              </div>

              <div class="row items-center d-flex direction">
                <span>{{ $t("edit_form.set_by_currency") }}</span>

                <q-btn
                  outline
                  color="main-color"
                  class="b-radius-30 q-mr-md"
                  :class="{ 'bg-main-color': item.label === selectedSetCurrency }"
                  v-for="item in currencyDropdownList"
                  :key="item.value"
                  @click="setCurrency(item.label)"
                >
                  {{ item.label }}
                </q-btn>
                <q-input
                  v-model="categoryCurrency"
                  type="number"
                  outlined
                  stack-label
                  @update:model-value="updateRatesByCurrency"
                />
                <q-btn color="main-color" class="q-mr-md">
                  {{ $t("btn.settings") }}
                </q-btn>
              </div>
            </div>

            <!-- <div>
              <q-card-section>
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
              </q-card-section>
              <q-card-section>
                <q-table :rows="displayedData" :columns="columns" row-key="providerName" flat />
              </q-card-section>
            </div> -->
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
                    :label="item.value"
                    class="q-px-none"
                  >
                    <q-table :rows="displayedData" :columns="columns" row-key="providerName" flat>
                      <template v-slot:body="props">
                        <q-tr :key="props.row.provider">
                          <q-td v-if="props.row.provider">
                            {{ props.row.provider }}
                          </q-td>
                          <q-td v-if="props.row.providerName" v-for="col in columns.length - 1" :key="col.name">
                            <q-input
                              type="number"
                              v-model.number="props.row[col.field as any]"
                              class="col-6"
                              outlined
                              stack-label
                            />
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
          <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { CustomQTableProps } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { getCommssionDetailList } from "@/api/commissionManagement"
  import { CURRENCY_TYPE, MEMBER_LEVEL, GAME_TYPE, LANGUAGE_TYPE } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/gameType"
  import { GameProviderRates, GameProvider, GameTypeSheet, Products, SETTLEMENT_CYCLE } from "@/utils/excel/excelFormat"
  import BlockTags from "./component/BlockTags.vue"
  import MemberLevelTags from "./component/MemberLevelTags.vue"
  const categoryPercent = ref(0)
  const categoryCurrency = ref(0)
  const selectedGameType = ref(1)
  const selectedSetCurrency = ref("")
  const allGameTypeSheets = reactive<GameTypeSheet[]>([])
  const allData = ref<GameTypeSheet[]>([])
  const serviceTime = ref("allday")
  const selectedTimeSlot = ref(null)
  const selectedMonth = ref(null)
  const selectedSeason = ref(null)
  const selectedHalfYear = ref(null)
  const timeSlots = ref([
    // Define your time slots here
  ])
  const months = ref([
    // Define your months here
  ])
  const seasons = ref([
    // Define your seasons here
  ])
  const halfYears = ref([
    // Define your half-year options here
  ])
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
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
  const gameTypeDropdownList = genEnumToDropdown(Enums, GAME_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const filteredGameTypeDropdownList = computed(() => {
    return gameTypeDropdownList.filter((item) => item.value !== 0)
  })
  const createDefaultRates = (): GameProviderRates => ({
    PHP: 0.0,
    KVND: 0.0,
    SGD: 0.0,
    MYR: 0.0,
    CNY: 0.0,
    THB: 0.0,
    USD: 0.0,
    IDR: 0.0
  })

  const generateGameProviders = (): GameProvider[] => {
    return Object.values(Products).map((provider) => ({
      provider,
      providerName: provider,
      rates: createDefaultRates()
    }))
  }
  const displayedData = computed(() => {
    // This will now react to changes in `selectedGameType` as well as any mutations to `allData`.
    return allData.value.find((sheet) => sheet.gameType === selectedGameType.value)?.providers || []
  })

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
  const filteredGameType = reactive({
    list: filteredGameTypeDropdownList,
    current: filteredGameTypeDropdownList.value[0].value
  })
  // // Set up your table columns
  const columns = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "providerName",
      required: true,
      label: "Provider",
      align: "left",
      field: (row) => row.providerName,
      sortable: true
    },
    {
      name: "PHP",
      align: "right",
      label: "PHP",
      field: (row) => row.rates.PHP,
      sortable: true,
      format: (val) => `${val}%`
    },
    {
      name: "KVND",
      align: "right",
      label: "KVND",
      field: (row) => row.rates.KVND,
      sortable: true,
      format: (val) => `${val}%`
    },
    {
      name: "SGD",
      align: "right",
      label: "SGD",
      field: (row) => row.rates.SGD,
      sortable: true,
      format: (val) => `${val}%`
    },
    {
      name: "MYR",
      align: "right",
      label: "MYR",
      field: (row) => row.rates.MYR,
      sortable: true,
      format: (val) => `${val}%`
    },
    {
      name: "CNY",
      align: "right",
      label: "CNY",
      field: (row) => row.rates.CNY,
      sortable: true,
      format: (val) => `${val}%`
    },
    {
      name: "THB",
      align: "right",
      label: "THB",
      field: (row) => row.rates.THB,
      sortable: true,
      format: (val) => `${val}%`
    },
    {
      name: "USD",
      align: "right",
      label: "USD",
      field: (row) => row.rates.USD,
      sortable: true,
      format: (val) => `${val}%`
    },
    {
      name: "IDR",
      align: "right",
      label: "IDR",
      field: (row) => row.rates.IDR,
      sortable: true,
      format: (val) => `${val}%`
    }
    // Add more currencies as needed...
  ])

  const currencyDropdownList = genEnumToDropdown(CURRENCY_TYPE.Enums, CURRENCY_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "PHP",
      label: "PHP",
      field: "PHP",
      sortable: false,
      align: "center"
    },
    {
      name: "KVND",
      label: "KVND",
      field: "KVND",
      sortable: false,
      align: "center"
    },
    {
      name: "SGD",
      label: "SGD",
      field: "SGD",
      sortable: false,
      align: "center"
    },
    {
      name: "MYR",
      label: "MYR",
      field: "MYR",
      sortable: false,
      align: "center"
    },
    {
      name: "CNY",
      label: "CNY",
      field: "CNY",
      sortable: false,
      align: "center"
    },
    {
      name: "THB",
      label: "THB",
      field: "THB",
      sortable: false,
      align: "center"
    },
    {
      name: "USD",
      label: "USD",
      field: "USD",
      sortable: false,
      align: "center"
    },
    {
      name: "IDR",
      label: "IDR",
      field: "IDR",
      sortable: false,
      align: "center"
    }
  ])
  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getCommssionDetailList)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.event_name = tableData.value.event_name
        form.event_type = tableData.value.event_type
        form.distribution_type = tableData.value.distribution_type
        form.event_start = tableData.value.event_start
        form.event_end = tableData.value.event_end
        form.currency = tableData.value.currency
        form.active = tableData.value.active
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })
  const generateGameTypeSheets = (): GameTypeSheet[] => {
    return Object.values(Enums)
      .filter((value): value is Enums => typeof value === "number" && value > 0)
      .map((gameType) => ({
        gameType,
        providers: generateGameProviders()
      }))
  }

  allGameTypeSheets.push(...generateGameTypeSheets())

  const generateDefaultAllData = () => {
    const defaultAllData = generateGameTypeSheets()
    return defaultAllData
  }

  allData.value = generateDefaultAllData()

  const updateRatesByGameType = () => {
    const gameTypeSheet = allData.value.find((sheet) => sheet.gameType === selectedGameType.value)
    if (gameTypeSheet) {
      gameTypeSheet.providers.forEach((provider) => {
        // This assumes you want to set the same rate for all currencies for the selected game type
        Object.keys(provider.rates).forEach((currency) => {
          provider.rates[currency] = categoryPercent.value
        })
      })
    }
  }
  const setCurrency = (value: any) => {
    categoryPercent.value = 0
    categoryPercent.value = 0
    selectedSetCurrency.value = value
  }

  const setGameType = (value: any) => {
    categoryPercent.value = 0
    categoryPercent.value = 0
    selectedGameType.value = value
  }
  const updateRatesByCurrency = () => {
    allData.value.forEach((sheet) => {
      sheet.providers.forEach((provider) => {
        if (provider.rates.hasOwnProperty(selectedSetCurrency.value)) {
          provider.rates[selectedSetCurrency.value] = categoryCurrency.value
        }
      })
    })
  }
  // const levelDropdownList = genEnumToDropdown(MEMBER_LEVEL.Enums, MEMBER_LEVEL.I18nKeys).map((e) => {
  //   e.label = t(e.label)
  //   return e
  // })

  // const memberBlockTag = reactive([
  //   {
  //     title: "Deposit",
  //     check: false,
  //     children: [
  //       { name: "deposit", check: false },
  //       { name: "xxxpay", check: false },
  //       { name: "tag_a", check: false },
  //       { name: "tag_b", check: false },
  //       { name: "tag_c", check: false }
  //     ]
  //   },
  //   {
  //     title: "Withdrawal",
  //     check: false,
  //     children: [
  //       { name: "deposit", check: false },
  //       { name: "xxxpay", check: false },
  //       { name: "tag_a", check: false },
  //       { name: "tag_b", check: false },
  //       { name: "tag_c", check: false }
  //     ]
  //   },
  //   {
  //     title: "Promotion",
  //     check: false,
  //     children: [
  //       { name: "deposit", check: false },
  //       { name: "xxxpay", check: false },
  //       { name: "tag_a", check: false },
  //       { name: "tag_b", check: false },
  //       { name: "tag_c", check: false }
  //     ]
  //   }
  // ])

  // const memberLevelTag = reactive([
  //   {
  //     title: "Member level",
  //     check: false,
  //     children: levelDropdownList.map((item) => ({
  //       name: item.label,
  //       check: false
  //     }))
  //   }
  // ])

  // const currencyTag = reactive([
  //   {
  //     title: "Currency",
  //     check: false,
  //     children: currencyDropdownList.map((currency) => ({
  //       name: currency.label,
  //       check: false
  //     }))
  //   }
  // ])

  // // function isAllChecked(index: number) {
  // //   return memberBlockTag[index].children.every((child) => child.check)
  // // }

  // // function setAllChecks(checked: boolean, index: number) {
  // //   memberBlockTag[index].children.forEach((child) => {
  // //     child.check = checked
  // //   })
  // // }

  // // function isAllLevelChecked(index: number) {
  // //   return memberLevelTag[index].children.every((child) => child.check)
  // // }

  // function setAllLevelChecks(checked: boolean, index: number) {
  //   memberLevelTag[index].children.forEach((child) => {
  //     child.check = checked
  //   })
  // }

  // function isAllCurrencyChecked(index: number) {
  //   return currencyTag[index].children.every((child) => child.check)
  // }

  // function setAllCurrencyChecks(checked: boolean, index: number) {
  //   currencyTag[index].children.forEach((child) => {
  //     child.check = checked
  //   })
  // }

  // const dateTimeSelector = reactive<{ from?: string; to?: string }>({
  //   from: undefined,
  //   to: undefined
  // })
  // function onCancel() {
  //   router.push({ name: "CommissionSettingList" })
  // }

  // const $q = useQuasar()
  // const isLoading = ref(false)
  // function onSubmit() {
  //   isLoading.value = true
  //   $q.notify({
  //     type: "positive",
  //     message: t("message.edit_success"),
  //     position: "top",
  //     timeout: 300
  //   })

  //   setTimeout(() => {
  //     router.push({ name: "CommissionSettingList" })
  //     isLoading.value = false
  //   }, 500)
  // }
  // const onUpdateDateTime = (newValue: { from: string; to: string }) => {
  //   if (!newValue) {
  //     dateTimeSelector.from = undefined
  //     dateTimeSelector.to = undefined
  //     return
  //   }
  //   dateTimeSelector.from = newValue.from
  //   dateTimeSelector.to = newValue.to
  // }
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
</style>
