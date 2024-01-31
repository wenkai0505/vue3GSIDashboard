<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section align="center" style="max-width: 43.75rem" class="q-mx-auto">
      <div class="row q-col-gutter-md">
        <!-- 晉級設置 -->
        <div class="col-12 q-mb-md">
          <div class="text-bold q-mb-md text-left">{{ $t("common.promotion_settings") }}</div>
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="dataModel.level_up_settings"
            row-key="currency"
            table-header-class="bg-success"
          >
            <template #header="props">
              <q-tr :props="props">
                <q-th rowspan="2">{{ $t("table_header.currency") }}</q-th>
                <q-th colspan="2">{{ $t("table_header.level_up_condition") }}</q-th>
                <q-th colspan="2">{{ $t("table_header.level_up_offer") }}</q-th>
              </q-tr>
              <q-tr>
                <q-th>{{ $t("table_header.validate_bet") }}</q-th>
                <q-th>{{ $t("table_header.deposit_amount") }}</q-th>
                <q-th>{{ $t("table_header.level_up_reward") }}</q-th>
                <q-th>{{ $t("table_header.birthday_reward") }}</q-th>
              </q-tr>
            </template>

            <template #body="props">
              <q-tr>
                <!-- 幣別 -->
                <q-td key="currency" :props="props">
                  {{ props.row.currency ? $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") : "" }}
                </q-td>

                <!-- 有效投注 -->
                <q-td key="valid_betting" :props="props">
                  <q-input
                    v-model.number="props.row.valid_betting"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>

                <!-- 存款金額 -->
                <q-td key="deposit_amount" :props="props">
                  <q-input
                    v-model.number="props.row.deposit_amount"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>

                <!-- 晉級禮金 -->
                <q-td key="level_up_reward" :props="props">
                  <q-input
                    v-model.number="props.row.level_up_reward"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>

                <!-- 生日禮金 -->
                <q-td key="birthday_reward" :props="props">
                  <q-input
                    v-model.number="props.row.birthday_reward"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>

        <!-- 取款設置 -->
        <div class="col-12 q-mb-md">
          <div class="text-bold q-mb-md text-left">{{ $t("table_header.withdrawal_settings") }}</div>
          <q-table
            square
            hide-pagination
            :rows-per-page-options="[0]"
            :rows="dataModel.withdraw_settings"
            row-key="currency"
            table-header-class="bg-success"
          >
            <template #header="props">
              <q-tr :props="props">
                <q-th rowspan="2">{{ $t("table_header.currency") }}</q-th>
                <q-th colspan="3">{{ $t("table_header.withdraw_limit_by_day") }}</q-th>
              </q-tr>
              <q-tr>
                <q-th>{{ $t("table_header.withdraw_limit_amount_by_single") }}</q-th>
                <q-th>{{ $t("table_header.withdraw_single_day_limit") }}</q-th>
                <q-th>{{ $t("table_header.withdraw_count") }}</q-th>
              </q-tr>
            </template>

            <template #body="props">
              <q-tr>
                <!-- 幣別 -->
                <q-td key="currency" :props="props">
                  {{ props.row.currency ? $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") : "" }}
                </q-td>

                <!-- 單次取款限額 -->
                <q-td key="single_limit_min" :props="props" style="min-width: 12rem">
                  <div class="row items-center">
                    <q-input
                      v-model.number="props.row.single_limit_min"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      class="col"
                      :placeholder="$t('common.please_enter_content')"
                    />
                    <span class="q-mx-sm">-</span>
                    <q-input
                      v-model.number="props.row.single_limit_max"
                      outlined
                      dense
                      hide-bottom-space
                      outline
                      borderless
                      class="col"
                      :placeholder="$t('common.please_enter_content')"
                    />
                  </div>
                </q-td>

                <!-- 單日累積上限 -->
                <q-td key="single_day_limit" :props="props">
                  <q-input
                    v-model.number="props.row.single_day_limit"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>

                <!-- 取款次數 -->
                <q-td key="withdraw_num" :props="props">
                  <q-input
                    v-model.number="props.row.withdraw_num"
                    outlined
                    dense
                    hide-bottom-space
                    outline
                    borderless
                    :placeholder="$t('common.please_enter_content')"
                  />
                </q-td>
              </q-tr>
            </template>
          </q-table>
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
  import { reactive, onMounted } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useCommon } from "@/hook/useCommon"
  import { CURRENCY_TYPE } from "@/utils/constants"

  const dataModel = reactive<{
    level_up_settings: {
      currency: CURRENCY_TYPE.Enums
      valid_betting: number | undefined
      deposit_amount: number | undefined
      level_up_reward: number | undefined
      birthday_reward: number | undefined
    }[]
    withdraw_settings: {
      currency: CURRENCY_TYPE.Enums
      single_limit_min: number | undefined
      single_limit_max: number | undefined
      single_day_limit: number | undefined
      withdraw_num: number | undefined
    }[]
  }>({
    level_up_settings: [],
    withdraw_settings: []
  })

  const { nextPrevStep } = useStepper()

  onMounted(() => {
    console.log("step2")
    initial()
  })

  const { enumToArray } = useCommon()

  function initial() {
    Object.values(CURRENCY_TYPE.Enums).forEach((item) => {
      dataModel.level_up_settings.push({
        currency: item,
        valid_betting: undefined,
        deposit_amount: undefined,
        level_up_reward: undefined,
        birthday_reward: undefined
      })
      dataModel.withdraw_settings.push({
        currency: item,
        single_limit_min: undefined,
        single_limit_max: undefined,
        single_day_limit: undefined,
        withdraw_num: undefined
      })
    })
  }

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>
