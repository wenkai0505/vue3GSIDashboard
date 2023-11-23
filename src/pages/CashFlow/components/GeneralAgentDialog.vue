<template>
  <q-dialog>
    <q-card>
      <q-card-section class="q-px-md q-mt-md">
        <q-table :rows="data" :columns="columns" bordered hide-bottom class="no-shadow" />
      </q-card-section>
      <q-card-section>
        <div class="row justify-end">
          <q-btn class="q-mr-md btn-cancel" v-close-popup>取消</q-btn>
          <q-btn class="btn-confirm">確認</q-btn>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
interface Dialog {
  title?: string;
  created_Date?: string;
  type?: string;
  content?: string;
  description?: string;
}
const dialog = ref<Dialog>({
  title: '',
  created_Date: '',
  type: '',
  content: '',
  description: 'ewjfopewjwpeojf'
})
const data = [
  {
    no: 1,
    General_agent_ID: 'A168',
    General_agent_account: 'a16888',
    General_agent_name: '一路發集團',
    contact_person: 'Mike'
  },
  {
    no: 2,
    General_agent_ID: 'A168',
    General_agent_account: 'a16888',
    General_agent_name: '一路發集團',
    contact_person: 'Mike'
  },
  {
    no: 3,
    General_agent_ID: 'A168',
    General_agent_account: 'a16888',
    General_agent_name: '一路發集團',
    contact_person: 'Mike'
  }
];

const columns = [
  { name: 'NO.', label: 'NO.', field: 'no', sortable: true, align: 'left' },
  { name: 'General_agent_ID', label: '總代ID', field: 'General_agent_ID', sortable: true, align: 'left' },
  { name: 'General_agent_account', label: '總代帳號', field: 'General_agent_account', sortable: true, align: 'left' },
  { name: 'General_agent_name', label: '總代名稱', field: 'General_agent_name', sortable: false, align: 'left' },
  { name: 'contact_person', label: '聯絡人', field: 'contact_person', sortable: false, align: 'left' }
];
export default defineComponent({
  name: 'general-agent-dialog',
  setup() {
    return {
      dialog,
      data,
      columns
    }
  }
})
</script>