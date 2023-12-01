<template>
  <q-page padding>
    <div class="row q-mb-lg">
      <div class="flex items-center q-pa-xs">
        <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.productType" :options="['CNY', 'USD', 'TNY']" label="產品類型" />
      </div>
      <div class="flex items-center q-pa-xs">

        <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.product" :options="['Slot', 'Bbin', 'Cq9']" label="產品" />
      </div>
      <div class="flex items-center q-pa-xs">

        <q-input outlined dense v-model="searchFormInitData.keyword" label="關鍵字" />
      </div>
      <div class="flex items-center q-pa-xs">
        <q-btn class="btn-search" color="purple" @click="search(searchBaseData)">查詢</q-btn>
      </div>
    </div>

    <q-table v-if="tableData" :rows="tableData" :columns="columns" hide-bottom class="no-shadow" flat bordered selection="multiple" v-model:selected="selected">
      :rows-per-page-options="[5, 10, 15]">
      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <div class="q-gutter-sm">
            <q-btn color="green" @click="openModal = true">編輯</q-btn>
            <q-btn color="blue">複製</q-btn>
            <!-- Add more buttons here if needed -->
          </div>
        </q-td>
      </template>
    </q-table>
    <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize" :totalSize="totalSize" />
    <q-dialog v-model="openModal">
      <q-card class="custom-modal q-pa-lg">
        <div class="title text-h6 q-pb-md">新增/編輯帳號</div>
        <div class="two-col-grid">
          <q-card class="col-6">
            <div class="custom-card-title q-pa-sm">帳號</div>
            <q-card-section>
              <q-input class="custom-input q-pb-sm" outlined />
              <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
            </q-card-section>
          </q-card>
          <q-card class="col-4">
            <div class="custom-card-title q-pa-sm">修改密碼</div>
            <q-card-section>
              <q-input class="custom-input q-pb-sm" outlined />
              <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
            </q-card-section>
          </q-card>
        </div>
        <div class="three-col-grid">
          <q-card class="col-6">
            <div class="custom-card-title q-pa-sm">啟/停用</div>
            <q-card-section>
              <q-input class="custom-input q-pb-sm" outlined />
            </q-card-section>
          </q-card>
          <q-card class="col-4">
            <div class="custom-card-title q-pa-sm">帳號狀態</div>
            <q-card-section>
              <q-input class="custom-input q-pb-sm" outlined />
            </q-card-section>
          </q-card>
          <q-card class="col-4">
            <div class="custom-card-title q-pa-sm">二次驗證綁定</div>
            <q-card-section>
              <q-input class="custom-input q-pb-sm" outlined />
            </q-card-section>
          </q-card>
        </div>

        <div class="q-pb-lg">
          <q-card class="col-12">
            <div class="custom-card-title q-pa-sm">工單設定</div>
            <q-card-section>
              <div class="three-col-grid input-col-grid">
                <div>
                  <div>*類型</div>
                  <q-input class="custom-input q-pb-sm" outlined />
                </div>
                <div>
                  <div>*進度</div>
                  <q-input class="custom-input q-pb-sm" outlined />
                </div>
                <div>
                  <div>*Group</div>
                  <q-input class="custom-input q-pb-sm" outlined />
                </div>
                <div>
                  <div>*開發人員</div>
                  <q-input class="custom-input q-pb-sm" outlined />
                </div>
                <div>
                  <div>*評估人員</div>
                  <q-input class="custom-input q-pb-sm" outlined />
                </div>
                <div>
                  <div>*測試人員</div>
                  <q-input class="custom-input q-pb-sm" outlined />
                </div>

              </div>
            </q-card-section>
          </q-card>
        </div>

        <div class="q-pb-lg">
          <q-card class="col-12">
            <div class="custom-card-title q-pa-sm">帳號</div>
            <q-card-section>
              <div class="two-col-grid input-col-grid">
                <div class="flex-column">
                  <div class="custom-box-label">帳號管理</div>
                  <button class="custom-box">總代帳號管理-查看/編輯</button>
                  <button class="custom-box">總代帳號管理-查看/編輯</button>
                  <button class="custom-box">總代帳號管理-查看/編輯</button>
                </div>
                <div class="flex-column">
                  <div class="custom-box-label">統計報表</div>
                  <button class="custom-box">總代帳號管理-查看/編輯</button>
                  <button class="custom-box">總代帳號管理-查看/編輯</button>
                  <button class="custom-box">總代帳號管理-查看/編輯</button>
                </div>
                <div class="flex-column">
                  <div class="custom-box-label">代理管理</div>
                  <button class="custom-box">代帳號管理-查看/編輯</button>
                  <button class="custom-box">權限設定-查看/編輯</button>
                </div>
                <div class="flex-column">
                  <div class="custom-box-label">統計報表</div>
                  <button class="custom-box">工單查詢-查看</button>
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>

        <div class="button-grid">
          <q-btn outline label="取消" class="button-cancel col-5" v-close-popup />
          <q-btn label="確定" class="button-submit col-5" v-close-popup />
        </div>

      </q-card>


    </q-dialog>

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
import { getCreditList } from '/src/api/credit.ts';
import { useSearchCondition } from '/src/hook/searchCondition';
import { useSearch } from '/src/hook/useSearch';
export default defineComponent({
  name: 'product-maintenance-settings',
  components: {
    ListPagination: defineAsyncComponent(() =>
      import('components/paginations/ListPagination.vue')
    ),
  },
  setup() {
    let { spinShow, tableData, totalSize, search } = useSearch(getCreditList);
    let { searchBaseData, addSearchCondition } = useSearchCondition();
    const openModal = ref(false);

    const searchFormInitData = ref({
      page: 1,
      pageSize: 10,
      productType: '',
      product: '',
      keyword: '',
    });

    searchBaseData.value.offset =
      (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
    searchBaseData.value.size = searchFormInitData.value.pageSize;

    const columns = [
      { name: 'category', align: 'left', label: '產品類型', field: 'category', sortable: true },
      { name: 'name', align: 'left', label: '產品', field: 'name', sortable: true },
      { name: 'activatedQuantity', align: 'left', label: '啟用數量', field: 'activatedQuantity', sortable: true },
      { name: 'status', align: 'left', label: '狀態', field: 'status', sortable: true },
      { name: 'maintainTime', align: 'left', label: '維護時間', field: 'maintainTime', sortable: true },
      { name: 'actions', align: 'left', label: '功能', field: 'actions', sortable: false },
      // ... more columns here
    ]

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
      openModal,
      search,
      fetch,
      spinShow,
      searchBaseData,
      columns,
      tableData,
      totalSize,
      searchFormInitData,
    };
  },
});
</script>

<style lang="scss" scoped>
.q-dialog__inner>div::-webkit-scrollbar {
  display: none;
}


.custom-modal {
  width: 700px;
  background: #F5F6FF;
  border-radius: 12px;
}

.custom-modal .title {
  color: #553B85;
}

.custom-modal label {
  color: #505050;
}

:deep(.q-card) {
  border-radius: 8px !important;
  background: #eaebf8;
}

.two-col-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

.three-col-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;

}

@media screen and (max-width: 600px) {

  .two-col-grid,
  .three-col-grid {
    grid-template-columns: 1fr;
  }

  .input-col-grid {
    grid-template-columns: 1fr 1fr !important;
  }
}

.custom-card-title {
  background: #553B85;
  color: #F5F6FF;
}

.custom-input {
  min-width: 100%;
}

:deep(.q-field--outlined .q-field__control) {
  height: 35px;
}

.flex-column {
  display: flex;
  flex-direction: column;
}

.custom-label {
  color: black;
}

.custom-box-label {
  padding: 2px 8px;
  color: #553B85;
}

.custom-box {
  background: white;
  border: none;
  border-radius: 4px;
  margin-bottom: 4px;
  padding: 2px 8px;
  text-align: left;
  cursor: pointer;
}

.button-submit {
  background: #0D0DF8;
  color: #AEAEFD;
  border-radius: 8px;
}

.button-cancel {
  border: 1px solid #0D0DF8;
  color: #0D0DF8;
  border-radius: 8px;
}

.button-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
</style>
  