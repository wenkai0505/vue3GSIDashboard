<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section align="center" style="max-width: 43.75rem" class="q-mx-auto">
      <div class="row q-col-gutter-md">
        <!-- 晉級設置 -->
        <div class="col-12 q-mb-md">
          <div class="text-bold q-mb-md text-left">{{ $t("common.promotion_settings") }}</div>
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
              <tr v-for="item in currencyList" :key="item.value">
                <!-- 幣別 -->
                <td>
                  {{ item.label }}
                </td>

                <!-- 有效投注 -->
                <td key="valid_betting">
                  <q-number
                    v-if="form.promotion_valid_bet[item.value]"
                    v-model="form.promotion_valid_bet[item.value]"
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
                    v-if="form.promotion_deposit[item.value]"
                    v-model="form.promotion_deposit[item.value]"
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
                    v-model="form.promotion_bonus[item.value]"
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
                    v-model="form.promotion_birthday_bonus[item.value]"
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
              <tr v-for="item in currencyList" :key="item.value">
                <!-- 幣別 -->
                <td key="currency">
                  {{ item.label }}
                </td>

                <!-- 單次取款限額 -->
                <td key="single_limit_min" style="min-width: 12rem">
                  <div class="row items-center">
                    <q-number
                      v-model="form.single_withdraw_limit[item.value].min"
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
                      v-model="form.single_withdraw_limit[item.value].max"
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
                    v-model="form.total_withdraw_limit[item.value]"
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
                    v-model="form.withdraw_count[item.value]"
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
  import { computed, onMounted, ref } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { storeToRefs } from "pinia"
  import { useMemberLevelStore } from "@/stores/memberLevel"
  import { useStepper } from "@/hook/useStepper"
  import { useForm } from "@/hook/useForm"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { addMemberLevelSettings } from "@/api/memberLevel"
  import { getCurrencyList } from "@/api/common"
  import type * as Request from "@/api/request.type"

  const $q = useQuasar()
  const { t } = useI18n()
  const { nextPrevStep } = useStepper()
  const { convertValuesToNumber } = useForm()
  const memberLevelStore = useMemberLevelStore()
  const { memberLevelItem: form } = storeToRefs(memberLevelStore)

  const generalOptions = {
    min: 0,
    precision: "0",
    nullValue: "0"
  }

  const currencies = ref<CURRENCY_TYPE.Enums[]>([])
  const currencyList = computed(() =>
    currencies.value.map((e) => {
      const currencyId = CURRENCY_TYPE.Enums[e] as any as CURRENCY_TYPE.Enums
      const label = t(CURRENCY_TYPE.I18nKeys[currencyId])
      const value = e
      return {
        label,
        value
      }
    })
  )

  async function onSubmit() {
    // TODO: 先移除存取款方式，所以在step2 call api
    const withdrawCount = convertValuesToNumber(form.value.withdraw_count)
    currencyList.value.forEach((currency) => {
      const key = currency.value
      form.value.promotion_valid_bet[key] = parseFloat(form.value.promotion_valid_bet[key] as string)
      form.value.promotion_bonus[key] = parseFloat(form.value.promotion_bonus[key] as string)
      form.value.promotion_birthday_bonus[key] = parseFloat(form.value.promotion_birthday_bonus[key] as string)
      form.value.promotion_deposit[key] = parseFloat(form.value.promotion_deposit[key] as string)
      form.value.total_withdraw_limit[key] = parseFloat(form.value.total_withdraw_limit[key] as string)
      form.value.withdraw_count[key] = parseFloat(form.value.withdraw_count[key] as string)
    })

    const payload: Request.AddMemberLevel = {
      img: form.value.img,
      lang: form.value.lang,
      promotion_valid_bet: form.value.promotion_valid_bet,
      promotion_bonus: form.value.promotion_bonus,
      promotion_birthday_bonus: form.value.promotion_birthday_bonus,
      promotion_deposit: form.value.promotion_deposit,
      single_withdraw_limit: form.value.single_withdraw_limit,
      total_withdraw_limit: form.value.total_withdraw_limit,
      withdraw_count: withdrawCount,
      deposit_method: form.value.deposit_method,
      withdraw_method: form.value.withdraw_method,
      remark: form.value.remark
    }
    const { code, msg } = await addMemberLevelSettings(payload)
    if (code === 0) {
      nextPrevStep(true)
    } else {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
    }
  }

  onMounted(async () => {
    const { data } = await getCurrencyList()
    if (!data || !Object.keys(data).length) {
      currencies.value = []
      return
    }
    const currencyList = Object.keys(data) as any as CURRENCY_TYPE.Enums[]
    await memberLevelStore.initCurrencyValue(currencyList)
    currencies.value = currencyList
  })
</script>
