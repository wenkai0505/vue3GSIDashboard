<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section class="q-pt-lg q-pb-lg">
      <div class="text-bold row items-baseline q-mb-md">
        <div class="col-12">
          <div class="d-flex-end">
            <q-radio
              v-model="form.reward_type"
              val="true"
              :label="$t('btn.select_all')"
              @update:model-value="toggleSelectAll"
            />
            <q-radio
              v-model="form.reward_type"
              val="false"
              :label="$t('btn.cancel_all')"
              style="width: 50%"
              @update:model-value="toggleSelectAll"
            />
          </div>
        </div>

        <div class="col-6" style="margin: 0 auto">
          <q-btn
            v-for="(item, key) in currencyTags"
            :key="item.value"
            outline
            class="q-currency-btn q-mr-md q-mt-lg"
            :class="{ 'bd-main-color': isActive(item.value) }"
            @click="toggleCurrency(item.value)"
          >
            {{ item.label }}
          </q-btn>
        </div>

        <div class="col-12 q-mt-lg">
          <!-- 優惠金額設定 -->
          <q-card-section class="q-pb-xs">
            <div class="text-subtitle2 text-bold q-pb-sm">{{ $t("edit_form.distribution_threshold") }}</div>
            <q-markup-table square separator="none">
              <thead class="bg-success">
                <tr>
                  <th v-for="item in currencyList" :key="item">{{ item }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td v-for="item in currencyList" :key="item">
                    <q-number
                      v-model="form.commissionAmount[item].money"
                      :options="generalOptions"
                      dense
                      borderless
                      square
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </td>
                </tr>
              </tbody>
            </q-markup-table>
            <!-- 依倍率計算 -->
            <div class="text-subtitle2 text-bold q-pt-lg q-pb-sm">
              {{ $t("edit_form.single_settlement_distribution_limit") }}
            </div>

            <q-markup-table square separator="none">
              <thead class="bg-success">
                <tr>
                  <th width="80px"></th>
                  <th v-for="item in currencyList" :key="item">{{ item }}</th>
                </tr>
              </thead>
              <tbody>
                <!--<tr>
                  <td>{{ $t("edit_form.magnification") }}</td>
                  <td v-for="item in currencyList" :key="item">
                    <q-number
                      v-model="form.commissionAmount[item].multiple"
                      :options="optionsParcent"
                      dense
                      borderless
                      square
                    />
                  </td>
                </tr>-->
                <tr>
                  <td>{{ $t("edit_form.upper_limit") }}</td>
                  <td v-for="item in currencyList" :key="item">
                    <q-number
                      v-model="form.commissionAmount[item].max"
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
        </div>
      </div>
    </q-card-section>
    <q-card-section align="center">
      <q-btn color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { ref, onMounted, reactive, computed } from "vue"
  import { useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useStepper } from "@/hook/useStepper"
  import type { CurrencyAmount } from "@/api/response.type"

  const { nextPrevStep } = useStepper()

  const router = useRouter()
  const { t } = useI18n()
  const $q = useQuasar()
  const form = reactive({
    reward_type: 1,
    currency: [],
    commissionAmount: {
      PHP: { money: 0, multiple: 10, max: "" },
      KVND: { money: 0, multiple: 10, max: "" },
      SGD: { money: 0, multiple: 10, max: "" },
      MYR: { money: 0, multiple: 10, max: "" },
      CNY: { money: 0, multiple: 10, max: "" },
      THB: { money: 0, multiple: 10, max: "" },
      USD: { money: 0, multiple: 10, max: "" },
      KRW: { money: 0, multiple: 10, max: "" },
      HKD: { money: 0, multiple: 10, max: "" },
      IDR: { money: 0, multiple: 10, max: "" }
    }
  })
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
  onMounted(() => {})
  type currencyKeys = keyof CurrencyAmount<undefined>
  const currencyList: currencyKeys[] = ["PHP", "KVND", "SGD", "MYR", "CNY", "THB", "USD", "KRW", "HKD", "IDR"]
  const currencyTags = computed(() =>
    currencyList.map((e) => {
      const label = e
      const value = e
      return { label, value }
    })
  )
  const toggleCurrency = (value: string) => {
    const index = form.currency.indexOf(value)
    if (index === -1) {
      form.currency.push(value) // 添加到陣列
    } else {
      form.currency.splice(index, 1) // 從陣列中刪除
    }
  }

  const isActive = (key: string) => {
    return form.currency.includes(key)
  }

  const toggleSelectAll = (value: string) => {
    if (value === "true") {
      form.currency = [...currencyList]
    } else {
      form.currency = []
    }
  }
  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
  .d-flex-end {
    display: flex;
    justify-content: flex-end;
  }
  .bd-main-color {
    color: #6e39cb !important;
  }
  .non_active {
    color: #3f3c44;
  }
  .q-currency-btn {
    width: 94px;
    border-radius: 360px;
    height: 50px;
  }
  ::v-deep(.q-btn--outline:before) {
    border-width: 3px;
  }
  .text-subtitle2 {
    text-align: left;
  }
  .q-markup-table.q-table__container {
    border-radius: 15px 15px 0 0;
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
          /* border-bottom: 1px solid #666 !important;*/
          text-align: end;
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
