<template>
  <div class="row q-col-gutter-md">
    <!-- 渠道 -->
    <div class="col-12">
      <q-select
        v-model="form.reward[0].free_round_setting[0].channel_code"
        :options="channelList"
        emit-value
        map-options
        :label="`* ${$t('edit_form.gateway')}`"
        outlined
        :loading="channelLoading"
      />
    </div>

    <!-- 幣別 -->
    <div class="col-4">
      <q-select
        v-if="currencyList.length"
        v-model="form.reward[0].free_round_setting[0].currency_id"
        :options="currencyList"
        emit-value
        :label="`* ${$t('common.currency')}`"
        map-options
        outlined
        @update:model-value="onCurrencyChange"
      />
    </div>

    <!-- 投注門檻 -->
    <div class="col-8">
      <q-input
        v-model.trim="form.reward[0].condition"
        type="number"
        class=""
        outlined
        :min="1"
        :label="`* ${$t('common.betting_threshold')}`"
        @keydown="onRoundsKeydown"
      />
    </div>

    <!-- 產品 -->
    <div class="col-12">
      <q-select
        v-model="form.reward[0].free_round_setting[0].product_code"
        :options="productList"
        emit-value
        :label="`* ${$t('table_header.product')}`"
        map-options
        outlined
        :loading="productLoading"
        @update:model-value="onProductChange"
      />
    </div>

    <!-- 遊戲 -->
    <div class="col-12">
      <q-select
        v-model="form.reward[0].free_round_setting[0].game_code"
        :options="gameList"
        emit-value
        :label="`* ${$t('table_header.game')}`"
        map-options
        outlined
        :loading="gameLoading"
        @update:model-value="onGameChange"
      />
    </div>

    <!-- 投注額度 -->
    <div class="col-12">
      <q-select
        v-model="form.reward[0].free_round_setting[0].bet_per_line"
        :options="betPerLineList"
        emit-value
        :label="`* ${$t('query_params.betting_amount_per_line')}`"
        map-options
        outlined
        :loading="betPerLineLoading"
        :disable="
          !form.reward[0].free_round_setting[0].currency_id ||
          !form.reward[0].free_round_setting[0].product_code ||
          !form.reward[0].free_round_setting[0].game_code
        "
      />
    </div>

    <!-- 開始時間 -->
    <div class="col-12">
      <DateTimePickerSingle
        :date-time-model="beginDateObject"
        class="edit-input"
        :label="`* ${$t('query_params.start_time')}`"
        :with-outlined="true"
        :with-borderless="false"
        :useTimePicker="true"
        :on-update-date-time="(value:any) => onDateChange(value,'begin_date')"
      />
    </div>

    <!-- 結束時間 -->
    <div class="col-12">
      <DateTimePickerSingle
        :date-time-model="endDateObject"
        class="edit-input"
        :label="`* ${$t('query_params.end_time')}`"
        :with-outlined="true"
        :with-borderless="false"
        :useTimePicker="true"
        :on-update-date-time="(value:any) => onDateChange(value,'end_date')"
      />
    </div>

    <!-- 次數 -->
    <div class="col-12">
      <q-input
        v-model.trim="form.reward[0].free_round_setting[0].rounds"
        type="number"
        class=""
        outlined
        :min="1"
        :label="`* ${$t('table_header.given_time')}`"
        @keydown="onRoundsKeydown"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { usePromotionStore } from "@/stores/promotionStore"
  import { computed, onMounted, reactive, ref, watch } from "vue"
  import { storeToRefs } from "pinia"
  import { EVENT_TYPE, CURRENCY_TYPE, PROMOTION_REWARD_TYPE } from "@/utils/constants"
  import { getCurrencyList } from "@/api/common"
  import { getFreeRoundChannelCode, getFreeRoundProduct, getFreeRoundGamesBetScales } from "@/api/freeRound"
  import { getMemberQuotaMemberSearch } from "@/api/member"
  import type * as Request from "@/api/request.type"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import DateTimePickerSingle from "@/components/query/dateTimePickerSingle.vue"

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)
  if (!form.value.reward[0]?.free_round_setting?.length) {
    form.value.reward[0].free_round_setting = []
    form.value.reward[0].free_round_setting[0] = {
      begin_date: 0,
      end_date: 0,
      bet_per_line: "",
      channel_code: "",
      currency_id: 0,
      game_code: "",
      integration_id: 0,
      product_code: 0,
      rounds: 0,
      remark: ""
    }
  }

  console.log("form", form.value)
  const $q = useQuasar()
  const { t } = useI18n()

  // 计算属性来处理日期格式转换
  const beginDateObject = computed(() => {
    if (!form.value.reward[0].free_round_setting[0]?.begin_date) {
      return { from: "", fromHms: "", dateTime: "" }
    }
    const date = new Date(form.value.reward[0].free_round_setting[0].begin_date * 1000)
    const from = date.toISOString().split("T")[0]
    const fromHms = date.toTimeString().split(" ")[0]
    return { from, fromHms, dateTime: `${from} ${fromHms}` }
  })

  const endDateObject = computed(() => {
    if (!form.value.reward[0].free_round_setting[0]?.end_date) {
      return { from: "", fromHms: "", dateTime: "" }
    }
    const date = new Date(form.value.reward[0].free_round_setting[0].end_date * 1000)
    const from = date.toISOString().split("T")[0]
    const fromHms = date.toTimeString().split(" ")[0]
    return { from, fromHms, dateTime: `${from} ${fromHms}` }
  })

  const productLoading = ref(false)
  const gameLoading = ref(false)
  const betPerLineLoading = ref(false)
  const channelLoading = ref(false)

  const productList = ref<{ label: string; value: number }[]>([
    {
      label: "",
      value: 0
    }
  ])
  const gameList = ref<{ label: string; value: string }[]>([
    {
      label: "",
      value: ""
    }
  ])
  const betPerLineList = ref<{ label: string; value: number }[]>([])
  const currencyList = ref<{ label: string; value: number }[]>([])
  const channelList = ref<{ label: string; value: { integration_id: number; channel_code: string } }[]>([])
  const accountOption = ref<{ label: string; value: number }[]>([])

  let productData: any = null

  onMounted(async () => {
    await getCurrencyDropdown()
    await getChannelDropdown()
  })

  const getCurrencyDropdown = async () => {
    const { data: currencyData } = await getCurrencyList()
    currencyList.value = Object.keys(currencyData).map((key) => ({
      value: currencyData[key] as number,
      label: t((CURRENCY_TYPE.I18nKeys as any)[currencyData[key] as keyof typeof CURRENCY_TYPE.I18nKeys] ?? key)
    }))
  }

  const getChannelDropdown = async () => {
    channelLoading.value = true
    try {
      const { data: channelData } = await getFreeRoundChannelCode(1)
      channelList.value = (channelData as any).map((item: { integration_id: number; channel_code: string }) => ({
        value: { integration_id: item.integration_id, channel_code: item.channel_code },
        label: item.channel_code
      }))
    } catch (error) {
      console.error("获取渠道列表失败:", error)
    } finally {
      channelLoading.value = false
    }
  }

  function onDateChange(value: { from: string; fromHms: string }, key: "begin_date" | "end_date") {
    // 将日期时间字符串转换为 Unix 时间戳
    const dateTimeString = `${value.from} ${value.fromHms}`
    const timestamp = Math.floor(new Date(dateTimeString).getTime() / 1000)
    form.value.reward[0].free_round_setting[0][key] = timestamp
    console.log(dateTimeString, timestamp)
  }

  const onCurrencyChange = async (currencyId: number) => {
    // 重置产品和游戏选择
    form.value.reward[0].free_round_setting[0].product_code = 0
    form.value.reward[0].free_round_setting[0].game_code = ""
    form.value.reward[0].free_round_setting[0].bet_per_line = ""
    productList.value = [
      {
        label: "",
        value: 0
      }
    ]
    gameList.value = [
      {
        label: "",
        value: ""
      }
    ]
    betPerLineList.value = []
    productData = null

    if (currencyId) {
      productLoading.value = true
      try {
        const response = await getFreeRoundProduct(currencyId)
        if (response?.data) {
          productData = response.data
          productList.value = response.data.products.map((item: any) => ({
            label: item.product_name,
            value: item.product_code
          }))
        }
      } catch (error) {
        console.error("获取产品列表失败:", error)
      } finally {
        productLoading.value = false
      }
    }
  }

  const onProductChange = async (productCode: number) => {
    // 重置游戏和投注额度选择
    form.value.reward[0].free_round_setting[0].game_code = ""
    form.value.reward[0].free_round_setting[0].bet_per_line = ""
    gameList.value = []
    betPerLineList.value = []

    if (productCode && productData) {
      gameLoading.value = true
      try {
        const selectedProduct = productData.products.find((item: any) => item.product_code === productCode)
        if (selectedProduct?.game_list) {
          gameList.value = selectedProduct.game_list.map((item: any) => ({
            label: item.game_name,
            value: item.game_code
          }))
        }
      } catch (error) {
        console.error("获取游戏列表失败:", error)
      } finally {
        gameLoading.value = false
      }
    }
  }

  const onGameChange = async (gameCode: string) => {
    // 重置投注额度选择
    form.value.reward[0].free_round_setting[0].bet_per_line = ""
    betPerLineList.value = []
    console.log("gameCode", gameCode)
    console.log(
      "form.value.reward[0].free_round_setting.currency_id",
      form.value.reward[0].free_round_setting[0].currency_id
    )
    console.log(
      "form.value.reward[0].free_round_setting.product_code",
      form.value.reward[0].free_round_setting[0].product_code
    )

    if (
      gameCode &&
      form.value.reward[0].free_round_setting[0].currency_id &&
      form.value.reward[0].free_round_setting[0].product_code
    ) {
      betPerLineLoading.value = true
      try {
        const response = await getFreeRoundGamesBetScales({
          currency_id: form.value.reward[0].free_round_setting[0].currency_id,
          product_code: form.value.reward[0].free_round_setting[0].product_code,
          game_code: gameCode
        })
        console.log("response", response?.data?.betPerLineScales)
        if (response?.data?.betPerLineScales) {
          betPerLineList.value = response.data.betPerLineScales.map((item: any) => ({
            label: item.toString(),
            value: item
          }))
        }
      } catch (error) {
        console.error("获取投注额度列表失败:", error)
      } finally {
        betPerLineLoading.value = false
      }
    }
  }

  function onRoundsKeydown(event: KeyboardEvent) {
    // 禁止输入负号和点号
    if (event.key === "-" || event.key === ".") {
      event.preventDefault()
      return false
    }

    // 只允许数字和功能键
    const allowedKeys = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "Backspace",
      "Delete",
      "Tab",
      "Enter",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ]

    if (!allowedKeys.includes(event.key)) {
      event.preventDefault()
      return false
    }
  }

  console.log(currencyList.value)
  console.log(channelList.value)
</script>

<style lang="scss" scoped></style>
