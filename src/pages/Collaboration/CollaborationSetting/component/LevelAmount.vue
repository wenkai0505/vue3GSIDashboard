<template>
  <!-- 優惠金額設定 -->
  <q-card-section class="q-pb-xs">
    <div class="text-subtitle2 text-bold">{{ $t("edit_form.rebate_settings") }}</div>
    <div class="containers q-mt-md" v-for="(lvData, lvKey) in form.levelData" :key="lvKey">
      <!-- 表頭 -->
      <div class="header">
        <div>{{ t("edit_form.level") }}</div>
        <div>{{ t("edit_form.active_member_count") }}</div>
        <div>{{ t("edit_form.commission_rate") }}</div>
      </div>

      <!-- 第一行 -->
      <div class="row">
        <div class="first_row">Lv{{ lvKey + 1 }}</div>
        <div class="first_row">
          <q-number
            v-model.number="lvData.active_members"
            dense
            borderless
            square
            :options="generalOptions"
            @update:model-value="handleInput(lvKey, 'active_members')"
            @focus="clearIfZero(lvData, 'active_members')"
          />
        </div>
        <div class="first_row">
          <q-number
            v-model="lvData.commission_rate"
            dense
            borderless
            square
            :options="generalOptions"
            @update:model-value="handleInput(lvKey, 'commission_rate')"
            @focus="clearIfZero(lvData, 'commission_rate')"
          />%
        </div>
      </div>

      <!-- 分區 -->
      <div class="section-title">{{ t("edit_form.net_profit") }}</div>

      <!-- 幣別 -->
      <div class="currency-row">
        <div v-for="(item, index) in lvData.net_profit" :key="item.currency">{{ item.currency }}</div>
      </div>
      <!-- 淨盈利數字 -->
      <div class="currency-row-input">
        <div v-for="(item, index) in lvData.net_profit" :key="item.currency">
          <q-number
            v-model="item.amount"
            dense
            borderless
            square
            :options="generalOptions"
            @update:model-value="handleInput2(lvKey, index, 'net_profit')"
            @focus="clearIfZero(item, 'amount')"
          />
        </div>
      </div>

      <!-- 分區 -->
      <div class="section-title">{{ t("edit_form.platform_management_fee") }}</div>

      <!-- 幣別 -->
      <div class="currency-row">
        <div v-for="(item, index) in lvData.platform_fee" :key="item.currency">{{ item.currency }}</div>
      </div>
      <!-- 平台數字 -->
      <div class="currency-row-input">
        <div v-for="(item, index) in lvData.platform_fee" :key="item.currency">
          <q-number
            v-model="item.amount"
            dense
            borderless
            square
            :options="generalOptions"
            @update:model-value="handleInput2(lvKey, index, 'platform_fee')"
            @focus="clearIfZero(item, 'amount')"
          />
        </div>
      </div>
    </div>

    <div class="d-flex q-pt-md q-pb-lg" style="text-align: center">
      <q-btn outline color="main-color" icon="add" align="center" class="q-mr-md add_btn" @click="addLv"> </q-btn>
      <q-btn outline color="main-color" icon="remove" align="center" class="add_btn" @click="minusLv"> </q-btn>
    </div>
  </q-card-section>
</template>

<script lang="ts" setup>
  import { useCollaborationStore } from "@/stores/collaborationStore"
  import { computed, onMounted, reactive, ref, watch } from "vue"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE, CURRENCY_TYPE, PROMOTION_REWARD_TYPE } from "@/utils/constants"
  import { getCurrencyList } from "@/api/common"
  import type * as Request from "@/api/request.type"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"

  const store = useCollaborationStore()
  const { collaborationItem: form } = storeToRefs(store)

  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2",
    nullValue: ""
  }

  const optionsLimit = {
    minimumFractionDigits: "2",
    nullValue: ""
  }
  const optionsParcent = {
    suffix: "%",
    min: 0,
    max: 100,
    minimumFractionDigits: "2",
    nullValue: 0
  }
  const $q = useQuasar()
  const { t } = useI18n()

  type CurrencyList = { [currency: string]: number }
  const currencyList = ref<CurrencyList>({})
  const defaultEntry = () => {
    const currencyMap = Object.entries(currencyList.value)
    return {
      active_members: 0,
      commission_rate: "0",
      net_profit: currencyMap.map(([currency, id]) => ({
        currency_id: id,
        currency: currency,
        amount: 0
      })),
      platform_fee: currencyMap.map(([currency, id]) => ({
        currency_id: id,
        currency: currency,
        amount: 0
      }))
    }
  }
  onMounted(async () => {
    const { data } = await getCurrencyList()
    currencyList.value = data

    // 防呆：如果是空陣列，新增一筆預設數據
    if (form.value.rebate_settings.length === 0) {
      form.value.rebate_settings.push(defaultEntry())
    }

    const result = form.value.rebate_settings.map((item) => {
      const currencyMap = Object.entries(currencyList.value)

      // 深拷貝 item，避免直接修改原數據
      const updatedItem = { ...item }

      // 處理 net_profit 和 platform_fee
      ;["net_profit", "platform_fee"].forEach((key) => {
        updatedItem[key] = currencyMap.map(([currency, id]) => {
          const existing = item[key]?.find((cid) => cid.currency_id === id)
          return {
            currency_id: id,
            currency: currency,
            amount: existing ? existing.amount : 0
          }
        })
      })

      return updatedItem
    })
    /*const result = Object.entries(form.value.rebate_settings).map(([level, levelSettings]) => {
      const defaultEntry = levelSettings[0] || {
        active_members: 0,
        commission_rate: 0
      }

      const currencyData = Object.entries(data).map(([currencyName, currencyId]) => {
        const existingEntry = levelSettings.find((entry) => entry.currency_id === currencyId)

        if (existingEntry) {
          return {
            currency: currencyName,
            currency_id: currencyId,
            level: existingEntry.level,
            net_profit: existingEntry.net_profit,
            active_members: existingEntry.active_members,
            platform_fee: existingEntry.platform_fee,
            commission_rate: existingEntry.commission_rate
          }
        }

        // If not existing, add default entry
        return {
          currency: currencyName,
          currency_id: currencyId,
          level: parseInt(level, 10),
          net_profit: 0,
          active_members: defaultEntry.active_members,
          platform_fee: 0,
          commission_rate: defaultEntry.commission_rate
        }
      })

      return {
        level: parseInt(level, 10),
        active_members: parseInt(defaultEntry.active_members),
        commission_rate: parseInt(defaultEntry.commission_rate),
        currency: currencyData
      }
    })*/
    form.value.levelData = result
  })

  const addLv = () => {
    const addDefaultEntry = () => {
      const currencyMap = Object.entries(currencyList.value)
      return {
        active_members: 0,
        commission_rate: "0",
        net_profit: currencyMap.map(([currency, id]) => ({
          currency_id: id,
          currency: currency,
          amount: 0
        })),
        platform_fee: currencyMap.map(([currency, id]) => ({
          currency_id: id,
          currency: currency,
          amount: 0
        }))
      }
    }
    form.value.levelData.push(addDefaultEntry())
    console.log(form.value.levelData)
  }
  const minusLv = () => {
    if (form.value.levelData.length > 1) {
      form.value.levelData.pop() // 刪除最後一個 lv 對象
    }
  }
  type CurrencyField = "active_members" | "commission_rate" | "net_profit" | "platform_fee" | "amount"

  const clearIfZero = (item: any, field: CurrencyField) => {
    if (item[field] <= 0) {
      item[field] = ""
    }
  }
  const handleInput = (lvKey: number, field: CurrencyField) => {
    for (let i = 1; i < form.value.levelData.length; i++) {
      const currentLevel = form.value.levelData[i]
      const previousLevel = form.value.levelData[i - 1]

      // 檢查 commission_rate
      if (parseFloat(currentLevel.commission_rate) < parseFloat(previousLevel.commission_rate)) {
        /*console.error(
          `Error: Level ${i}'s commission_rate (${currentLevel.commission_rate}) is lower than Level ${i - 1} (${
            previousLevel.commission_rate
          }).`
        )*/
        $q.notify({
          color: "red",
          message: `LV${i + 1}  ${t("edit_form.commission_rate")}${t("error_msg.cannot_less_than")}  LV${i}`,
          position: "top",
          timeout: 1000
        })
        return false
      }
      // 檢查 active_members
      if (currentLevel.active_members < previousLevel.active_members) {
        /*console.error(
          `Error: Level ${i}'s active_members (${currentLevel.active_members}) is lower than Level ${i - 1} (${
            previousLevel.active_members
          }).`
        )*/
        $q.notify({
          color: "red",
          message: `LV${i + 1}  ${t("edit_form.active_member_count")}${t("error_msg.cannot_less_than")}  LV${i}`,
          position: "top",
          timeout: 1000
        })
        return false
      }
    }

    return true
  }

  const handleInput2 = (lvKey: number, index: number, field: CurrencyField) => {
    for (let i = 1; i < form.value.levelData.length; i++) {
      const currentLevel = form.value.levelData[i]
      const previousLevel = form.value.levelData[i - 1]

      // 檢查 net_profit
      const currentNetProfit = currentLevel.net_profit
      const previousNetProfit = previousLevel.net_profit

      for (let prevProfit of previousNetProfit) {
        const currProfit = currentNetProfit.find((p) => p.currency_id === prevProfit.currency_id)
        if (!currProfit || parseFloat(currProfit.amount) < parseFloat(prevProfit.amount)) {
          /*console.error(
            `Error: Level ${i}'s net_profit for currency_id ${prevProfit.currency_id} (${
              currProfit ? currProfit.amount : "undefined"
            }) is lower than Level ${i - 1} (${prevProfit.amount}).`
          )*/
          $q.notify({
            color: "red",
            message: `LV${i + 1}  ${t("edit_form.net_profit")}${t("error_msg.cannot_less_than")}  LV${i}`,
            position: "top",
            timeout: 1000
          })
          return false
        }
      }
      // 檢查 platform_fee (如需檢查，這裡可加入類似的邏輯)
    }

    return true
  }
  function validateLevels() {
    for (let i = 1; i < form.value.levelData.length; i++) {
      const currentLevel = form.value.levelData[i]
      const previousLevel = form.value.levelData[i - 1]

      // 檢查 commission_rate
      if (parseFloat(currentLevel.commission_rate) < parseFloat(previousLevel.commission_rate)) {
        /*console.error(
          `Error: Level ${i}'s commission_rate (${currentLevel.commission_rate}) is lower than Level ${i - 1} (${
            previousLevel.commission_rate
          }).`
        )*/
        $q.notify({
          color: "red",
          message: `LV${i + 1}  ${t("edit_form.commission_rate")}${t("error_msg.cannot_less_than")}  LV${i}`,
          position: "top",
          timeout: 1000
        })
        return false
      }
      // 檢查 active_members
      if (currentLevel.active_members < previousLevel.active_members) {
        /*console.error(
          `Error: Level ${i}'s active_members (${currentLevel.active_members}) is lower than Level ${i - 1} (${
            previousLevel.active_members
          }).`
        )*/
        $q.notify({
          color: "red",
          message: `LV${i + 1}  ${t("edit_form.active_member_count")}${t("error_msg.cannot_less_than")}  LV${i}`,
          position: "top",
          timeout: 1000
        })
        return false
      }

      // 檢查 net_profit
      const currentNetProfit = currentLevel.net_profit
      const previousNetProfit = previousLevel.net_profit

      for (let prevProfit of previousNetProfit) {
        const currProfit = currentNetProfit.find((p) => p.currency_id === prevProfit.currency_id)
        if (!currProfit || parseFloat(currProfit.amount) < parseFloat(prevProfit.amount)) {
          /*console.error(
            `Error: Level ${i}'s net_profit for currency_id ${prevProfit.currency_id} (${
              currProfit ? currProfit.amount : "undefined"
            }) is lower than Level ${i - 1} (${prevProfit.amount}).`
          )*/
          $q.notify({
            color: "red",
            message: `LV${i + 1}  ${t("edit_form.net_profit")}${t("error_msg.cannot_less_than")}  LV${i}`,
            position: "top",
            timeout: 1000
          })
          return false
        }
      }
      // 檢查 platform_fee (如需檢查，這裡可加入類似的邏輯)
    }

    return true
  }
</script>

<style lang="scss" scoped>
  .q-markup-table.q-table__container {
    thead {
      tr {
        th {
          border: none !important;
          text-align: end;
          padding: 0;
          padding-right: 18px !important;
        }
      }
    }

    tbody {
      tr {
        td {
          padding: 0 !important;
          border-right: none !important;
          border-bottom: 1px solid #666 !important;
          background-color: #fff !important;
        }
      }
    }
  }
  .threshold {
    display: flex;
    align-items: center;
  }
  ::v-deep(.q-markup-table td:hover),
  ::v-deep(.q-markup-table th:hover) {
    background-color: transparent !important;
    transition: none !important;
  }
</style>
<style scoped>
  ::v-deep(input.q-field__input) {
    text-align: end;
  }
  /* ::v-deep(.q-field) {
    width: 10%;
  }*/
  .containers {
    width: 100%;
    background-color: white;
    border: 1px solid #ddd;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .header {
    display: flex;
    background-color: #652dcc; /* 紫色背景 */
    color: white;
    padding: 10px;
    align-items: center;
  }

  .header div {
    flex: 1;
    text-align: center;
  }

  .header div:first-child {
    flex: 1;
  }

  .row {
    display: flex;
  }

  .row div {
    flex: 1;
    padding: 10px;
    text-align: center;
    border-right: 1px solid #ddd;
  }

  .row div:last-child {
    border-right: none;
  }
  .first_row {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .section-title {
    background-color: #652dcc; /* 深紫色背景 */
    color: white;
    text-align: center;
    padding: 10px;
    border-top: 1px solid #ddd;
  }

  .currency-row {
    display: flex;
    background-color: #652dcc; /* 更深紫色 */
    color: white;
    border-top: 1px solid #ddd;
  }

  .currency-row div {
    flex: 1;
    padding: 10px;
    text-align: center;
    border-right: 1px solid white;
  }

  .currency-row div:last-child {
    border-right: none;
  }

  .currency-row-input {
    display: flex;
    color: white;
  }

  .currency-row-input div {
    flex: 1;
    padding: 10px;
    text-align: center;
    ::v-deep(.q-field__control) {
      &::before {
        border: 0 !important;
      }
    }
  }
</style>
