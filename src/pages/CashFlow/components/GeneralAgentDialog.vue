<template>
  <q-dialog>
    <q-card>
      <q-card-section class="flex flex-center">
        <div class="text-h6 text-black">開放總代</div>
        <q-space />
        <q-btn icon="close" color="black" flat round v-close-popup />
      </q-card-section>
      <q-card-section class="q-px-md">
        <q-table :rows="data" :columns="columns" hide-bottom class="no-shadow" />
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
  { name: 'General_agent_name', label: '總代名稱', field: 'General_agent_name', sortable: false, align: 'center' },
  { name: 'contact_person', label: '聯絡人', field: 'contact_person', sortable: false, align: 'center' }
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