<template>
  <q-page class="q-pa-sm">
    <q-card class="no-shadow bg-grey-2">
      <div class="q-pb-md q-ml-md q-pt-md">
        <q-form class="q-gutter-md">
          <div class="row">
            <div class="flex items-center q-pa-xs">
              <span class="label">總代</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="searchFormInitData.agent"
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
                v-model="searchFormInitData.acting"
                :options="['All', 'Free', 'Paid']"
                label="代理"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">幣別</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="searchFormInitData.currency"
                :options="['All', 'Free', 'Paid']"
                class="float-right"
                label="幣別"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">產品類型</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="searchFormInitData.type"
                :options="['All', 'Free', 'Paid']"
                class="float-right"
                label="產品類型"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">產品</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="searchFormInitData.productname"
                :options="['All', 'Free', 'Paid']"
                class="float-right"
                label="產品"
              />
            </div>

            <div class="flex items-center q-pa-xs">
              <span class="label">公告時間</span>
              <q-input filled v-model="date" class="q-pr-sm">
                <template v-slot:prepend>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date
                        v-model="searchFormInitData.date"
                        mask="YYYY-MM-DD HH:mm"
                      >
                        <div class="row items-center justify-center">
                          <q-btn
                            v-close-popup
                            label="Close"
                            color="primary"
                            flat
                          />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>

                <template v-slot:append>
                  <q-icon name="access_time" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-time v-model="date" mask="YYYY-MM-DD HH:mm" format24h>
                        <div class="row items-center justify-center">
                          <q-btn
                            v-close-popup
                            label="Close"
                            color="primary"
                            flat
                          />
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
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date
                        v-model="searchFormInitData.date"
                        mask="YYYY-MM-DD HH:mm"
                      >
                        <div class="row items-center justify-center">
                          <q-btn
                            v-close-popup
                            label="Close"
                            color="primary"
                            flat
                          />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>

                <template v-slot:append>
                  <q-icon name="access_time" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-time v-model="date" mask="YYYY-MM-DD HH:mm" format24h>
                        <div class="row items-center justify-center">
                          <q-btn
                            v-close-popup
                            label="Close"
                            color="primary"
                            flat
                          />
                        </div>
                      </q-time>
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>
            <div class="flex items-center q-pa-xs">
              <q-btn class="purple_btn" @click="search(searchBaseData)"
                >查詢</q-btn
              >
            </div>
          </div>
        </q-form>
      </div>
      <q-card class="no-shadow" bordered>
        <div class="q-pa-md q-gutter-sm">
          <q-breadcrumbs>
            <q-breadcrumbs-el label="Home" />
            <q-breadcrumbs-el label="產品投注報表" />
          </q-breadcrumbs>
        </div>

        <q-card-section class="q-pa-none">
          <q-table
            v-if="tableData"
            :rows="tableData"
            :columns="columns"
            hide-bottom
            separator="cell"
            class="no-shadow"
          >
            <template v-slot:body-cell-productname="props">
              <q-td :props="props">
                <q-item style="max-width: 420px">
                  <q-item-section>
                    <q-item-label
                      ><a>{{ props.row.productname }}</a></q-item-label
                    >
                  </q-item-section>
                </q-item>
              </q-td>
            </template>
            <template v-slot:bottom-row>
              <q-tr>
                <q-td align="center">本頁總計</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
              </q-tr>
              <q-tr>
                <q-td align="center">搜尋結果總計</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
                <q-td align="center">--</q-td>
              </q-tr>
            </template>
          </q-table>
        </q-card-section>
      </q-card>
    </q-card>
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

const columns = [
  {
    name: 'productname',
    label: '產品',
    field: 'productname',
    sortable: true,
    align: 'left',
  },
  {
    name: 'currency',
    label: '幣別',
    field: 'currency',
    sortable: true,
    align: 'left',
  },
  {
    name: 'betcount',
    label: '下注人數',
    field: 'betcount',
    sortable: true,
    align: 'left',
  },
  {
    name: 'count',
    label: '單量',
    field: 'count',
    sortable: false,
    align: 'center',
  },
  {
    name: 'winnings',
    label: '中獎數',
    field: 'winnings',
    sortable: false,
    align: 'center',
  },
  {
    name: 'bet',
    label: '投注金額',
    field: 'bet',
    sortable: false,
    align: 'center',
  },
  {
    name: 'valid_bet',
    label: '有效投注',
    field: 'valid_bet',
    sortable: false,
    align: 'center',
  },
  {
    name: 'profit_loss',
    label: '盈虧',
    field: 'profit_loss',
    sortable: false,
    align: 'center',
  },
  {
    name: 'profit_loss_ratio',
    label: '盈虧比',
    field: 'profit_loss_ratio',
    sortable: false,
    align: 'center',
  },
  {
    name: 'activity_bonus',
    label: '活動獎金',
    field: 'activity_bonus',
    sortable: false,
    align: 'center',
  },
];

const data = ref([]);

export default defineComponent({
  name: 'productbet-page',
  components: {
    ListPagination: defineAsyncComponent(() =>
      import('components/paginations/ListPagination.vue')
    ),
  },
  setup() {
    let { spinShow, tableData, totalSize, search } = useSearch(getCreditList);
    // [說明] searchBaseData為全頁面都有的參數 ,  searchFormInitData 為該頁面多出來的搜尋條件(非共用)
    let { searchBaseData, addSearchCondition } = useSearchCondition();
    let searchFormInitData = ref({
      page: 1,
      pageSize: 10,
      agent: '',
      acting: '',
      currency: '',
      type: '',
      productname: '',
      date: '',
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
      columns,
      search,
      fetch,
      spinShow,
      searchBaseData,
      tableData,
      totalSize,
      searchFormInitData,
      data,
    };
  },
});
</script>

<style lang="scss" scoped>
::v-deep(.q-field__control) {
  height: 40px;
  align-items: center;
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
::v-deep(.q-table) {
  thead,
  tr,
  th,
  td {
    border-color: white;
  }
  thead {
    background-color: #0d0df8 !important;
    color: #fff;
    border-color: red;
  }
  tbody {
    tr {
      &:nth-child(even) {
        background-color: #eaebf0 !important;
      }
      &:hover {
        background-color: #c1caff !important;
      }
    }
  }
}
.purple_btn {
  background-color: #642eca;
  color: white;
}
</style>
