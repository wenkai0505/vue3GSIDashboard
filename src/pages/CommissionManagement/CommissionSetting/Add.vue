<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("edit_form.add_commission_group") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section>
          <div class="row justify-between q-pb-xs q-col-gutter-md">
            <q-tabs v-model="form.tab">
              <q-tab
                v-for="item in currencyDropdownList"
                :key="item.value"
                :name="item.value"
                :label="item.label"
              ></q-tab>
            </q-tabs>
          </div>

          <div class="row q-pb-xs q-col-gutter-md">
            <q-input
              v-model="form.commission_group_name"
              outlined
              stack-label
              :label="$t('common.please_enter_content')"
              style="width: 100%"
            />
          </div>
          <div class="d-center" style="margin-top: 1.2em">
            <div class="radio-group">
              <div>
                <q-radio v-model="serviceTime" val="allday" :label="$t('settlement_cycle.daily')" style="width: 50%" />
                <div class="d-flex">
                  <label>00:00 - 23:59</label>
                </div>
              </div>
              <div>
                <q-radio
                  v-model="serviceTime"
                  val="timeslot"
                  :label="$t('settlement_cycle.weekly')"
                  style="width: 50%"
                />
                <div class="d-flex">
                  <label>{{ $t("common.every_week") }}</label>
                  <q-select v-model="selectedTimeSlot" :options="timeSlots" dense outlined />
                </div>
              </div>

              <div>
                <q-radio
                  v-model="serviceTime"
                  val="specificdate"
                  :label="$t('settlement_cycle.monthly')"
                  style="width: 50%"
                />
                <div class="d-flex">
                  <label>{{ $t("common.every_month") }}</label>
                  <q-select v-model="selectedMonth" :options="months" dense outlined />
                  <label>{{ $t("common.day") }}</label>
                </div>
              </div>
              <div>
                <q-radio
                  v-model="serviceTime"
                  val="datedtime"
                  :label="$t('settlement_cycle.sessionly')"
                  style="width: 50%"
                />
                <div class="d-flex">
                  <label>{{ $t("common.every_season_tip") }}</label>
                  <q-select v-model="selectedSeason" :options="seasons" dense outlined />
                  <label>{{ $t("common.day") }}</label>
                </div>
              </div>
              <div>
                <q-radio
                  v-model="serviceTime"
                  val="irregular"
                  :label="$t('settlement_cycle.half_year')"
                  style="width: 50%"
                />
                <div class="d-flex">
                  <label>{{ $t("common.every_half_tip") }}</label>
                  <q-select v-model="selectedHalfYear" :options="halfYears" dense outlined />
                  <label>{{ $t("common.day") }}</label>
                </div>
              </div>
            </div>
            <div class="other-group">
              <div>
                <label>{{ $t("common.effective_time") }}</label>
                <div class="d-flex">
                  <q-input v-model="form.date" outlined stack-label :label="$t('common.select_date')">
                    <template v-slot:prepend>
                      <q-icon name="event" color="main-color" />
                    </template>
                  </q-input>
                </div>
              </div>
              <div>
                <label>{{ $t("query_params.distribution_type") }}</label>
                <div class="d-flex">
                  <q-radio v-model="form.method" val="auto" :label="$t('reward_type.auto')" style="width: 50%" />
                  <q-radio v-model="form.method" val="manual" :label="$t('reward_type.manual')" style="width: 50%" />
                </div>
              </div>
              <div>
                <label>{{ $t("edit_form.audit_multiple") }}</label>
                <div class="row q-col-gutter-md items-center">
                  <!-- TODO: 封裝numeric input -->
                  <q-input v-model="form.audit_multiple" type="number" class="col-6" outlined stack-label />
                  <span>{{ $t("edit_form.multiple") }}</span>
                </div>
              </div>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="d-center container">
            <div>
              <q-card-section class="q-pb-xs">
                <div class="text-h6 text-bold title">{{ $t("common.distribute_membership_levels") }}</div>
              </q-card-section>
              <q-card-section class="q-pt-xs">
                <div class="row q-col-gutter-md" v-for="(item, index) in memberLevelTag" :key="index">
                  <q-checkbox
                    :model-value="isAllLevelChecked(index)"
                    @update:model-value="setAllLevelChecks($event, index)"
                    :label="'All'"
                    color="main-color"
                  />
                  <div class="col-12 q-pt-xs q-pb-xs d-flex">
                    <div v-for="(children, menuIndex) in item.children" :key="menuIndex" class="q-mr-lg">
                      <q-checkbox v-model="children.check" :label="children.name.toString()" color="main-color" />
                    </div>
                  </div>
                </div>
              </q-card-section>
            </div>
            <div>
              <q-card-section class="q-pb-xs">
                <div class="text-h6 text-bold title">{{ $t("edit_form.block_dispatch_tag_title") }}</div>
              </q-card-section>
              <q-card-section class="q-pt-xs">
                <div class="row q-col-gutter-md" v-for="(item, index) in memberBlockTag" :key="index">
                  <q-checkbox
                    :model-value="isAllChecked(index)"
                    @update:model-value="setAllChecks($event, index)"
                    :label="item.title"
                    color="main-color"
                  />
                  <div class="col-12 q-pt-xs q-pb-xs d-flex">
                    <div v-for="(children, menuIndex) in item.children" :key="menuIndex" class="q-mr-lg">
                      <q-checkbox
                        v-model="children.check"
                        :label="$t(`block_tag.${children.name}`)"
                        color="main-color"
                      />
                    </div>
                  </div>
                </div>
              </q-card-section>
            </div>
            <div>
              <q-card-section class="q-pb-xs">
                <div class="text-h6 text-bold title">{{ $t("common.available_currencies") }}</div>
              </q-card-section>
              <q-card-section class="q-pt-xs">
                <div class="row q-col-gutter-md" v-for="(item, index) in currencyTag" :key="index">
                  <q-checkbox
                    :model-value="isAllCurrencyChecked(index)"
                    @update:model-value="setAllCurrencyChecks($event, index)"
                    :label="'All'"
                    color="main-color"
                  />
                  <div class="col-12 q-pt-xs q-pb-xs d-flex">
                    <div v-for="(children, menuIndex) in item.children" :key="menuIndex" class="q-mr-lg">
                      <q-checkbox v-model="children.check" :label="children.name.toString()" color="main-color" />
                    </div>
                  </div>
                </div>
              </q-card-section>
            </div>
          </div>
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
                <!-- TODO: 封裝numeric input -->
                <span>{{ $t("edit_form.import_settings") }}</span>
                <q-input v-model="excelFile" readonly type="text" class="col-6" outlined stack-label />
                <q-btn outline color="main-color" @click="uploadExcel">
                  {{ $t("edit_form.import") }}
                  <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
                </q-btn>
                <a class="download" @click="exportToExcel">{{ $t("edit_form.download_sample_file") }}</a>
              </div>

              <div class="row items-center d-flex direction">
                <!-- TODO: 封裝numeric input -->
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
              </div>

              <div class="row items-center d-flex direction">
                <!-- TODO: 封裝numeric input -->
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
              </div>
            </div>

            <div>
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
  import { useQuasar, QTableProps } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { getCommssionDetailList } from "@/api/commissionManagement"
  import { CURRENCY_TYPE, MEMBER_LEVEL, GAME_TYPE } from "@/utils/constants"
  import { genEnumToDropdown } from "@/stores/queryStore"
  import { Enums } from "@/utils/constants/gameType"
  import { GameProviderRates, GameProvider, GameTypeSheet, Products } from "@/utils/excel/excelFormat"
  import * as XLSX from "xlsx"

  const excelFile = ref("")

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

  const generateGameTypeSheets = (): GameTypeSheet[] => {
    return Object.values(Enums)
      .filter((value): value is Enums => typeof value === "number" && value > 0)
      .map((gameType) => ({
        gameType,
        providers: generateGameProviders()
      }))
  }

  const exportToExcel = () => {
    const workbook = XLSX.utils.book_new()
    const gameTypeSheets = generateGameTypeSheets()
    gameTypeSheets.forEach((sheet) => {
      const worksheetData = sheet.providers.map((provider) => ({
        "Provider Name": provider.providerName,
        ...provider.rates
      }))
      const worksheet = XLSX.utils.json_to_sheet(worksheetData)
      XLSX.utils.book_append_sheet(workbook, worksheet, Enums[sheet.gameType])
    })
    XLSX.writeFile(workbook, "Sample.xlsx")
  }

  allGameTypeSheets.push(...generateGameTypeSheets())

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

  const gameTypeDropdownList = genEnumToDropdown(Enums, GAME_TYPE.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const filteredGameTypeDropdownList = computed(() => {
    return gameTypeDropdownList.filter((item) => item.value !== 0)
  })

  const generateDefaultAllData = () => {
    const defaultAllData = generateGameTypeSheets()
    return defaultAllData
  }

  allData.value = generateDefaultAllData()

  const displayedData = computed(() => {
    // This will now react to changes in `selectedGameType` as well as any mutations to `allData`.
    return allData.value.find((sheet) => sheet.gameType === selectedGameType.value)?.providers || []
  })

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

  const updateRatesByCurrency = () => {
    allData.value.forEach((sheet) => {
      sheet.providers.forEach((provider) => {
        if (provider.rates.hasOwnProperty(selectedSetCurrency.value)) {
          provider.rates[selectedSetCurrency.value] = categoryCurrency.value
        }
      })
    })
  }

  // Set up your table columns
  const columns = computed<QTableProps["columns"]>(() => [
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

  const levelDropdownList = genEnumToDropdown(MEMBER_LEVEL.Enums, MEMBER_LEVEL.I18nKeys).map((e) => {
    e.label = t(e.label)
    return e
  })

  const memberBlockTag = reactive([
    {
      title: "Deposit",
      check: false,
      children: [
        { name: "deposit", check: false },
        { name: "xxxpay", check: false },
        { name: "tag_a", check: false },
        { name: "tag_b", check: false },
        { name: "tag_c", check: false }
      ]
    },
    {
      title: "Withdrawal",
      check: false,
      children: [
        { name: "deposit", check: false },
        { name: "xxxpay", check: false },
        { name: "tag_a", check: false },
        { name: "tag_b", check: false },
        { name: "tag_c", check: false }
      ]
    },
    {
      title: "Promotion",
      check: false,
      children: [
        { name: "deposit", check: false },
        { name: "xxxpay", check: false },
        { name: "tag_a", check: false },
        { name: "tag_b", check: false },
        { name: "tag_c", check: false }
      ]
    }
  ])

  const memberLevelTag = reactive([
    {
      title: "Member level",
      check: false,
      children: levelDropdownList.map((item) => ({
        name: item.label,
        check: false
      }))
    }
  ])

  const currencyTag = reactive([
    {
      title: "Currency",
      check: false,
      children: currencyDropdownList.map((currency) => ({
        name: currency.label,
        check: false
      }))
    }
  ])

  function isAllChecked(index: number) {
    return memberBlockTag[index].children.every((child) => child.check)
  }

  function setAllChecks(checked: boolean, index: number) {
    memberBlockTag[index].children.forEach((child) => {
      child.check = checked
    })
  }

  function isAllLevelChecked(index: number) {
    return memberLevelTag[index].children.every((child) => child.check)
  }

  function setAllLevelChecks(checked: boolean, index: number) {
    memberLevelTag[index].children.forEach((child) => {
      child.check = checked
    })
  }

  function isAllCurrencyChecked(index: number) {
    return currencyTag[index].children.every((child) => child.check)
  }

  function setAllCurrencyChecks(checked: boolean, index: number) {
    currencyTag[index].children.forEach((child) => {
      child.check = checked
    })
  }

  const dateTimeSelector = reactive<{ from?: string; to?: string }>({
    from: undefined,
    to: undefined
  })

  function uploadExcel() {
    const inputElement = document.createElement("input")
    inputElement.type = "file"
    inputElement.style.display = "none"
    inputElement.onchange = (event) => {
      const target = event.target as HTMLInputElement
      const file = target.files ? target.files[0] : null
      if (file) {
        updateProviderDataFromExcel(file)
        excelFile.value = file.name
      }

      inputElement.remove()
    }

    inputElement.click()
  }

  function updateProviderDataFromExcel(file: File): void {
    const reader = new FileReader()
    reader.onload = (event: ProgressEvent<FileReader>) => {
      if (event.target?.result) {
        const data: string = event.target.result.toString()
        const workbook = XLSX.read(data, { type: "binary" })
        const gameTypeSheets = generateGameTypeSheets()
        const updatedData: GameTypeSheet[] = []

        gameTypeSheets.forEach((sheet) => {
          const worksheetName = Enums[sheet.gameType] || "defaultWorksheetName"
          const worksheet = workbook.Sheets[worksheetName]
          if (worksheet) {
            const providerData = sheet.providers
            const range = XLSX.utils.decode_range(worksheet["!ref"] != undefined ? worksheet["!ref"] : "")
            for (let R = range.s.r + 1; R <= range.e.r; ++R) {
              const providerName = worksheet[XLSX.utils.encode_cell({ r: R, c: 0 })]?.v as string

              // Initialize rates with default values
              const rates: GameProviderRates = {
                PHP: 0, // Default rate, adjust as necessary
                KVND: 0,
                SGD: 0,
                MYR: 0,
                CNY: 0,
                THB: 0,
                USD: 0,
                IDR: 0
                // Initialize any other currencies required by GameProviderRates
              }

              // Update rates with values from Excel
              // Assuming `columns` is an array of objects with a `name` property
              for (let C = 1; C <= range.e.c; ++C) {
                // Check if the column at index C exists and has a name property
                if (columns.value != undefined && columns.value[C]) {
                  const currency = columns.value[C].name
                  // Proceed to access the worksheet cell and assign rate
                  const cell = worksheet[XLSX.utils.encode_cell({ r: R, c: C })]
                  if (cell && typeof cell.v === "number") {
                    rates[currency] = cell.v
                  }
                } else {
                  // Handle the case where columns.value[C] is undefined
                  // Maybe log a warning or assign a default value
                  console.warn(`Column at index ${C} is undefined.`)
                }
              }

              // Find the provider and update their rates
              const provider = providerData.find((p) => p.providerName === providerName)
              if (provider) {
                provider.rates = rates
              }
            }
            // Push the updated sheet back to the updatedData array
            updatedData.push(sheet)
          }
        })

        // Update the allData ref with the updated data
        allData.value = updatedData
      }
    }
    reader.readAsBinaryString(file)
  }

  const form = reactive<any>({})

  const tableColumn = computed<QTableProps["columns"]>(() => [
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

  function onCancel() {
    router.push({ name: "CommissionSettingList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  function onSubmit() {
    isLoading.value = true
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
  }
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

  .other-group {
    width: 60%;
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

  .b-radius-30 {
    border-radius: 30px;
  }
</style>
