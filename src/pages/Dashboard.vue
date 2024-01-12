<template>
  <div class="q-pa-md">
    <q-card class="q-mb-md col-12">
      <q-card-section class="q-pb-none">
        <div class="text-h5 text-grey-8 text-bold">{{ $t("reward_type.today_bet_details") }}</div>
      </q-card-section>

      <!-- 投注詳情統計 -->
      <q-card-section class="q-pa-md">
        <div class="row q-col-gutter-md">
          <div v-for="(statistics, key) in statisticsData" :key="key" class="col-3 col-xs-6 col-md-3 statisticsWrapper">
            <q-card round class="no-shadow main-radius" :class="`bg-${statistics.bgColor}`">
              <q-card-section>
                <q-img class="q-mb-sm" :src="useGetImg(statistics.icon)" width="1.875rem" ratio="1" />
                <div class="text-subtitle2 text-bold">{{ $t(statistics.label || "common.unknow") }}</div>
                <div class="text-h6 row" :class="`text-${statistics.color}`">
                  {{ statistics.quota >= 0 ? "+" : "-" }}$
                  <span v-number-animation>
                    {{ moneyFormat(statistics.quota) }}
                  </span>
                  <div class="spacer"></div>
                  <div class="q-px-xs percentageWrapper">
                    {{ statistics.percentage >= 0 ? "+" : "" }}
                    <span v-number-animation>{{ moneyFormat(statistics.percentage) }}</span>
                    %
                  </div>
                </div>
              </q-card-section>
            </q-card>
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

    <!-- 排行榜 -->
    <div class="row q-col-gutter-md">
      <div v-for="(item, key) in rankBoardList" :key="key" class="col-12 col-md-6">
        <q-card>
          <q-card-section class="q-pb-none">
            <div class="text-h5 text-grey-8 text-bold row">
              {{ $t(rankBoardData[item].label || "common.unknow") }}
              <div class="spacer"></div>
              <q-btn outline color="success" :loading="exportLoading.loading === item" @click="onExport(item)">
                {{ $t("btn.export") }}
                <q-icon class="q-ml-sm" size="xs" name="ios_share" />
              </q-btn>
            </div>
          </q-card-section>

          <q-card-section class="q-pa-md">
            <q-table
              flat
              hide-pagination
              :rows-per-page-options="[0]"
              :rows="rankBoardData[item].list"
              :columns="tableColumn"
              row-key="id"
              table-header-class="bg-success"
            >
              <template #body="props">
                <q-tr>
                  <!-- 站點 -->
                  <q-td key="siteName" :props="props">
                    {{ props.row.siteName }}
                  </q-td>

                  <!-- 瀏覽數 -->
                  <q-td key="viewer" :props="props">
                    {{ moneyFormat(props.row.viewer) }}
                  </q-td>

                  <!-- 登入數 -->
                  <q-td key="login" :props="props">
                    {{ moneyFormat(props.row.login) }}
                  </q-td>

                  <!-- 下注人數 -->
                  <q-td key="betting" :props="props">
                    {{ moneyFormat(props.row.betting) }}
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed, defineAsyncComponent, onMounted, onBeforeUnmount } from "vue"
  import { useI18n } from "vue-i18n"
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
  import { QTableProps } from "quasar"

  import { useCommon } from "@/hook/useCommon"

  const { t } = useI18n()
  const { moneyFormat, generateRandom: generateRandomNumber } = useCommon()

  enum ChartColumn {
    Betting = "betting",
    Winloss = "winloss",
    Trend = "trend"
  }

  const useGetImg = (path: string) => {
    const result = new URL(path, import.meta.url).href
    return result
  }

  enum Statistics {
    TodayBetting = "today_betting",
    TodayWinloss = "today_winloss",
    YesterdayBetting = "yesterday_betting",
    YesterdayWinloss = "yesterday_winloss"
  }

  const statisticsData = reactive<{
    [key: string]: {
      label: string
      icon: string
      color: string
      bgColor: string
      quota: number
      percentage: number
    }
  }>({
    [Statistics.TodayBetting]: {
      label: "statistics_label.today_betting",
      icon: "/src/assets/images/common/icon-card-bet.svg",
      bgColor: "pink",
      color: "deep-pink",
      quota: 168512123,
      percentage: 112.5
    },
    [Statistics.TodayWinloss]: {
      label: "statistics_label.today_winloss",
      icon: "/src/assets/images/common/icon-card-profit-and-loss.svg",
      bgColor: "green-2",
      color: "green-8",
      quota: 8512123,
      percentage: 112.5
    },
    [Statistics.YesterdayBetting]: {
      label: "statistics_label.yesterday_betting",
      icon: "/src/assets/images/common/icon-card-yesterday-bet.svg",
      bgColor: "deep-purple-2",
      color: "deep-purple-6",
      quota: 12123,
      percentage: -2.5
    },
    [Statistics.YesterdayWinloss]: {
      label: "statistics_label.yesterday_winloss",
      icon: "/src/assets/images/common/icon-card-yesterday-profit-and-loss.svg",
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

  onMounted(() => {
    chart = echarts.init(chartRef.value)

    // call api 取得圖表資料
    chartData.list = [
      {
        date: "2023-08-01",
        betting: 13111111,
        winloss: 7111111,
        trend: 2
      },
      {
        date: "2023-09-01",
        betting: 16112095,
        winloss: 8125499,
        trend: 2.2
      },
      {
        date: "2023-10-01",
        betting: 14298572,
        winloss: 6102957,
        trend: 3.3
      },
      {
        date: "2023-11-01",
        betting: 20178511,
        winloss: 11001258,
        trend: 4.5
      },
      {
        date: "2023-12-01",
        betting: 20154829,
        winloss: 11560982,
        trend: 6.3
      },
      {
        date: "2024-01-01",
        betting: 23098127,
        winloss: 13578923,
        trend: 10.2
      },
      {
        date: "2024-02-01",
        betting: 25185029,
        winloss: 16098247,
        trend: 20.3
      }
    ]

    resetChartOptions()
    genDataToChartOptions()
    chart.setOption(chartOptions)

    window.addEventListener("resize", resizeHandler)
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

  enum RankEnum {
    Traffic = "traffic",
    Deposit = "deposit",
    Betting = "betting"
  }
  const rankBoardList: RankEnum[] = [RankEnum.Traffic, RankEnum.Deposit, RankEnum.Betting]
  const rankBoardData = reactive({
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
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        }
      ]
    },
    [RankEnum.Deposit]: {
      label: "reward_type.today_deposit_ranking",
      list: [
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        }
      ]
    },
    [RankEnum.Betting]: {
      label: "reward_type.today_bet_ranking",
      list: [
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        },
        {
          siteName: "澳門銀河娛樂城",
          viewer: 98870,
          login: 88870,
          betting: 88870
        }
      ]
    }
  })

  const tableColumn: QTableProps["columns"] = [
    {
      name: "siteName",
      label: t("table_header.site"),
      field: "siteName",
      sortable: false,
      align: "center"
    },
    {
      name: "viewer",
      label: t("table_header.browse_quantity"),
      field: "viewer",
      sortable: false,
      align: "center"
    },
    {
      name: "login",
      label: t("table_header.login_quantity"),
      field: "login",
      sortable: false,
      align: "center"
    },
    {
      name: "betting",
      label: t("table_header.bet_quantity"),
      field: "betting",
      sortable: false,
      align: "center"
    }
  ]

  const exportLoading = reactive<{
    loading?: RankEnum
  }>({})
  function onExport(type: RankEnum) {
    console.log(type)
    exportLoading.loading = type

    setTimeout(() => {
      exportLoading.loading = undefined
    }, generateRandomNumber(500, 2000))
  }
</script>

<style lang="scss" scoped>
  .statisticsWrapper {
    max-width: 18.75rem;

    .percentageWrapper {
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50em;
    }
  }
</style>
