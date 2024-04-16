<template>
  <!-- 優惠金額設定 -->
  <q-card-section class="q-pb-xs">
    <div class="text-subtitle2 text-bold">{{ $t("edit_form.betting_thresholds_and_bonuses") }}</div>

    <q-markup-table square separator="none">
      <thead class="bg-success">
        <tr>
          <th width="80px"></th>
          <th v-for="item in currencyList">{{ item }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(lvData, lvKey) in form.levelData" :key="lvKey">
          <td>LV {{ lvData.level }}</td>
          <td v-for="item in lvData.currency" :key="item.currency">
            <div class="threshold">
              {{ $t("common.threshold") }} :
              <q-number v-model="item.condition" :options="generalOptions" dense borderless square />
            </div>
            <div class="threshold">
              {{ $t("common.bonus") }} :
              <q-number v-model="item.amount" :options="generalOptions" dense borderless square />
            </div>
          </td>
        </tr>
      </tbody>
    </q-markup-table>
    <div class="d-flex q-pt-md q-pb-lg" style="text-align: center">
      <q-btn outline color="main-color" icon="add" align="center" class="q-mr-md add_btn" @click="addLv"> </q-btn>
      <q-btn outline color="main-color" icon="remove" align="center" class="add_btn" @click="minusLv"> </q-btn>
    </div>
  </q-card-section>
</template>

<script lang="ts" setup>
  import { usePromotionStore } from "@/stores/promotionStore"
  import { computed, onMounted, reactive, ref, watch } from "vue"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE, CURRENCY_TYPE, PROMOTION_REWARD_TYPE } from "@/utils/constants"
  import { getCurrencyList } from "@/api/common"
  import type * as Request from "@/api/request.type"

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2",
    nullValue: 0
  }
  const optionsLimit = {
    min: 0,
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
  const checkCurreny = reactive<{
    list: string[]
  }>({ list: [] })
  const currencyList = ref<CURRENCY_TYPE.Enums[]>([])

  const lv_settings = reactive<
    { level: number; currencies: { currency: string; condition: number; amount: number }[] }[]
  >([])

  interface RewardItem {
    promotions_id: number
    currency_id: number
    condition: string
    type: number
    amount: string
    limit: string | number | undefined
    level: number // 添加 level 属性
  }

  onMounted(async () => {
    const { data } = await getCurrencyList()
    if (!data || !Object.keys(data).length) {
      checkCurreny.list = []
      return
    }
    currencyList.value = Object.keys(data) as any as CURRENCY_TYPE.Enums[]
    let count = 0
    const countedLevels = new Set<number>()
    if (form.value.reward.length != 0) {
      form.value.reward.forEach((item: any) => {
        const level = item.level
        if (!countedLevels.has(level)) {
          countedLevels.add(level)
          count++
        }
      })
    } else {
      count = 5
    }
    if (form.value.levelData.length === 0) {
      for (let lv = 1; lv <= count; lv++) {
        const currencies: { currency: string; condition: number; amount: number }[] = []

        Object.entries(currencyList.value).forEach(([currency, value]) => {
          const rewardObj = {
            currency: currency,
            condition: 0,
            amount: 0
          }
          currencies.push(rewardObj)
        })
        form.value.levelData.push({
          level: lv,
          currency: currencies
        })
      }
    }

    //如果是編輯頁要把資料塞回去顯示在頁面上
    if (form.value.reward.length != 0) {
      form.value.reward.forEach((item: any) => {
        const targetLevel = form.value.levelData.find((setting) => setting.level === item.level)
        if (targetLevel) {
          const targetCurrency = targetLevel.currency.find(
            (currency: any) => currency.currency === item.currency_id.toString()
          )
          if (targetCurrency) {
            targetCurrency.condition = item.condition
            targetCurrency.amount = item.amount
          }
        }
      })
    }
  })

  const addLv = () => {
    const currencies: { currency: string; condition: number; amount: number }[] = []
    // 内部循环：遍历每个货币
    Object.entries(currencyList.value).forEach(([currency, value]) => {
      // 创建包含货币信息的对象
      const rewardObj = {
        currency: currency,
        condition: 0,
        amount: 0
      }

      currencies.push(rewardObj)
    })

    lv_settings.push({
      level: lv_settings.length + 1,
      currencies: currencies
    })
  }
  const minusLv = () => {
    if (lv_settings.length > 0) {
      lv_settings.pop() // 刪除最後一個 lv 對象
    }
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
  .threshold {
    width: 70px;
    display: flex;
    align-items: center;
  }
</style>
