<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section align="center" style="max-width: 43.75rem" class="q-mx-auto">
      <div class="row q-col-gutter-md">
        <!-- 晉級設置 -->
        <div class="col-12 q-mb-md">
          <div class="text-bold q-mb-md text-left">{{ $t("common.promotion_settings") }}</div>
          <div class="row items-center">
            <div class="text-bold q-mb-md text-left">{{ $t("table_header.promotion_calculation_method") }}</div>
            <q-option-group v-model="form.level_up_tags" :options="levelUpTags" color="primary" class="row q-mb-md" />
          </div>
          <q-markup-table square separator="none">
            <thead class="bg-success">
              <tr>
                <th rowspan="2">{{ $t("table_header.currency") }}</th>
                <th colspan="2">{{ $t("table_header.level_up_condition") }}</th>
                <th colspan="2">{{ $t("table_header.level_up_offer") }}</th>
              </tr>
              <tr>
                <th>{{ $t("table_header.validate_bet") }}</th>
                <th>{{ $t("table_header.deposit_amount") }}</th>
                <th>{{ $t("table_header.level_up_reward") }}</th>
                <th>{{ $t("table_header.birthday_reward") }}</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="item in queryStore.currencyList" :key="item.label">
                <!-- 幣別 -->
                <td>
                  {{ item.label }}
                </td>

                <!-- 有效投注 -->
                <td key="valid_betting">
                  <q-number
                    v-if="form.promotion_valid_bet[item.label]"
                    v-model="form.promotion_valid_bet[item.label]"
                    :options="generalOptions"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </td>

                <!-- 存款金額 -->
                <td key="deposit_amount">
                  <q-number
                    v-if="form.promotion_deposit[item.label]"
                    v-model="form.promotion_deposit[item.label]"
                    :options="generalOptions"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </td>

                <!-- 晉級禮金 -->
                <q-td key="level_up_reward">
                  <q-number
                    v-model="form.promotion_bonus[item.label]"
                    :options="generalOptions"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>

                <!-- 生日禮金 -->
                <q-td key="birthday_reward">
                  <q-number
                    v-model="form.promotion_birthday_bonus[item.label]"
                    :options="generalOptions"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>
              </tr>
            </tbody>
          </q-markup-table>
        </div>

        <!-- 取款設置 -->
        <div class="col-12 q-mb-md">
          <div class="text-bold q-mb-md text-left">{{ $t("table_header.withdrawal_settings") }}</div>
          <div class="row items-center">
            <div class="text-bold q-mb-md text-left">{{ $t("table_header.number_of_withdrawals") }}</div>
            <div class="col">
              <q-input
                v-model.number="form.ratio"
                outlined
                dense
                hide-bottom-space
                style="max-width: 10rem"
                class="text-center q-mb-md"
              >
                <template #before>
                  <q-btn round dense flat icon="remove" @click="addRatio(-1)" />
                </template>

                <template #after>
                  <q-btn round dense flat icon="add" @click="addRatio(1)" />
                </template>
              </q-input>
            </div>
          </div>
          <q-markup-table square separator="none">
            <thead class="bg-success">
              <tr>
                <th rowspan="2">{{ $t("table_header.currency") }}</th>
                <th colspan="3">{{ $t("table_header.withdraw_limit_by_day") }}</th>
              </tr>
              <tr>
                <th>{{ $t("table_header.withdraw_limit_amount_by_single") }}</th>
                <th>{{ $t("table_header.withdraw_single_day_limit") }}</th>
                <th>{{ $t("table_header.withdraw_count") }}</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="item in queryStore.currencyList" :key="item.label">
                <!-- 幣別 -->
                <td key="currency">
                  {{ item.label }}
                </td>

                <!-- 單次取款限額 -->
                <td key="single_limit_min" style="min-width: 12rem">
                  <div class="row items-center">
                    <q-number
                      v-model="form.single_withdraw_limit[item.label].min"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      :placeholder="$t('common.please_enter_content')"
                    />
                    <span class="q-mx-sm">-</span>
                    <q-number
                      v-model="form.single_withdraw_limit[item.label].max"
                      :options="generalOptions"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </div>
                </td>

                <!-- 單日累積上限 -->
                <td key="single_day_limit">
                  <q-number
                    v-model="form.total_withdraw_limit[item.label]"
                    :options="generalOptions"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </td>

                <!-- 取款次數 -->
                <td key="withdraw_num">
                  <q-number
                    v-model="form.withdraw_count[item.label]"
                    :options="generalOptions"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </td>
              </tr>
            </tbody>
          </q-markup-table>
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
  import { computed } from "vue"
  import { useQuasar } from "quasar"
  import { storeToRefs } from "pinia"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores/queryStore"
  import { useMemberLevelStore } from "@/stores/memberLevel"
  import { useStepper } from "@/hook/useStepper"
  import { LEVEL_UP_TYPE } from "@/utils/constants"
  const { nextPrevStep } = useStepper()
  const queryStore = useQueryStore()
  const memberLevelStore = useMemberLevelStore()
  const { memberLevelItem: form } = storeToRefs(memberLevelStore)
  const { t } = useI18n()

  const generalOptions = {
    min: 0,
    precision: "0",
    nullValue: "0"
  }

  const levelUpTags = computed(() =>
    Object.values(LEVEL_UP_TYPE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(LEVEL_UP_TYPE.I18nKeys[item as keyof typeof LEVEL_UP_TYPE.I18nKeys]),
        value: item
      }))
  )
  function addRatio(num: number) {
    form.value.ratio += num
  }
  async function onSubmit() {
    nextPrevStep(true)
  }
</script>
