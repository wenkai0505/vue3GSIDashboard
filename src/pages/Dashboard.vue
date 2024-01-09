<template>
  <div class="q-pa-md">
    <q-card v-if="false" class="q-mb-md">
      <q-card-section>
        <div class="text-h5 text-grey-8 text-bold">今日投注詳情</div>
      </q-card-section>
      <q-card-section class="q-pa-md">
        <div class="row q-col-gutter-md">
          <div class="col-3 statisticsWrapper" v-for="statistics in statisticsData">
            <q-card round class="no-shadow main-radius" :class="`bg-${statistics.bgColor}`">
              <q-card-section>
                <q-img class="q-mb-sm" :src="useGetImg(statistics.icon)" width="1.875rem" ratio="1" />
                <div class="text-subtitle2 text-bold">{{ $t(statistics.label || "common.unknow") }}</div>
                <div class="text-h6" :class="`text-${statistics.color}`">
                  {{ statistics.quota >= 0 ? "+" : "-" }}${{ moneyFormat(statistics.quota) }}
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </q-card-section>
      <q-separator />
      <q-card-actions align="left">
        <q-btn label="Go Somewhere" class="text-capitalize q-ma-sm" color="indigo-7" />
      </q-card-actions>
    </q-card>

    <card-social icon_position="left" />

    <card-charts />

    <!-- <div class="row q-col-gutter-sm  q-py-sm">
      <tab-social/>
      <card-with-image/>
    </div> -->

    <div class="q-pb-sm">
      <table-visits :title="t('reward_type.today_traffic_ranking')" :columns="columns1" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('reward_type.today_deposit_ranking')" :columns="columns2" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('reward_type.today_bet_ranking')" :columns="columns3" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('reward_type.today_bet_ranking')" :columns="columns4" />
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, computed, defineAsyncComponent } from "vue"
  import { useI18n } from "vue-i18n"
  import { useCommon } from "@/hook/useCommon"

  const CardSocial = defineAsyncComponent(() => import("components/cards/CardSocial.vue"))
  const CardCharts = defineAsyncComponent(() => import("components/cards/CardCharts.vue"))
  const TableVisits = defineAsyncComponent(() => import("components/tables/TableVisits.vue"))

  const { t } = useI18n()
  const { moneyFormat } = useCommon()

  const mode = "list"

  let columns1: any = computed(() => [
    {
      name: "id",
      align: "left",
      label: t("table_header.site"),
      field: "id",
      sortable: true
    },
    {
      name: "user_name",
      align: "left",
      label: t("table_header.browse_quantity"),
      field: "user_name",
      sortable: true
    },
    {
      name: "desc",
      required: true,
      label: t("table_header.login_quantity"),
      align: "left",
      field: (row: any) => row.name,
      sortable: true
    },
    {
      name: "date",
      align: "left",
      label: t("table_header.bet_quantity"),
      field: "date",
      sortable: true
    }
  ])
  let columns2: any = computed(() => [
    {
      name: "id",
      align: "left",
      label: t("table_header.site"),
      field: "id",
      sortable: true
    },
    {
      name: "user_name",
      align: "left",
      label: t("table_header.deposit"),
      field: "user_name",
      sortable: true
    },
    {
      name: "desc",
      required: true,
      label: t("table_header.deposit"),
      align: "left",
      field: (row: any) => row.name,
      sortable: true
    }
  ])
  let columns3: any = computed(() => [
    {
      name: "id",
      align: "left",
      label: t("table_header.site"),
      field: "id",
      sortable: true
    },
    {
      name: "user_name",
      align: "left",
      label: t("table_header.bet_amount"),
      field: "user_name",
      sortable: true
    },
    {
      name: "desc",
      required: true,
      label: t("table_header.winlose"),
      align: "left",
      field: (row: any) => row.name,
      sortable: true
    }
  ])
  let columns4: any = computed(() => [
    {
      name: "id",
      align: "left",
      label: t("table_header.product"),
      field: "id",
      sortable: true
    },
    {
      name: "user_name",
      align: "left",
      label: t("table_header.bettors_quantity"),
      field: "user_name",
      sortable: true
    },
    {
      name: "desc",
      required: true,
      label: t("table_header.valid_bet"),
      align: "left",
      field: (row: any) => row.name,
      sortable: true
    },
    {
      name: "date",
      align: "left",
      label: t("table_header.winlose"),
      field: "date",
      sortable: true
    }
  ])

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
</script>

<style lang="scss" scoped>
  .statisticsWrapper {
    max-width: 15.0625rem;
  }
</style>
