<template>
  <q-page class="q-pa-sm">
    <q-card class="no-shadow bg-grey-2">
      <div class="q-pb-md q-ml-md q-pt-md">
        <q-form class="q-gutter-md">
          <div class="row">
            <div class="flex items-center q-pa-xs">
              <span class="label">帳號</span>
              <q-input outlined v-model="form.type" label="帳號" />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">名稱</span>
              <q-input outlined v-model="form.type" label="名稱" />
            </div>

            <div class="flex items-center q-pa-xs">
              <span class="label">頁面</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="form.type"
                :options="['All', '首頁', '會員頁面']"
                label="请选择"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">關鍵字</span>
              <q-input outlined v-model="form.type" label="關鍵字" />
            </div>

            <div class="flex items-center q-pa-xs" style="height: 40px">
              <span class="label">異動時間</span>
              <q-input
                filled
                v-model="startDate"
                mask="date"
                :rules="['date']"
                class="q_datapick q-pr-sm"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="startDate">
                        <div class="row items-center justify-end">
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
              </q-input>
              至
              <q-input
                filled
                v-model="endDate"
                mask="date"
                :rules="['date']"
                class="q_datapick q-pl-sm"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="endDate">
                        <div class="row items-center justify-end">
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
              </q-input>
            </div>

            <div class="flex items-center q-pa-xs">
              <q-btn class="purple_btn">查詢</q-btn>
            </div>
          </div>
        </q-form>
      </div>
      <q-separator></q-separator>

      <q-card-section class="q-pa-none">
        <q-table
          :rows="data"
          :columns="columns"
          hide-bottom
          class="no-shadow"
          separator="cell"
        >
        </q-table>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from 'vue';

const text = ref('');
const form = ref({
  type: '',
});
const startDate = ref('');
const endDate = ref('');
const data = reactive([
  {
    account: 'test1',
    username: 'test',
    pagename: '總代帳號管理',
    log: '新增總代帳號[OOOO]',
    changetime: '2023-01-01',
  },
  {
    account: 'test2',
    username: 'test',
    pagename: '總代帳號管理',
    log: '新增總代帳號[OOOO]',
    changetime: '2023-01-01',
  },
]);

const columns = [
  {
    name: 'account',
    label: '帳號',
    field: 'account',
    sortable: false,
    align: 'center',
  },
  {
    name: 'username',
    label: '名稱',
    field: 'username',
    sortable: false,
    align: 'center',
  },
  {
    name: 'pagename',
    label: '頁面',
    field: 'pagename',
    sortable: false,
    align: 'center',
  },
  {
    name: 'log',
    label: '紀錄',
    field: 'log',
    sortable: false,
    align: 'center',
  },
  {
    name: 'changetime',
    label: '異動時間',
    field: 'changetime',
    sortable: false,
    align: 'center',
  },
];

const currentPage = ref(1);

export default defineComponent({
  name: 'OperationRecordPage',
  components: {},
  setup() {
    return {
      data,
      columns,
      form,
      text,
      currentPage,
      startDate,
      endDate,
    };
  },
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
.bg-gray {
  background-color: lightgray;
}
.q_datapick {
  height: 40px;
  ::v-deep(.q-field__append) {
    height: 100% !important;
  }
}
.purple_btn {
  background-color: #642eca;
  color: white;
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
</style>
