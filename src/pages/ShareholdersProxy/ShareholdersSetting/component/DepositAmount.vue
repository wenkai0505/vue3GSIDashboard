<template>
  <q-card-section class="q-pb-xs">
    <div class="text-subtitle2 text-bold">{{ $t("edit_form.active_member_condition") }}</div>
    <div class="text-subtitle2" style="color: red">{{ $t("edit_form.active_member_condition_tip") }}</div>

    <div class="row q-col-gutter-md">
      <div class="col-6 q-mb-md">
        <div class="q-mt-md q-mb-md d-flex">
          <div style="padding-top: 0.625rem">{{ $t("edit_form.accumulated_deposit") }}</div>
        </div>
        <q-markup-table square separator="none">
          <thead class="bg-success">
            <tr>
              <th v-for="item in form.metrics" :key="item.currency_id">
                {{ item.currency_code }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td v-for="item in form.metrics" :key="item.currency_id">
                <q-number
                  v-model="item.total_deposit"
                  :options="generalOptions"
                  dense
                  borderless
                  square
                  @focus="clearIfZero(item, 'total_deposit')"
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
      <div class="col-6 q-mb-md">
        <div class="q-mt-md q-mb-md d-flex">
          <div style="padding-top: 0.625rem">{{ $t("edit_form.accumulated_valid_bet") }}</div>
        </div>
        <q-markup-table square separator="none">
          <thead class="bg-success">
            <tr>
              <th v-for="item in form.metrics" :key="item.currency_id">
                {{ item.currency_code }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td v-for="item in form.metrics" :key="item.currency_id">
                <q-number
                  v-model="item.total_valid_bet"
                  :options="generalOptions"
                  dense
                  borderless
                  square
                  @focus="clearIfZero(item, 'total_valid_bet')"
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>
  </q-card-section>
  <q-card-section class="q-pb-xs">
    <div class="row q-col-gutter-md">
      <div class="col-6 q-mb-md">
        <div class="q-mt-md q-mb-md d-flex">
          <div style="padding-top: 0.625rem">{{ $t("edit_form.commission_payout_cap") }}</div>
        </div>
        <q-markup-table square separator="none">
          <thead class="bg-success">
            <tr>
              <th v-for="item in form.metrics" :key="item.currency_id">
                {{ item.currency_code }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td v-for="item in form.metrics" :key="item.currency_id">
                <q-number
                  v-model="item.commission_cap"
                  :options="generalOptions"
                  dense
                  borderless
                  square
                  @focus="clearIfZero(item, 'commission_cap')"
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>
  </q-card-section>
  <q-card-section class="q-pb-xs">
    <div class="row q-col-gutter-md">
      <div class="col-6 q-mb-md">
        <div class="q-mt-md q-mb-md d-flex">
          <div style="padding-top: 0.625rem">{{ $t("edit_form.shareholder_commission_setting") }}</div>
        </div>
        <q-markup-table square separator="none">
          <thead class="bg-success">
            <tr>
              <th>
                {{ $t("edit_form.starting_commission_shareholder") }}
              </th>
              <th>
                {{ $t("edit_form.decreases_each_level") }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <q-number
                  v-model="form.base_rate"
                  :options="optionsParcent"
                  dense
                  borderless
                  square
                  @focus="clearIfZero(form, 'base_rate')"
                />
              </td>
              <td>
                <q-number
                  v-model="form.rate_decay"
                  :options="optionsParcent"
                  dense
                  borderless
                  square
                  @focus="clearIfZero(form, 'rate_decay')"
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>
  </q-card-section>
  <q-card-section class="q-pb-xs"> </q-card-section>
</template>

<script lang="ts" setup>
  import { useShareholderProxyStore } from "@/stores/shareholderProxyStore"
  import { storeToRefs } from "pinia"
  import { computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { CURRENCY_TYPE } from "@/utils/constants"

  const shareholderProxyStore = useShareholderProxyStore()
  const { proxyItem: form } = storeToRefs(shareholderProxyStore)
  const { t } = useI18n()
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2",
    nullValue: ""
  }

  const optionsParcent = {
    suffix: ` / ${form.value.rate_base}`,
    min: 0,
    max: 100,
    minimumFractionDigits: "2",
    nullValue: ""
  }
  const clearIfZero = (item: any, key: string) => {
    if (item[key] <= 0) {
      item[key] = ""
    }
  }
</script>

<style lang="scss" scoped>
  @import "@/css/setting.scss";
</style>
