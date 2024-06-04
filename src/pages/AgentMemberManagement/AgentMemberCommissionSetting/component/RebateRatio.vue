<template>
  <div>
    <q-card-section class="q-pb-xs">
      <div class="text-subtitle2 text-bold">{{ $t("edit_form.rebate_ratio") }}</div>

      <q-markup-table square separator="none">
        <thead class="bg-success">
          <tr>
            <th v-for="item in form.currency_limit_data" :key="item.currency">{{ item.currency }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td v-for="item in form.currency_limit_data" :key="item.currency">
              <q-number v-model="item.limit" :options="optionsParcent" dense borderless square :disable="readOnly" />
            </td>
          </tr>
        </tbody>
      </q-markup-table>
    </q-card-section>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, useSlots, watch, onMounted, watchEffect } from "vue"
  import { useAgentCommissionStore } from "@/stores/agentCommissionStore"

  import { storeToRefs } from "pinia"
  import { useLanguageStore } from "src/stores/languageStore"
  import { useI18n } from "vue-i18n"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"

  import { getCurrencyList } from "@/api/common"
  import { LANGUAGE_TYPE, CURRENCY_TYPE } from "@/utils/constants"

  const props = defineProps({
    readOnly: {
      type: [Boolean],
      required: false,
      default: () => false
    }
  })

  const languageStore = useLanguageStore()
  const store = useAgentCommissionStore()
  const { commissionItem: form } = storeToRefs(store)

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
    minimumFractionDigits: "0",
    nullValue: 0
  }
  const checkCurreny = ref<CURRENCY_TYPE.Enums[]>([])
  type CurrencyList = { [currency: string]: number }
  const currencyList = ref<CurrencyList>({})

  onMounted(async () => {
    const { data } = await getCurrencyList()

    checkCurreny.value = Object.keys(data) as any as CURRENCY_TYPE.Enums[]
    currencyList.value = data

    if (form.value.currency_limit_data.length === 0) {
      /*checkCurreny.value.forEach((currency) => {
        const rewardObj = {
          currency: currency,
          currency_id: currency,
          limit: 0
        }
        form.value.currency_limit_data.push(rewardObj)
      })*/
      Object.entries(currencyList.value).forEach(([currency, currency_id]) => {
        const rewardObj = {
          currency: currency,
          currency_id: currency_id,
          limit: 0
        }

        form.value.currency_limit_data.push(rewardObj)
      })
    }

    //編輯
    if (form.value.currency_limit.length > 0) {
      for (let i = 0; i < form.value.currency_limit.length; i++) {
        const currency_limit = form.value.currency_limit[i]

        for (let j = 0; j < form.value.currency_limit_data.length; j++) {
          const currency_limit_data = form.value.currency_limit_data[j]

          if (currency_limit.currency === currency_limit_data.currency) {
            currency_limit_data.limit = currency_limit.limit
          }
        }
      }
    }
  })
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
</style>
