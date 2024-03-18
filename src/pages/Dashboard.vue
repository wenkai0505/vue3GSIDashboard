<template>
  <div class="q-pa-md">
    <q-card class="q-mb-md col-12">
      <q-card-section class="q-pb-none">
        <div class="text-h5 text-grey-8 text-bold row">
          {{ $t("reward_type.today_bet_details") }}
          <q-space />
          <q-select
            v-model="statisticsCurrency"
            :options="dropdownData.currencyList"
            outlined
            dense
            emit-value
            map-options
            color="primary"
            style="min-width: 4.6875rem"
            :option-label="(item) => (item && item.label ? $t(`currency.${item.label}`) : item.value)"
          />
        </div>
      </q-card-section>

      <!-- 投注詳情統計 -->
      <q-card-section class="q-pa-md">
        <div class="row q-col-gutter-md">
          <div v-for="(statistics, key) in statisticsData" :key="key" class="col-xs-12 col-sm-6 col-md-auto">
            <StatisticsBoard :datas="statistics" />
          </div>
        </div>
      </q-card-section>
      <q-card-section class="q-pa-md">
        <q-separator />
      </q-card-section>

      <!-- 圖表 e-chart -->
      <q-card-section class="q-pa-md">
        <div ref="chartRef" class="q-mt-md" :resizable="true" autoresize style="height: 450px"></div>
      </q-card-section>
    </q-card>

    <div class="row q-col-gutter-md">
      <div
        v-if="rankCompList.includes(RankEnum.TodayTraffic) || rankCompList.includes(RankEnum.TodayDepositWithdraw)"
        class="col-12 col-md-6"
      >
        <!-- 今日流量統計板 -->
        <q-card v-if="rankCompList.includes(RankEnum.TodayTraffic)" class="q-mb-md col-6">
          <q-card-section class="q-pb-none">
            <div class="text-h5 text-grey-8 text-bold row">
              {{ $t("reward_type.today_traffic") }}
              <q-space />
              <q-btn outline color="success" @click="onDetails(RankEnum.TodayTraffic)">
                {{ $t("btn.view_details") }}
                <q-icon class="q-ml-sm" size="xs" name="add" />
              </q-btn>
            </div>
          </q-card-section>
          <q-card-section class="q-pa-md">
            <div class="row q-col-gutter-md">
              <!-- 瀏覽人數 -->
              <div class="col-12 col-3 col-xs-6 col-md-4">
                <StatisticsBoard :datas="rankBoardData[STATISTICS.Enums.TodayViewer]" />
              </div>

              <!-- 登入人數 -->
              <div class="col-12 col-3 col-xs-6 col-md-4">
                <StatisticsBoard :datas="rankBoardData[STATISTICS.Enums.TodayLogin]" />
              </div>

              <!-- 下注人數 -->
              <div class="col-12 col-3 col-xs-6 col-md-4">
                <StatisticsBoard :datas="rankBoardData[STATISTICS.Enums.TodayBettingNumber]" />
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- 今日存提款統計板 -->
        <q-card v-if="rankCompList.includes(RankEnum.TodayDepositWithdraw)" class="q-mb-md col-6">
          <q-card-section class="q-pb-none">
            <div class="text-h5 text-grey-8 text-bold row">
              {{ $t("reward_type.today_deposit_withdraw") }}
              <q-space />
              <q-btn outline color="success" @click="onDetails(RankEnum.TodayDepositWithdraw)">
                {{ $t("btn.view_details") }}
                <q-icon class="q-ml-sm" size="xs" name="add" />
              </q-btn>
            </div>
          </q-card-section>
          <q-card-section class="q-pa-md">
            <div class="row q-col-gutter-md">
              <!-- 存款 -->
              <div class="col-12 col-3 col-xs-6 col-md-4">
                <StatisticsBoard :datas="rankBoardData[STATISTICS.Enums.TodayDeposit]" />
              </div>

              <!-- 提款 -->
              <div class="col-12 col-3 col-xs-6 col-md-4">
                <StatisticsBoard :datas="rankBoardData[STATISTICS.Enums.TodayWithdraw]" />
              </div>

              <!-- 淨出入 -->
              <div class="col-12 col-3 col-xs-6 col-md-4">
                <StatisticsBoard :datas="rankBoardData[STATISTICS.Enums.TodayWinlose]" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- 排行榜 -->
      <!-- 今日熱門供應商 -->
      <div v-if="rankCompList.includes(RankEnum.Supplier)" class="col-12 col-md-6">
        <Supplier :datas="rankTableData[RankEnum.Supplier]" />
      </div>

      <!-- 今日流量排行 -->
      <div v-if="rankCompList.includes(RankEnum.Traffic)" class="col-12 col-md-6">
        <Traffic :datas="rankTableData[RankEnum.Traffic]" />
      </div>

      <!-- 今日存款排行 -->
      <div v-if="rankCompList.includes(RankEnum.Deposit)" class="col-12 col-md-6">
        <Deposit :datas="rankTableData[RankEnum.Deposit]" />
      </div>

      <!-- 今日投注排行 -->
      <div v-if="rankCompList.includes(RankEnum.Betting)" class="col-12 col-md-6">
        <Betting :datas="rankTableData[RankEnum.Betting]" />
      </div>

      <!-- 今日熱門產品排行 -->
      <div v-if="rankCompList.includes(RankEnum.Product)" class="col-12 col-md-6">
        <Product :datas="rankTableData[RankEnum.Product]" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted, onBeforeUnmount, watch, watchEffect } from "vue"
  import * as echarts from "echarts/core"
  import { BarChart, LineChart } from "echarts/charts"
  import {
    TooltipComponent,
    GridComponent,
    DataZoomComponent,
    ToolboxComponent,
    LegendComponent
  } from "echarts/components"
  import { CanvasRenderer } from "echarts/renderers"

  import Supplier from "@/components/dashboard/Supplier.vue"
  import Traffic from "@/components/dashboard/Traffic.vue"
  import Deposit from "@/components/dashboard/Deposit.vue"
  import Betting from "@/components/dashboard/Betting.vue"
  import Product from "@/components/dashboard/Product.vue"
  import StatisticsBoard from "@/components/dashboard/StatisticsBoard.vue"
  import { useQueryStore } from "@/stores"
  import { getCurrencyList, getDashboard } from "@/api/common"
  import { STATISTICS } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useImage } from "@/hook/useImage"
  import { useRoute, useRouter } from "vue-router"
  import { useEnv, ENV_MODE_ENUM } from "src/hook/useEnv"

  const { moneyFormat } = useCommon()

  enum ChartColumn {
    Betting = "betting",
    Winloss = "winloss",
    Trend = "trend"
  }

  const { statisticsImg } = useImage()

  const statisticsData = reactive<{
    [key: string]: {
      label: string
      icon: STATISTICS.Enums
      color: string
      bgColor: string
      quota: number
      percentage: number
    }
  }>({
    [STATISTICS.Enums.TodayBetting]: {
      label: "statistics_label.today_betting",
      icon: STATISTICS.Enums.TodayBetting,
      bgColor: "pink",
      color: "deep-pink",
      quota: 168512123,
      percentage: 112.5
    },
    [STATISTICS.Enums.TodayWinloss]: {
      label: "statistics_label.today_winloss",
      icon: STATISTICS.Enums.TodayWinloss,
      bgColor: "green-2",
      color: "green-8",
      quota: 8512123,
      percentage: 112.5
    },
    [STATISTICS.Enums.YesterdayBetting]: {
      label: "statistics_label.yesterday_betting",
      icon: STATISTICS.Enums.YesterdayBetting,
      bgColor: "deep-purple-2",
      color: "deep-purple-6",
      quota: 12123,
      percentage: -2.5
    },
    [STATISTICS.Enums.YesterdayWinloss]: {
      label: "statistics_label.yesterday_winloss",
      icon: STATISTICS.Enums.YesterdayWinloss,
      bgColor: "teal-2",
      color: "teal-5",
      quota: 2123,
      percentage: 112.5
    }
  })

  const chartOptions = reactive({
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        crossStyle: {
          color: "#999"
        }
      }
    },
    toolbox: {
      show: true,
      orient: "horizontal",
      left: "center",
      top: "top",
      feature: {
        dataView: { show: false, readOnly: true },
        magicType: { show: false, type: ["line", "bar"] },
        restore: { show: true },
        saveAsImage: { show: true }
      }
    },
    legend: {
      data: [ChartColumn.Betting, ChartColumn.Winloss, ChartColumn.Trend]
    },
    xAxis: [
      {
        type: "category",
        data: [] as string[],
        axisPointer: {
          type: "shadow"
        }
      }
    ],
    yAxis: [
      {
        id: ChartColumn.Betting,
        type: "value",
        name: "總投注",
        nameTextStyle: {
          color: "#F32B57"
        },
        min: 0,
        max: 30000000,
        interval: 5000000,
        axisLabel: {
          formatter: "$ {value}"
        }
      },
      {
        id: ChartColumn.Winloss,
        type: "value",
        name: "盈虧 %",
        nameTextStyle: {
          color: "#17B039"
        },
        min: 0,
        max: 30,
        interval: 5,
        axisLabel: {
          formatter: "{value} %"
        }
      }
    ],
    series: [
      {
        id: ChartColumn.Betting,
        name: "投注",
        type: "bar",
        barWidth: "16",
        itemStyle: {
          borderRadius: [5, 5, 0, 0],
          color: "#F9567A"
        },
        tooltip: {
          valueFormatter: function (value: number) {
            return "$ " + value
          }
        },
        data: [] as number[]
      },
      {
        id: ChartColumn.Winloss,
        name: "盈虧",
        type: "bar",
        barWidth: "16",
        itemStyle: {
          borderRadius: [5, 5, 0, 0],
          color: "#22C55E"
        },
        tooltip: {
          valueFormatter: function (value: number) {
            return "$ " + value
          }
        },
        data: [] as number[]
      },
      {
        id: ChartColumn.Trend,
        name: "走勢",
        type: "line",
        yAxisIndex: 1,
        symbol: "emptyCircle",
        symbolSize: 10,
        barWidth: "16",
        itemStyle: {
          borderRadius: [5, 5, 0, 0],
          color: "#88A9FF",
          shadowColor: "rgba(0, 0, 0, 0.2)",
          shadowBlur: 3,
          shadowOffsetY: 1
        },
        tooltip: {
          valueFormatter: function (value: number) {
            return value + " %"
          }
        },
        data: [] as number[]
      }
    ]
  })

  const chartData = reactive<{
    list: {
      date: string
      betting: number
      winloss: number
      trend: number
    }[]
  }>({
    list: []
  })

  const chartRef = ref<HTMLDivElement>()
  let chart: echarts.ECharts | null = null
  echarts.use([
    BarChart,
    LineChart,
    TooltipComponent,
    GridComponent,
    DataZoomComponent,
    ToolboxComponent,
    LegendComponent,
    CanvasRenderer
  ])

  function resizeHandler() {
    chart?.resize()
  }

  const store = useQueryStore()

  const statisticsCurrency = ref<number>(0)
  let dropdownData = reactive<{
    currencyList: {
      label: string
      value: number
    }[]
  }>({
    currencyList: []
  })

  async function search() {
    if (!statisticsCurrency.value) {
      return
    }
    const { code, data } = await getDashboard({
      currency_id: statisticsCurrency.value,
      range: 30
    })

    if (code !== 0) {
      chartData.list.length = 0
      return
    }

    console.log(data)
    chartData.list = data.chart.map((item) => ({
      date: item.date,
      betting: parseInt(item.bet_amount),
      winloss: parseInt(item.profit),
      trend: parseInt(item.profit_rate)
    }))

    resetChartOptions()
    genDataToChartOptions()
    chart && chart.setOption(chartOptions)
    window.addEventListener("resize", resizeHandler)
  }

  watch(
    () => statisticsCurrency.value,
    (newValue) => {
      if (!newValue) {
        return
      }

      const location = {
        query: Object.assign({}, null, {
          currency_id: newValue
        })
      }

      router.push(location).then(async () => {
        search()
      })
    }
  )

  onMounted(async () => {
    chart = echarts.init(chartRef.value)

    // call api 取得圖表資料
    const { data: currencyData } = await getCurrencyList()

    if (!currencyData || !Object.keys(currencyData).length) {
      return
    }

    Object.keys(currencyData).forEach((item) => {
      dropdownData.currencyList.push({
        label: item,
        value: currencyData[item]
      })
    })

    if (dropdownData.currencyList && dropdownData.currencyList.length) {
      let { currency_id } = route.query
      if (currency_id && dropdownData.currencyList.some((item) => item.value === parseInt(currency_id as string))) {
        statisticsCurrency.value = parseInt(currency_id as string)
      } else {
        statisticsCurrency.value = dropdownData.currencyList[0].value
      }
    }

    // chartData.list = [
    //   {
    //     date: "2023-08-01",
    //     betting: 13111111,
    //     winloss: 7111111,
    //     trend: 2
    //   },
    //   {
    //     date: "2023-09-01",
    //     betting: 16112095,
    //     winloss: 8125499,
    //     trend: 2.2
    //   },
    //   {
    //     date: "2023-10-01",
    //     betting: 14298572,
    //     winloss: 6102957,
    //     trend: 3.3
    //   },
    //   {
    //     date: "2023-11-01",
    //     betting: 20178511,
    //     winloss: 11001258,
    //     trend: 4.5
    //   },
    //   {
    //     date: "2023-12-01",
    //     betting: 20154829,
    //     winloss: 11560982,
    //     trend: 6.3
    //   },
    //   {
    //     date: "2024-01-01",
    //     betting: 23098127,
    //     winloss: 13578923,
    //     trend: 10.2
    //   },
    //   {
    //     date: "2024-02-01",
    //     betting: 25185029,
    //     winloss: 16098247,
    //     trend: 20.3
    //   }
    // ]

    // resetChartOptions()
    // genDataToChartOptions()
    // chart.setOption(chartOptions)

    // window.addEventListener("resize", resizeHandler)
  })

  onBeforeUnmount(() => {
    window.removeEventListener("resize", resizeHandler)
    chart?.dispose()
  })

  // 重置資料
  function resetChartOptions() {
    const currentXAxisIndex = chartOptions.xAxis.findIndex((xAxisItem) => xAxisItem.type === "category")
    const currentSeriesBettingIndex = chartOptions.series.findIndex((seriesItem) => seriesItem.id === "betting")
    const currentSeriesWinlossIndex = chartOptions.series.findIndex((seriesItem) => seriesItem.id === "winloss")
    const currentSeriesTrendIndex = chartOptions.series.findIndex((seriesItem) => seriesItem.id === "trend")

    chartOptions.xAxis[currentXAxisIndex].data.length = 0
    chartOptions.series[currentSeriesBettingIndex].data.length = 0
    chartOptions.series[currentSeriesWinlossIndex].data.length = 0
    chartOptions.series[currentSeriesTrendIndex].data.length = 0
  }

  // 往echart塞入資料
  function genDataToChartOptions() {
    const currentXAxisIndex = chartOptions.xAxis.findIndex((xAxisItem) => xAxisItem.type === "category")
    const currentSeriesBettingIndex = chartOptions.series.findIndex((seriesItem) => seriesItem.id === "betting")
    const currentSeriesWinlossIndex = chartOptions.series.findIndex((seriesItem) => seriesItem.id === "winloss")
    const currentSeriesTrendIndex = chartOptions.series.findIndex((seriesItem) => seriesItem.id === "trend")

    // 塞資料
    chartData.list.forEach((item) => {
      chartOptions.xAxis[currentXAxisIndex].data.push(item.date)
      chartOptions.series[currentSeriesBettingIndex].data.push(item.betting)
      chartOptions.series[currentSeriesWinlossIndex].data.push(item.winloss)
      chartOptions.series[currentSeriesTrendIndex].data.push(item.trend)
    })
  }

  const { envData } = useEnv()
  const envMode = computed(() => envData().VITE_APP_MODE)

  const rankCompList = computed<RankEnum[]>(() => {
    switch (envMode.value) {
      case ENV_MODE_ENUM.ADMIN:
      case ENV_MODE_ENUM.GENERAL_AGENT:
        return [RankEnum.Traffic, RankEnum.Deposit, RankEnum.Betting, RankEnum.Product]
      default:
        return [RankEnum.TodayTraffic, RankEnum.TodayDepositWithdraw, RankEnum.Supplier]
    }
  })

  enum RankEnum {
    /** 流量排行 */
    Traffic = "traffic",

    /** 存款排行 */
    Deposit = "deposit",

    /** 投注排行 */
    Betting = "betting",

    /** 熱門產品排行 */
    Product = "product",

    /** 供應商排行 */
    Supplier = "supplier",

    /** 今日流量統計板 */
    TodayTraffic = "todayTraffic",

    /** 今日存提款統計板 */
    TodayDepositWithdraw = "todayDepositWithdraw"
  }
  const rankTableData = reactive({
    [RankEnum.Traffic]: {
      label: "reward_type.today_traffic_ranking",
      list: [
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "輝煌娛樂城",
          viewer: 88870,
          login: 78870,
          betting: 78870
        },
        {
          siteName: "亞博娛樂城",
          viewer: 78870,
          login: 68870,
          betting: 68870
        },
        {
          siteName: "米勒娛樂城",
          viewer: 68870,
          login: 58870,
          betting: 58870
        },
        {
          siteName: "新葡京娛樂城",
          viewer: 58870,
          login: 48870,
          betting: 48870
        },
        {
          siteName: "迪拜皇宮娛樂城",
          viewer: 48870,
          login: 38870,
          betting: 38870
        },
        {
          siteName: "九州娛樂城",
          viewer: 38870,
          login: 28870,
          betting: 28870
        },
        {
          siteName: "K8娛樂城",
          viewer: 28870,
          login: 18870,
          betting: 18870
        },
        {
          siteName: "必發娛樂城",
          viewer: 18870,
          login: 8870,
          betting: 8870
        },
        {
          siteName: "99彩票",
          viewer: 9870,
          login: 6870,
          betting: 6870
        }
      ]
    },
    [RankEnum.Deposit]: {
      label: "reward_type.today_deposit_ranking",
      list: [
        {
          siteName: "澳門銀河娛樂城",
          deposit: 98870,
          winlose: 88870
        },
        {
          siteName: "輝煌娛樂城",
          deposit: 88870,
          winlose: 78870
        },
        {
          siteName: "亞博娛樂城",
          deposit: 78870,
          winlose: 68870
        },
        {
          siteName: "米勒娛樂城",
          deposit: 68870,
          winlose: 58870
        },
        {
          siteName: "新葡京娛樂城",
          deposit: 58870,
          winlose: 48870
        },
        {
          siteName: "迪拜皇宮娛樂城",
          deposit: 48870,
          winlose: 38870
        },
        {
          siteName: "九州娛樂城",
          deposit: 38870,
          winlose: 28870
        },
        {
          siteName: "K8娛樂城",
          deposit: 28870,
          winlose: 18870
        },
        {
          siteName: "必發娛樂城",
          deposit: 18870,
          winlose: 8870
        },
        {
          siteName: "99彩票",
          deposit: 9870,
          winlose: 6870
        }
      ]
    },
    [RankEnum.Betting]: {
      label: "reward_type.today_bet_ranking",
      list: [
        {
          siteName: "澳門銀河娛樂城",
          betting: 98870,
          winlose: 88870
        },
        {
          siteName: "輝煌娛樂城",
          betting: 88870,
          winlose: 78870
        },
        {
          siteName: "亞博娛樂城",
          betting: 78870,
          winlose: 68870
        },
        {
          siteName: "米勒娛樂城",
          betting: 68870,
          winlose: 58870
        },
        {
          siteName: "新葡京娛樂城",
          betting: 58870,
          winlose: 48870
        },
        {
          siteName: "迪拜皇宮娛樂城",
          betting: 48870,
          winlose: 38870
        },
        {
          siteName: "九州娛樂城",
          betting: 38870,
          winlose: 28870
        },
        {
          siteName: "K8娛樂城",
          betting: 28870,
          winlose: 18870
        },
        {
          siteName: "必發娛樂城",
          betting: 18870,
          winlose: 8870
        },
        {
          siteName: "99彩票",
          betting: 9870,
          winlose: 6870
        }
      ]
    },
    [RankEnum.Product]: {
      label: "reward_type.today_hot_product",
      list: [
        {
          product: "WOW",
          bettingCount: 98870,
          validCount: 88870,
          winlose: 88870
        },
        {
          product: "AG",
          bettingCount: 88870,
          validCount: 78870,
          winlose: 78870
        },
        {
          product: "PT",
          bettingCount: 78870,
          validCount: 68870,
          winlose: 68870
        },
        {
          product: "PP",
          bettingCount: 68870,
          validCount: 58870,
          winlose: 58870
        },
        {
          product: "PG",
          bettingCount: 58870,
          validCount: 48870,
          winlose: 48870
        },
        {
          product: "BBIN",
          bettingCount: 48870,
          validCount: 38870,
          winlose: 38870
        },
        {
          product: "EVO",
          bettingCount: 38870,
          validCount: 28870,
          winlose: 28870
        },
        {
          product: "KY",
          bettingCount: 28870,
          validCount: 18870,
          winlose: 18870
        },
        {
          product: "LEG",
          bettingCount: 18870,
          validCount: 8870,
          winlose: 8870
        },
        {
          product: "BNG",
          bettingCount: 9870,
          validCount: 6870,
          winlose: 6870
        }
      ]
    },
    [RankEnum.Supplier]: {
      label: "reward_type.today_hot_supplier",
      list: [
        {
          supplier: "WOW",
          bettingCount: 98870,
          validCount: 88870,
          winlose: 88870
        },
        {
          supplier: "AG",
          bettingCount: 88870,
          validCount: 78870,
          winlose: 78870
        },
        {
          supplier: "PT",
          bettingCount: 78870,
          validCount: 68870,
          winlose: 68870
        },
        {
          supplier: "PP",
          bettingCount: 68870,
          validCount: 58870,
          winlose: 58870
        },
        {
          supplier: "PG",
          bettingCount: 58870,
          validCount: 48870,
          winlose: 48870
        },
        {
          supplier: "BBIN",
          bettingCount: 48870,
          validCount: 38870,
          winlose: 38870
        },
        {
          supplier: "EVO",
          bettingCount: 38870,
          validCount: 28870,
          winlose: 28870
        },
        {
          supplier: "KY",
          bettingCount: 28870,
          validCount: 18870,
          winlose: 18870
        },
        {
          supplier: "LEG",
          bettingCount: 18870,
          validCount: 8870,
          winlose: 8870
        },
        {
          supplier: "BNG",
          bettingCount: 9870,
          validCount: 6870,
          winlose: 6870
        }
      ]
    }
  })
  const rankBoardData = reactive({
    [STATISTICS.Enums.TodayViewer]: {
      label: "statistics_label.today_viewer",
      icon: STATISTICS.Enums.TodayViewer,
      bgColor: "deep-purple-2",
      color: "deep-purple-6",
      quota: 12123,
      percentage: -2.5
    },
    [STATISTICS.Enums.TodayLogin]: {
      label: "statistics_label.today_login",
      icon: STATISTICS.Enums.TodayLogin,
      bgColor: "green-2",
      color: "green-8",
      quota: 2123,
      percentage: 112.5
    },
    [STATISTICS.Enums.TodayBettingNumber]: {
      label: "statistics_label.betting_number",
      icon: STATISTICS.Enums.TodayBettingNumber,
      bgColor: "orange-2",
      color: "deep-orange-7",
      quota: 851123,
      percentage: 112.5
    },
    [STATISTICS.Enums.TodayDeposit]: {
      label: "statistics_label.deposit",
      icon: STATISTICS.Enums.TodayDeposit,
      bgColor: "deep-purple-2",
      color: "deep-purple-6",
      quota: 12123,
      percentage: -2.5
    },
    [STATISTICS.Enums.TodayWithdraw]: {
      label: "statistics_label.withdraw",
      icon: STATISTICS.Enums.TodayWithdraw,
      bgColor: "green-2",
      color: "green-8",
      quota: 2123,
      percentage: 112.5
    },
    [STATISTICS.Enums.TodayWinlose]: {
      label: "statistics_label.winlose",
      icon: STATISTICS.Enums.TodayWinlose,
      bgColor: "orange-2",
      color: "deep-orange-7",
      quota: 851213,
      percentage: 112.5
    }
  })

  const route = useRoute()
  const router = useRouter()

  function onDetails(type: RankEnum) {
    switch (type) {
      case RankEnum.TodayTraffic:
        router.push({
          name: "UserReport"
        })
        break
      case RankEnum.TodayDepositWithdraw:
        router.push({
          name: "CashReport"
        })
        break
    }
  }
</script>
