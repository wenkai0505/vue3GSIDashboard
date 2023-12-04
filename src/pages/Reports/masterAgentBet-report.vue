<template>
  <q-page class="q-pa-sm">
    <tables-basic v-if="tableData" :tableColumn="tableColumn" :loading="spinShow" :tableData="tableData">
      <div class="row">
        <div class="flex items-center q-pa-xs">
          <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.admin_account" :options="['All', 'Free', 'Paid']" label="總代" />
        </div>
        <div class="flex items-center q-pa-xs">
          <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.agent_account" :options="['All', 'Free', 'Paid']" label="代理" />
        </div>
        <div class="flex items-center q-pa-xs">
          <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.currency" :options="['CNY', 'USD', 'TNY']" label="幣別" />
        </div>
        <div class="flex items-center q-pa-xs">
          <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.productType" :options="['CNY', 'USD', 'TNY']" label="產品類型" />
        </div>
        <div class="flex items-center q-pa-xs">
          <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.product" :options="['Slot', 'Bbin', 'Cq9']" label="產品" />
        </div>
        <div class="flex items-center q-pa-xs">
          <q-input filled v-model="date" class="q-pr-sm">
            <template v-slot:prepend>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="searchFormInitData.date" mask="YYYY-MM-DD HH:mm">
                    <div class="row items-center justify-center">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>

            <template v-slot:append>
              <q-icon name="access_time" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-time v-model="date" mask="YYYY-MM-DD HH:mm" format24h>
                    <div class="row items-center justify-center">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-time>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
          至
          <q-input filled v-model="date" class="q-pl-sm">
            <template v-slot:prepend>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="searchFormInitData.date" mask="YYYY-MM-DD HH:mm">
                    <div class="row items-center justify-center">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>

            <template v-slot:append>
              <q-icon name="access_time" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-time v-model="date" mask="YYYY-MM-DD HH:mm" format24h>
                    <div class="row items-center justify-center">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-time>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>
        <div class="flex items-center q-pa-xs">
          <q-btn color="purple" @click="search(searchBaseData)">查詢</q-btn>
        </div>
      </div>
    </tables-basic>
    <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize" :totalSize="totalSize" />
  </q-page>
</template>

<script>
import {
  defineComponent,
  defineAsyncComponent,
  ref,
  watch,
  onMounted,
} from 'vue';
import { getCreditList } from '../../api/credit.ts';
import { useSearchCondition } from '../../hook/searchCondition';
import { useSearch } from '../../hook/useSearch';

export default defineComponent({
  name: 'masterAgentBetReport',
  components: {
    ListPagination: defineAsyncComponent(() =>
      import('components/paginations/ListPagination.vue')
    ),
    TablesBasic: defineAsyncComponent(() =>
      import('components/tables/TableBasic.vue')
    ),
  },
  setup() {
    let { spinShow, totalSize, search } = useSearch(getCreditList);
    // [說明] searchBaseData為全頁面都有的參數 ,  searchFormInitData 為該頁面多出來的搜尋條件(非共用)
    let { searchBaseData, addSearchCondition } = useSearchCondition();
    let searchFormInitData = ref({
      page: 1,
      pageSize: 10,
      depositId: '',
      productType: '',
      product: '',
      currency: '',
    });

    const tableData = [
      {
        master_agent_account: 'a168',
        master_agent_name: '168集團',
        currency: 'USD',
        bettor_quantity: '623',
        quantity: '1,623',
        jackpot_quantity: '105',
        bet_amount: '27,126,985.64',
        valid_bet: '24,774,521.54',
        agent_winlose: '2,352,464.10',
        agent_winlose_rate: '9.49%',
        event_prize: '0.00',
      },
      {
        master_agent_account: 'a168',
        master_agent_name: '168集團',
        currency: 'KVND',
        bettor_quantity: '623',
        quantity: '1,623',
        jackpot_quantity: '105',
        bet_amount: '27,126,985.64',
        valid_bet: '24,774,521.54',
        agent_winlose: '2,352,464.10',
        agent_winlose_rate: '9.49%',
        event_prize: '0.00',
      },
      {
        master_agent_account: 'a168',
        master_agent_name: '168集團',
        currency: 'MYR',
        bettor_quantity: '623',
        quantity: '1,623',
        jackpot_quantity: '105',
        bet_amount: '27,126,985.64',
        valid_bet: '24,774,521.54',
        agent_winlose: '2,352,464.10',
        agent_winlose_rate: '9.49%',
        event_prize: '0.00',
      },
      {
        master_agent_account: 'b666',
        master_agent_name: '666集團',
        currency: 'USD',
        bettor_quantity: '623',
        quantity: '1,623',
        jackpot_quantity: '105',
        bet_amount: '27,126,985.64',
        valid_bet: '24,774,521.54',
        agent_winlose: '2,352,464.10',
        agent_winlose_rate: '9.49%',
        event_prize: '0.00',
      },
      {
        master_agent_account: 'b666',
        master_agent_name: '666集團',
        currency: 'MYR',
        bettor_quantity: '623',
        quantity: '1,623',
        jackpot_quantity: '105',
        bet_amount: '27,126,985.64',
        valid_bet: '24,774,521.54',
        agent_winlose: '2,352,464.10',
        agent_winlose_rate: '9.49%',
        event_prize: '0.00',
      },
      {
        master_agent_account: 'c888',
        master_agent_name: '888集團',
        currency: 'USD',
        bettor_quantity: '623',
        quantity: '1,623',
        jackpot_quantity: '105',
        bet_amount: '27,126,985.64',
        valid_bet: '24,774,521.54',
        agent_winlose: '2,352,464.10',
        agent_winlose_rate: '9.49%',
        event_prize: '0.00',
      },
    ]

    searchBaseData.value.offset =
      (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
    searchBaseData.value.size = searchFormInitData.value.pageSize;

    const tableColumn = [
      {
        name: 'master_agent_account',
        required: true,
        label: '總代帳號',
        align: 'left',
        field: (row) => row.master_agent_account,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'master_agent_name',
        required: true,
        label: '總代名稱',
        align: 'left',
        field: (row) => row.master_agent_name,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '幣別',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'bettor_quantity',
        required: true,
        label: '下注人數',
        align: 'left',
        field: (row) => row.bettor_quantity,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'quantity',
        required: true,
        label: '單量',
        align: 'left',
        field: (row) => row.quantity,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'jackpot_quantity',
        required: true,
        label: '中獎數',
        align: 'left',
        field: (row) => row.jackpot_quantity,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'bet_amount',
        required: true,
        label: '投注金額',
        align: 'left',
        field: (row) => row.bet_amount,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'valid_bet',
        required: true,
        label: '有效投注',
        align: 'left',
        field: (row) => row.valid_bet,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'agent_winlose',
        required: true,
        label: '盈虧',
        align: 'left',
        field: (row) => row.agent_winlose,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'agent_winlose_rate',
        required: true,
        label: '盈虧比',
        align: 'left',
        field: (row) => row.agent_winlose_rate,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'event_prize',
        required: true,
        label: '活動獎金',
        align: 'left',
        field: (row) => row.event_prize,
        format: (val) => `${val}`,
        sortable: true,
      },
    ];

    // 初始化資料
    const init = async () => {
      await search(searchBaseData.value);
      // await getPlatformDropdownList().then(res => platformDropdownList.value = res.data)
      // await getMemberTagDropdownList().then(res => labelListDropdownList.value = res.data)
    };

    const fetch = () => {
      search(searchBaseData.value);
    };

    onMounted(async () => {
      await init();
    });

    watch(
      () => searchFormInitData,
      () => {
        addSearchCondition(searchFormInitData.value);
      },
      {
        deep: true,
        immediate: true,
      }
    );

    watch(
      () => searchBaseData.value.page,
      (newPage) => {
        searchBaseData.value.offset =
          (newPage - 1) * searchFormInitData.value.pageSize;
        search(searchBaseData.value);
      }
    );

    watch(
      () => searchBaseData.value.pageSize,
      (newSize) => {
        searchBaseData.value.page = 1;
        searchBaseData.value.size = newSize;
        search(searchBaseData.value);
      }
    );

    return {
      search,
      fetch,
      spinShow,
      searchBaseData,
      tableColumn,
      tableData,
      totalSize,
      searchFormInitData,
    };
  },
});
</script>

<style lang="scss" scoped>
::v-deep(.q-field__label) {
  top: 0.7vw;
  font-size: 14px;
}

.label {
  margin-right: 1vw;
}
</style>
