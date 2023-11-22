<template>
  <q-page class="q-pa-sm">
    <div class="q-pb-md">
      <q-form class="q-gutter-md">
        <div class="row">
          <div class="flex items-center q-pa-xs">
            <span class="label">支付商名稱</span>
            <q-input outlined v-model="searchFormInitData.name" label="支付商名稱" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">金流類型</span>
            <q-select dense outlined style="min-width: 200px" v-model="searchFormInitData.type"
              :options="['All', 'Free', 'Paid']" label="金流類型" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">支援幣別</span>
            <q-select dense outlined style="min-width: 200px" v-model="searchFormInitData.currency"
              :options="['All', 'Free', 'Paid']" class="float-right" label="支援幣別" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">服務</span>
            <q-select dense outlined style="min-width: 200px" v-model="searchFormInitData.service"
              :options="['All', 'Free', 'Paid']" class="float-right" label="服務" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">總代理</span>
            <q-input outlined v-model="searchFormInitData.mainAgent" label="總代理" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">代理</span>
            <q-select dense outlined style="min-width: 200px" v-model="searchFormInitData.agent"
              :options="['All', 'Free', 'Paid']" class="float-right" label="代理" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">啟/停用</span>
            <q-select dense outlined style="min-width: 200px" v-model="searchFormInitData.toggle"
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
                  <q-btn color="primary" :label="props.row.Open_general_agent" @click="openGeneralAgentDialog" />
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
      <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize"
        :totalSize="totalSize" />
    </q-card>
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
  { name: 'NO.', label: 'NO.', field: 'no', sortable: true, align: 'left' },
  { name: 'Payer_name', label: '支付商名稱', field: 'Payer_name', sortable: true, align: 'left' },
  { name: 'Cash_flow_type', label: '金流類型', field: 'Cash_flow_type', sortable: true, align: 'left' },
  { name: 'Supported_currencies', label: '支援幣別', field: 'Supported_currencies', sortable: false, align: 'center' },
  { name: 'Serve', label: '服務', field: 'Serve', sortable: false, align: 'center' },
  { name: 'Open_general_agent', label: '開放總代', field: 'Open_general_agent', sortable: false, align: 'center' },
  { name: 'Enable_disable', label: '啟/停用', field: 'Enable_disable', sortable: false, align: 'center' },
  { name: 'Action', label: '功能', field: 'Action', sortable: false, align: 'center' },
  { name: 'Remark', label: '備註', field: 'Remark', sortable: false, align: 'center' }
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

<style lang="scss" scoped>
::v-deep(.q-field__control) {
  height: 40px;
}

::v-deep(.q-field__label) {
  top: 0.7vw;
  font-size: 14px;
}

.label {
  margin-right: 1vw;
}

.table-pagination {
  ::v-deep(.q-field__control) {
    width: 100px;
  }

  span {
    margin: 0 1vw;
  }
}
.btn-search {
  background-color: #652DCC !important;
  border-radius: 10px;
}
::v-deep(.q-table) {
  thead {
    background-color: #0d0df8 !important;
    color: #fff;
  }
  tbody {
    tr {
      &:nth-child(even) {
        background-color: #EAEBF0 !important;
      }
      &:hover {
        background-color: #c1caff !important;
      }
    }
  }
}
</style>