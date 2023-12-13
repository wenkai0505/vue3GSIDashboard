<template>
  <q-page class="q-pa-sm">
    <card-social icon_position="left" />

    <card-charts />

    <!-- <div class="row q-col-gutter-sm  q-py-sm">
      <tab-social/>
      <card-with-image/>
    </div> -->

    <div class="q-pb-sm">
      <table-visits :title="t('menu.today_traffic_ranking')" :columns="columns1" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('menu.today_deposit_ranking')" :columns="columns2" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('menu.today_bet_ranking')" :columns="columns3" />
    </div>
    <div class="q-pb-sm">
      <table-visits :title="t('menu.today_bet_ranking')" :columns="columns4" />
    </div>
  </q-page>
</template>

<script lang="ts">
import { defineComponent, defineAsyncComponent, ref } from 'vue';
import { useI18n } from 'vue-i18n';

export default defineComponent({
  name: 'PageIndex',
  components: {
    CardSocial: defineAsyncComponent(
      () => import('components/cards/CardSocial.vue')
    ),
    CardCharts: defineAsyncComponent(
      () => import('components/cards/CardCharts.vue')
    ),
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
    TableVisits: defineAsyncComponent(
      () => import('components/tables/TableVisits.vue')
    ),
  },
  setup() {
    const { t } = useI18n();

    let columns1: any = ref([
      {
        name: 'id',
        align: 'left',
        label: '站點',
        field: 'id',
        sortable: true,
      },
      {
        name: 'user_name',
        align: 'left',
        label: '瀏覽數',
        field: 'user_name',
        sortable: true,
      },
      {
        name: 'desc',
        required: true,
        label: '登入數',
        align: 'left',
        field: (row: any) => row.name,
        sortable: true,
      },
      {
        name: 'date',
        align: 'left',
        label: '下注人數',
        field: 'date',
        sortable: true,
      },
    ]);
    let columns2: any = ref([
      {
        name: 'id',
        align: 'left',
        label: '站點',
        field: 'id',
        sortable: true,
      },
      {
        name: 'user_name',
        align: 'left',
        label: '存款',
        field: 'user_name',
        sortable: true,
      },
      {
        name: 'desc',
        required: true,
        label: '淨出入',
        align: 'left',
        field: (row: any) => row.name,
        sortable: true,
      },
    ]);
    let columns3: any = ref([
      {
        name: 'id',
        align: 'left',
        label: '站點',
        field: 'id',
        sortable: true,
      },
      {
        name: 'user_name',
        align: 'left',
        label: '投注金額',
        field: 'user_name',
        sortable: true,
      },
      {
        name: 'desc',
        required: true,
        label: '盈虧',
        align: 'left',
        field: (row: any) => row.name,
        sortable: true,
      },
    ]);
    let columns4: any = ref([
      {
        name: 'id',
        align: 'left',
        label: '產品',
        field: 'id',
        sortable: true,
      },
      {
        name: 'user_name',
        align: 'left',
        label: '投注人數',
        field: 'user_name',
        sortable: true,
      },
      {
        name: 'desc',
        required: true,
        label: '有效投注',
        align: 'left',
        field: (row: any) => row.name,
        sortable: true,
      },
      {
        name: 'date',
        align: 'left',
        label: '盈虧',
        field: 'date',
        sortable: true,
      },
    ]);
    return {
      mode: 'list',
      columns1,
      columns2,
      columns3,
      columns4,
      t,
    };
  },
});
</script>
