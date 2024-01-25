<template>
  <q-card-section class="q-pb-xs" v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus">
    <div class="text-subtitle2 text-bold">{{ $t("edit_form.single_deposit_threshold") }}</div>
    <q-markup-table square separator="none">
      <thead class="bg-success">
        <tr>
          <th v-for="item in currencyList">{{ item }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td v-for="item in currencyList">
            <q-number
              v-model="form.singleDepositThreshold[item].money"
              :options="generalOptions"
              dense
              borderless
              square
            />
          </td>
        </tr>
      </tbody>
    </q-markup-table>
  </q-card-section>
</template>

<script lang="ts" setup>
  import { usePromotionStore } from "@/stores"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE } from "@/utils/constants"
  import type { CurrencyAmount } from "@/api/response.type"

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

  type currencyKeys = keyof CurrencyAmount<undefined>
  const currencyList: currencyKeys[] = ["PHP", "KVND", "SGD", "MYR", "CNY", "THB", "USD", "KRW", "HKD", "IDR"]
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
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
</style>
