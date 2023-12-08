<template>
  <q-page padding>
    <q-slide-transition>
      <div class="search-container q-mb-md" v-if="visible">
        <div class="search-area">
          <div class="first-item">
            <q-input class="input" v-model="form.name" label="支付商名稱" dense outlined />
            <q-select class="input" v-model="form.type" label="金流類型" :options="['All', 'Free', 'Paid']" dense outlined />
            <q-select class="input" v-model="form.currency" label="支援幣別" :options="['All', 'Free', 'Paid']" dense outlined />
            <q-select class="input" v-model="form.service" label="服務" :options="['All', 'Free', 'Paid']" dense outlined />
            <q-input class="input" v-model="form.mainAgent" label="總代理" dense outlined />
            <q-input class="input" v-model="form.agent" label="代理" dense outlined />
            <q-select class="input" v-model="form.toggle" label="啟/停用" :options="['All', 'Free', 'Paid']" dense outlined />
          </div>
          <div class="second-item">
            <q-btn class="button" color="purple">查詢</q-btn>
          </div>
        </div>
      </div>
    </q-slide-transition>
    <div class="visible-area q-mb-md">
      <div @click="toggleVisibility" v-if="visible">
        隱藏
        <q-icon class="icon" name="keyboard_arrow_down" />
      </div>
      <div @click="toggleVisibility" v-else>
        顯示
        <q-icon class="icon" name="keyboard_arrow_down" />
      </div>
    </div>

    <div class="button-area q-mb-md">
      <!-- <q-btn icon-right="archive" label="匯出" class="icon" /> -->
      <q-btn @click="openActionDialog" color="secondary">新增</q-btn>
    </div>

    <q-card-section class="q-pa-none">
      <q-table :rows="tableData" :columns="tableColumn" hide-bottom separator="cell" class="no-shadow">
        <template v-slot:body="props">
          <q-tr :props="props">
            <q-td key="id" :props="props">{{ props.row.id }}</q-td>
            <q-td key="name" :props="props">{{ props.row.name }}</q-td>
            <q-td key="method" :props="props">{{ props.row.method }}</q-td>
            <q-td key="currency" :props="props">{{ props.row.currency }}</q-td>
            <q-td key="service" :props="props">{{ props.row.service }}</q-td>
            <q-td key="count" :props="props">{{ props.row.count }}</q-td>
            <q-td key="status" :props="props">
              <q-toggle v-model="props.row.status" color="green" />
            </q-td>
            <q-td key="action" :props="props" style="width: 100px;">
              <div class="q-gutter-sm transition-button">
                <q-btn color="green">
                  編輯
                </q-btn>
              </div>
            </q-td>

          </q-tr>
        </template>
      </q-table>
    </q-card-section>

    <ListPagination />
  </q-page>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import ListPagination from 'src/components/paginations/ListPagination.vue';
const form = {
  name: '',
  type: '',
  currency: '',
  service: '',
  mainAgent: '',
  agent: '',
  toggle: '',
}
const show = ref(false)
const visible = ref(true)
const openActionDialog = () => {
  show.value = true
}
const toggleVisibility = () => {
  visible.value = !visible.value
}

const tableData = ref([
  {
    id: '1',
    name: 'Bigpayz Internet Banking',
    method: '銀行轉帳',
    currency: 'MYR',
    service: '存款/出款',
    count: '15',
    status: true,
  },
  {
    id: '2',
    name: 'A+pay',
    method: 'paypal',
    currency: 'PHP',
    service: '存款/出款',
    count: '10',
    status: true,
  },
  {
    id: '3',
    name: 'Help2Pay',
    method: '電子錢包',
    currency: 'MYR',
    service: '存款/出款',
    count: '7',
    status: true,
  },
  {
    id: '4',
    name: 'GSPAY',
    method: '電子錢包',
    currency: 'MYR',
    service: '存款/出款',
    count: '10',
    status: true,
  },
  {
    id: '5',
    name: 'GSPAY THB',
    method: '電子錢包',
    currency: 'THB',
    service: '存款',
    count: '5',
    status: false,
  },
]);

const tableColumn = [
  {
    name: 'id',
    label: 'NO.',
    field: 'id',
    sortable: false,
    align: 'center',
  },
  {
    name: 'name',
    label: '支付商名稱',
    field: 'name',
    sortable: false,
    align: 'center',
  },
  {
    name: 'method',
    label: '金流類型',
    field: 'method',
    sortable: false,
    align: 'center',
  },
  {
    name: 'currency',
    label: '支援幣別',
    field: 'currency',
    sortable: false,
    align: 'center',
  },
  {
    name: 'service',
    label: '服務',
    field: 'service',
    sortable: false,
    align: 'center',
  },
  {
    name: 'count',
    label: '開放總代',
    field: 'count',
    sortable: false,
    align: 'center',
  },
  {
    name: 'status',
    label: '啟/停用',
    field: 'status',
    sortable: false,
    align: 'center',
  },
  {
    name: 'action',
    label: '功能',
    field: 'action',
    sortable: false,
    align: 'center',
  },
];

</script>
  
<style scoped>
/* Page */
.visible-area {
  display: flex;
  justify-content: end;
  align-items: center;
  color: #555555;
  cursor: pointer;
}

.visible-area .icon {
  font-size: 1.715em;
}

.action-area {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}

/* Modal */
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
  background: #eaebf8;
  border-radius: 8px !important;
}

.two-col-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.three-col-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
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
  height: 40px;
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

:deep(.q-editor__toolbar-group) {
  display: flex;
}

:deep(.q-scrollarea__content) {
  position: unset !important;
}

:deep(.q-dialog__inner>div) {
  overflow: unset !important;
}

:deep(.q-dialog__inner--minimized>div) {
  max-height: none !important;
}

.q-form label {
  color: #505050;
}
</style>
