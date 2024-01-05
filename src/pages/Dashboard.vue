<template>
  <q-page class="q-pa-md">
    <card-social icon_position="left" />

    <card-charts />

    <!-- <div class="row q-col-gutter-sm  q-py-sm">
      <tab-social/>
      <card-with-image/>
    </div> -->

    <div class="q-pb-sm">
      <table-visits :title="t('table_header.today_traffic_ranking')" :columns="columns1" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('table_header.today_deposit_ranking')" :columns="columns2" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('table_header.today_bet_ranking')" :columns="columns3" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('table_header.today_bet_ranking')" :columns="columns4" />
    </div>
  </q-page>
</template>

<script lang="ts">
  import { defineComponent, defineAsyncComponent, computed } from "vue"
  import { useI18n } from "vue-i18n"

  export default defineComponent({
    name: "PageIndex",
    components: {
      CardSocial: defineAsyncComponent(() => import("components/cards/CardSocial.vue")),
      CardCharts: defineAsyncComponent(() => import("components/cards/CardCharts.vue")),
      // TabSocial: defineAsyncComponent(() =>
      //   import('components/tabs/TabSocial.vue')
      // ),
      // CardWithImage: defineAsyncComponent(() =>
      //   import('components/cards/CardWithImage.vue')
      // ),
      // CardTimeLine: defineAsyncComponent(() =>
      //   import('components/cards/CardTimeLine.vue')
      // ),
      // TodoList: defineAsyncComponent(() =>
      //   import('components/list/TodoList.vue')
      // ),
      TableVisits: defineAsyncComponent(() => import("components/tables/TableVisits.vue"))
    },
    setup() {
      const { t } = useI18n()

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
      return {
        mode: "list",
        columns1,
        columns2,
        columns3,
        columns4,
        t
      }
    }
  })
</script>
