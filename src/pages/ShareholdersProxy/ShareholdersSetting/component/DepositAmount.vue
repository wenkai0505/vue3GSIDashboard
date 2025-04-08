<template>
  <q-card-section class="q-pb-xs">
    <div class="text-subtitle2 text-bold">{{ $t("edit_form.active_member_condition") }}</div>
    <div class="text-subtitle2" style="color: red">{{ $t("edit_form.active_member_condition_tip") }}</div>

    <div class="q-mt-md q-mb-md d-flex">
      <div style="padding-top: 0.625rem">{{ $t("edit_form.accumulated_deposit") }}</div>
    </div>
    <q-markup-table square separator="none">
      <thead class="bg-success">
        <tr>
          <th v-for="item in form.accumulated_deposit" :key="item.currency_id">
            {{ item.currency_code }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td v-for="item in form.accumulated_deposit" :key="item.currency_id">
            <q-number
              v-model="item.deposit_amount"
              :options="generalOptions"
              dense
              borderless
              square
              @focus="clearIfZero(item)"
            />
          </td>
        </tr>
      </tbody>
    </q-markup-table>
  </q-card-section>
  <q-card-section class="q-pb-xs">
    <div class="q-mt-md q-mb-md d-flex">
      <div style="padding-top: 0.625rem">{{ $t("edit_form.accumulated_valid_bet") }}</div>
    </div>
    <q-markup-table square separator="none">
      <thead class="bg-success">
        <tr>
          <th v-for="item in form.accumulated_valid_bet" :key="item.currency_id">
            {{ item.currency_code }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td v-for="item in form.accumulated_valid_bet" :key="item.currency_id">
            <q-number
              v-model="item.deposit_amount"
              :options="generalOptions"
              dense
              borderless
              square
              @focus="clearIfZero(item)"
            />
          </td>
        </tr>
      </tbody>
    </q-markup-table>
  </q-card-section>
  <q-card-section class="q-pb-xs">
    <div class="q-mt-md q-mb-md d-flex">
      <div style="padding-top: 0.625rem">{{ $t("edit_form.commission_payout_cap") }}</div>
    </div>
    <q-markup-table square separator="none">
      <thead class="bg-success">
        <tr>
          <th v-for="item in form.commission_payout_cap" :key="item.currency_id">
            {{ item.currency_code }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td v-for="item in form.accumulated_deposit" :key="item.currency_id">
            <q-number
              v-model="item.deposit_amount"
              :options="generalOptions"
              dense
              borderless
              square
              @focus="clearIfZero(item)"
            />
          </td>
        </tr>
      </tbody>
    </q-markup-table>
  </q-card-section>
</template>

<script lang="ts" setup>
  import { useShareholderProxyStore } from "@/stores/shareholderProxyStore"
  import { storeToRefs } from "pinia"
  import { computed } from "vue"
  import { useI18n } from "vue-i18n"

  const shareholderProxyStore = useShareholderProxyStore()
  const { proxyItem: form } = storeToRefs(shareholderProxyStore)
  const { t } = useI18n()
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2",
    nullValue: ""
  }
  const clearIfZero = (item: any) => {
    if (item.deposit_amount <= 0) {
      item.deposit_amount = ""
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
  .d-flex {
    display: flex;
    align-items: center;
  }
</style>
