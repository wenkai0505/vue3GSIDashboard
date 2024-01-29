<template>
  <!-- 優惠金額設定 -->
  <q-card-section v-if="form.event_type !== EVENT_TYPE.Enums.CustomizeBonus" class="q-pb-xs">
    <div class="text-subtitle2 text-bold">{{ $t("edit_form.siscount_amount_setting") }}</div>
    <!-- 固定金額 -->
    <q-radio v-model="promotionAmountType" val="money" :label="$t('edit_form.fixed_amount')" />
    <q-markup-table square separator="none">
      <thead class="bg-success">
        <tr>
          <th v-for="item in currencyList" :key="item">{{ item }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td v-for="item in currencyList" :key="item">
            <q-number v-model="form.promotionAmount[item].money" :options="generalOptions" dense borderless square />
          </td>
        </tr>
      </tbody>
    </q-markup-table>
    <!-- 依倍率計算 -->
    <q-radio v-model="promotionAmountType" val="multiple" :label="$t('edit_form.calculated_based_on_magnification')" />
    <q-markup-table square separator="none">
      <thead class="bg-success">
        <tr>
          <th width="80px"></th>
          <th v-for="item in currencyList" :key="item">{{ item }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ $t("edit_form.magnification") }}</td>
          <td v-for="item in currencyList">
            <q-number v-model="form.promotionAmount[item].multiple" :options="optionsParcent" dense borderless square />
          </td>
        </tr>
        <tr>
          <td>{{ $t("edit_form.upper_limit") }}</td>
          <td v-for="item in currencyList" :key="item">
            <q-number
              v-model="form.promotionAmount[item].max"
              :options="generalOptions"
              dense
              borderless
              square
              :placeholder="$t('edit_form.max_input_placeholder')"
            />
          </td>
        </tr>
      </tbody>
    </q-markup-table>
  </q-card-section>
</template>

<script lang="ts" setup>
  import { ref } from "vue"
  import { usePromotionStore } from "@/stores"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE } from "@/utils/constants"
  import type { CurrencyAmount } from "@/api/response.type"

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

  const promotionAmountType = ref("money")
  type currencyKeys = keyof CurrencyAmount<undefined>
  const currencyList: currencyKeys[] = ["PHP", "KVND", "SGD", "MYR", "CNY", "THB", "USD", "KRW", "HKD", "IDR"]
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
  }
  const optionsParcent = {
    suffix: "%",
    min: 0,
    max: 100,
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
