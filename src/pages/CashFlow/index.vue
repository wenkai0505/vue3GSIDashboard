<template>
  <q-page class="q-pa-sm">
    <div class="q-pb-md">
      <q-form class="q-gutter-md">
        <div class="row">
          <div class="flex items-center q-pa-xs">
            <span class="label">支付商名稱</span>
            <q-input outlined bg-color="white" v-model="searchFormInitData.name" label="支付商名稱" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">金流類型</span>
            <q-select dense outlined bg-color="white" style="min-width: 200px" v-model="searchFormInitData.type"
              :options="['All', 'Free', 'Paid']" label="金流類型" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">支援幣別</span>
            <q-select dense outlined bg-color="white" style="min-width: 200px" v-model="searchFormInitData.currency"
              :options="['All', 'Free', 'Paid']" class="float-right" label="支援幣別" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">服務</span>
            <q-select dense outlined bg-color="white" style="min-width: 200px" v-model="searchFormInitData.service"
              :options="['All', 'Free', 'Paid']" class="float-right" label="服務" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">總代理</span>
            <q-input outlined bg-color="white" v-model="searchFormInitData.mainAgent" label="總代理" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">代理</span>
            <q-select dense outlined bg-color="white" style="min-width: 200px" v-model="searchFormInitData.agent"
              :options="['All', 'Free', 'Paid']" class="float-right" label="代理" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">啟/停用</span>
            <q-select dense outlined bg-color="white" style="min-width: 200px" v-model="searchFormInitData.toggle"
              :options="['All', 'Free', 'Paid']" class="float-right" label="啟/停用" />
          </div>
          <div class="flex items-center q-pa-xs">
            <q-btn color="primary" @click="search(searchBaseData)" class="btn-search">查詢</q-btn>
          </div>
        </div>
      </q-form>
    </div>
    <q-card class="no-shadow" bordered>
      <q-card-section class="q-pa-none">
        <q-table v-if="tableData" :rows="tableData" :columns="columns" hide-bottom class="no-shadow">
          <template v-slot:body-cell-Open_general_agent="props">
            <q-td :props="props">
              <q-item>
                <q-item-section>
                  <q-btn color="primary" :label="props.row.agent_id" @click="openGeneralAgentDialog" />
                </q-item-section>
              </q-item>
            </q-td>
          </template>
          <template v-slot:body-cell-Enable_disable="props">
            <q-td :props="props">
              <q-item>
                <q-item-section>
                  <q-toggle v-model="props.row.Enable_disable" color="green" />
                </q-item-section>
              </q-item>
            </q-td>
          </template>
          <template v-slot:body-cell-Action="props">
            <q-td :props="props">
              <q-item>
                <q-item-section>
                  <q-btn color="secondary" label="編輯" @click="openActionDialog" />
                </q-item-section>
              </q-item>
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
    <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize"
        :totalSize="totalSize" />
    <GeneralAgentDialog v-model="openGeneralAgent" />
    <ActionDialog v-model="openAction" />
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
import GeneralAgentDialog from '/src/pages/CashFlow/components/GeneralAgentDialog.vue'
import ActionDialog from '/src/pages/CashFlow/components/ActionDialog.vue'
import { getCreditList } from '../../api/credit.ts';
import { useSearchCondition } from '../../hook/searchCondition';
import { useSearch } from '../../hook/useSearch';
const columns = [
  { name: 'NO.', label: 'NO.', field: 'id', sortable: true, align: 'left' },
  { name: 'Payer_name', label: '支付商名稱', field: 'agent_code', sortable: true, align: 'left' },
  { name: 'Cash_flow_type', label: '金流類型', field: 'agent_account', sortable: true, align: 'left' },
  { name: 'Supported_currencies', label: '支援幣別', field: 'currency', sortable: false, align: 'center' },
  { name: 'Serve', label: '服務', field: 'agent_nickname', sortable: false, align: 'left' },
  { name: 'Open_general_agent', label: '開放總代', field: 'agent_id', sortable: false, align: 'left' },
  { name: 'Enable_disable', label: '啟/停用', field: 'Enable_disable', sortable: false, align: 'left' },
  { name: 'Action', label: '功能', field: 'Action', sortable: false, align: 'left' },
  { name: 'Remark', label: '備註', field: 'remark', sortable: false, align: 'left' }
];

const openGeneralAgent = ref(false)
const openAction = ref(false)

const openGeneralAgentDialog = () => {
  openGeneralAgent.value = true
}
const openActionDialog = () => {
  openAction.value = true
}
export default defineComponent({
  name: 'CashFlow',
  components: {
    GeneralAgentDialog,
    ActionDialog,
    ListPagination: defineAsyncComponent(() =>
      import('components/paginations/ListPagination.vue')
    )
  },
  setup() {
    let { spinShow, tableData, totalSize, search } = useSearch(getCreditList);
    // [說明] searchBaseData為全頁面都有的參數 ,  searchFormInitData 為該頁面多出來的搜尋條件(非共用)
    let { searchBaseData, addSearchCondition } = useSearchCondition();
    let searchFormInitData = ref({
      page: 1,
      pageSize: 10,
      currency: '',
      admin_account: '',
      agent_account: '',
    });

    searchBaseData.value.offset =
      (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
    searchBaseData.value.size = searchFormInitData.value.pageSize;

    // 初始化資料
    const init = async () => {
      await search(searchBaseData.value);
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
      tableData,
      totalSize,
      searchFormInitData,
      openGeneralAgent,
      openAction,
      openGeneralAgentDialog,
      openActionDialog,
      columns
    };
  }
});
</script>
