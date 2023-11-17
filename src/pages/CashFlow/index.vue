<template>
  <q-page class="q-pa-sm">
    <div class="q-pb-md">
      <q-form class="q-gutter-md">
        <div class="row">
          <div class="flex items-center q-pa-xs">
            <span class="label">支付商名稱</span>
            <q-input outlined v-model="form.type" label="支付商名稱" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">金流類型</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              label="金流類型" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">支援幣別</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              class="float-right" label="支援幣別" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">服務</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              class="float-right" label="服務" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">總代理</span>
            <q-input outlined v-model="text" label="總代理" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">代理</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              class="float-right" label="代理" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">啟/停用</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              class="float-right" label="啟/停用" />
          </div>
          <div class="flex items-center q-pa-xs">
            <q-btn color="primary">查詢</q-btn>
          </div>
        </div>
      </q-form>
    </div>
    <q-card class="no-shadow" bordered>
      <q-card-section class="q-pa-none">
        <q-table :rows="data" :columns="columns" hide-bottom class="no-shadow">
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
      <div class="q-pa-md flex justify-start items-center table-pagination">
        <span>共 200 条</span>
        <q-select dense outlined style="min-width: 100px" v-model="form.type" :options="[0, 1, 2]" class="float-right"
          label="0条/頁" />
        <q-pagination v-model="currentPage" :max="5" boundary-links />
        <span>前往</span>
        <q-input outlined v-model="form.type" label="1" />
        <span>頁</span>
      </div>
    </q-card>
    <GeneralAgentDialog v-model="openGeneralAgent" />
    <ActionDialog v-model="openAction" />
  </q-page>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import GeneralAgentDialog from '/src/pages/CashFlow/components/GeneralAgentDialog.vue'
import ActionDialog from '/src/pages/CashFlow/components/ActionDialog.vue'
const form = ref({
  type: ''
})
const data = [
  {
    no: 1,
    Payer_name: 'Bigpayz Internet Banking',
    Cash_flow_type: '銀行轉帳',
    Supported_currencies: 'MYR',
    Serve: '存款/出款',
    Open_general_agent: 15,
    Enable_disable: false,
    Action: '',
    Remark: 'USDT站專用',
  },
  {
    no: 2,
    Payer_name: 'Bigpayz Internet Banking',
    Cash_flow_type: '銀行轉帳',
    Supported_currencies: 'MYR',
    Serve: '存款/出款',
    Open_general_agent: 10,
    Enable_disable: true,
    Action: '',
    Remark: 'USDT站專用',
  },
  {
    no: 3,
    Payer_name: 'Bigpayz Internet Banking',
    Cash_flow_type: '銀行轉帳',
    Supported_currencies: 'MYR',
    Serve: '存款/出款',
    Open_general_agent: 7,
    Enable_disable: true,
    Action: '',
    Remark: 'USDT站專用',
  }
];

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
const currentPage = ref(1)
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
    ActionDialog
  },
  setup() {
    return {
      data,
      columns,
      form,
      openGeneralAgent,
      openGeneralAgentDialog,
      openAction,
      openActionDialog,
      currentPage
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
</style>