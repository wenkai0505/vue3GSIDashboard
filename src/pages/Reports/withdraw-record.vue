<template>
  <q-page class="q-pa-sm">
    <tables-basic
      v-if="tableData"
      :tableColumn="tableColumn"
      :loading="spinShow"
      :tableData="tableData"
    >
      <div class="row">
        <div class="flex items-center q-pa-xs">
          <span class="label">總代</span>
          <q-select
            dense
            outlined
            style="min-width: 200px"
            v-model="searchFormInitData.admin_account"
            :options="['All', 'Free', 'Paid']"
            label="總代"
          />
        </div>
        <div class="flex items-center q-pa-xs">
          <span class="label">代理</span>
          <q-select
            dense
            outlined
            style="min-width: 200px"
            v-model="searchFormInitData.agent_account"
            :options="['All', 'Free', 'Paid']"
            label="代理"
          />
        </div>
        <div class="flex items-center q-pa-xs">
          <span class="label">存款方式</span>
          <q-select
            dense
            outlined
            style="min-width: 200px"
            v-model="searchFormInitData.type"
            :options="['All', 'Free', 'Paid']"
            label="存款方式"
          />
        </div>
        <div class="flex items-center q-pa-xs">
          <span class="label">存款編號</span>
          <q-input
            outlined
            dense
            v-model="searchFormInitData.depositId"
            label="存款編號"
          />
        </div>
        <div class="flex items-center q-pa-xs">
          <span class="label">會員帳號</span>
          <q-input
            outlined
            dense
            v-model="searchFormInitData.user_account"
            label="會員帳號"
          />
        </div>
        <div class="flex items-center q-pa-xs">
          <q-btn color="purple" @click="search(searchBaseData)">查詢</q-btn>
        </div>
      </div>
    </tables-basic>
    <ListPagination
      v-model:page="searchBaseData.page"
      v-model:pageSize="searchBaseData.pageSize"
      :totalSize="totalSize"
    />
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
  name: 'tables-page',
  components: {
    ListPagination: defineAsyncComponent(() =>
      import('components/paginations/ListPagination.vue')
    ),
    TablesBasic: defineAsyncComponent(() =>
      import('components/tables/TableBasic.vue')
    ),
  },
  setup() {
    let { spinShow, tableData, totalSize, search } = useSearch(getCreditList);
    // [說明] searchBaseData為全頁面都有的參數 ,  searchFormInitData 為該頁面多出來的搜尋條件(非共用)
    let { searchBaseData, addSearchCondition } = useSearchCondition();
    let searchFormInitData = ref({
      page: 1,
      pageSize: 10,
      depositId: '',
      type: '一般存款',
      currency: '',
      admin_account: '',
      agent_account: '',
      user_account: '',
    });

    searchBaseData.value.offset =
      (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
    searchBaseData.value.size = searchFormInitData.value.pageSize;

    const tableColumn = [
      {
        name: 'created_at',
        required: true,
        label: '出款編號',
        align: 'left',
        field: (row) => row.created_at,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'agent_account',
        required: true,
        label: '總代帳號',
        align: 'left',
        field: (row) => row.agent_account,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'agent_account',
        required: true,
        label: '總代名稱',
        align: 'left',
        field: (row) => row.agent_account,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'agent_account',
        required: true,
        label: '代理帳號',
        align: 'left',
        field: (row) => row.agent_account,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '代理名稱',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '會員帳號',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'created_at',
        required: true,
        label: '申請時間',
        align: 'left',
        field: (row) => row.created_at,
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
        name: 'currency',
        required: true,
        label: '支付商',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '金流類型',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '出款金額',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '扣除費用',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '優惠',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '實際出款',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '出款狀態',
        align: 'left',
        field: (row) => row.currency,
        format: (val) => `${val}`,
        sortable: true,
      },
      {
        name: 'currency',
        required: true,
        label: '核准時間',
        align: 'left',
        field: (row) => row.currency,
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
