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
            v-model.number="lvData.active_account"
            dense
            borderless
            square
            :options="generalOptions"
            @update:model-value="handleInput(lvKey, 'active_account')"
            @focus="clearIfZero(lvData, 'active_account')"
          />
        </div>
        <div class="first_row">
          <q-number
            v-model="lvData.rate"
            dense
            borderless
            square
            :options="generalOptions"
            @update:model-value="handleInput(lvKey, 'rate')"
            @focus="clearIfZero(lvData, 'rate')"
          />%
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
  import { useShareholderProxyStore } from "@/stores/shareholderProxyStore"

  import { computed, onMounted, reactive, ref, watch } from "vue"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE, CURRENCY_TYPE, PROMOTION_REWARD_TYPE } from "@/utils/constants"
  import { getCurrencyList } from "@/api/common"
  import type * as Request from "@/api/request.type"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"

  const shareholderProxyStore = useShareholderProxyStore()
  const { proxyItem: form } = storeToRefs(shareholderProxyStore)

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
    return {
      active_account: 0,
      rate: "0"
    }
  }
  onMounted(() => {
    // 防呆：如果是空陣列，新增一筆預設數據
    if (form.value.rebate_settings.length === 0) {
      form.value.rebate_settings.push(defaultEntry())
    }

    /*const result = form.value.rebate_settings.map((item) => {

      return updatedItem
    })

    form.value.levelData = result*/
  })

  const addLv = () => {
    form.value.levelData.push(defaultEntry())
    console.log(form.value.levelData)
  }
  const minusLv = () => {
    if (form.value.levelData.length > 1) {
      form.value.levelData.pop() // 刪除最後一個 lv 對象
    }
  }
  type CurrencyField = "active_account" | "rate"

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
  @import "@/css/table.scss";
</style>
