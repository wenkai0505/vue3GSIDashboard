<template>
  <q-page class="q-pa-sm">
    <div class="q-pb-md">
      <q-form class="q-gutter-md">
        <div class="row">
          <div class="flex items-center q-pa-xs">
            <span class="label">類型</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              label="類型" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">公告對象</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              label="公告對象" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">支援幣別</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              class="float-right" label="支援幣別" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">關鍵字</span>
            <q-input outlined v-model="text" label="關鍵字" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">停/啟用</span>
            <q-select dense outlined style="min-width: 200px" v-model="form.type" :options="['All', 'Free', 'Paid']"
              class="float-right" label="停/啟用" />
          </div>
          <div class="flex items-center q-pa-xs">
            <span class="label">公告時間</span>
            <q-input filled v-model="date">
              <template v-slot:prepend>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="date" mask="YYYY-MM-DD HH:mm">
                      <div class="row items-center justify-center">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>

              <template v-slot:append>
                <q-icon name="access_time" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-time v-model="date" mask="YYYY-MM-DD HH:mm" format24h>
                      <div class="row items-center justify-center">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-time>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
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
          <template v-slot:body-cell-sort="props">
            <q-td :draggable="true" @dragstart="dragStart(props.row.sort)" @dragover.prevent="allowDrop"
              @drop="drop(props.row.sort)" @dragenter="dragEnter(props.row.sort)" @dragleave="dragLeave"
              :class="{ 'drag-over': isDragOver(props.row.sort) }" style="height: 50px;">
              {{ props.row.sort }}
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
                <q-item-section>
                  <q-btn color="red" label="刪除" @click="openActionDialog" />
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
    <ActionDialog v-model="openAction" />
  </q-page>
</template>

<script>
import { defineComponent, ref } from 'vue';
import ActionDialog from '/src/pages/Announcement/components/ActionDialog.vue'
const form = ref({
  type: ''
})
const date = ref('2019-02-01 12:44')
const data = [
  {
    sort: 1,
    Type: '遊戲消息',
    Object: '前端曝光',
    Tiltle: '08/22 WOW Gaming上線[OOOO]',
    Content: '08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW...',
    Time: '2023-01-01 13:59:11 2023-04-05 00:00:00',
    Enable_disable: false,
    Action: '',
    Remark: 'USDT站專用',
  },
  {
    sort: 2,
    Type: '活動消息',
    Object: '指定代理',
    Tiltle: '08/22 WOW Gaming上線[OOOO]',
    Content: '08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW...',
    Time: '2023-01-01 13:59:11 2023-04-05 00:00:00',
    Enable_disable: true,
    Action: '',
    Remark: 'USDT站專用',
  },
  {
    sort: 3,
    Payer_name: '遊戲消息',
    Object: '指定代理',
    Tiltle: '08/22 WOW Gaming上線[OOOO]',
    Content: '08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW...',
    Time: '2023-01-01 13:59:11 2023-04-05 00:00:00',
    Enable_disable: true,
    Action: '',
    Remark: 'USDT站專用',
  }
];

const columns = [
  { name: 'sort', label: '排序', field: 'sort', sortable: true, align: 'left' },
  { name: 'Type', label: '類型', field: 'Type', sortable: true, align: 'left' },
  { name: 'Object', label: '公告對像', field: 'Object', sortable: true, align: 'left' },
  { name: 'Tiltle', label: '標題', field: 'Tiltle', sortable: false, align: 'center' },
  { name: 'Content', label: '內容', field: 'Content', sortable: false, align: 'center' },
  { name: 'Time', label: '公告時間', field: 'Time', sortable: false, align: 'center' },
  { name: 'Enable_disable', label: '啟/停用', field: 'Enable_disable', sortable: false, align: 'center' },
  { name: 'Action', label: '功能', field: 'Action', sortable: false, align: 'center' },
];
const openAction = ref(false)
const currentPage = ref(1)
const openActionDialog = () => {
  openAction.value = true
}
const draggedIndex = ref(null);

const dragStart = (index) => {
  console.log('dragStart', index);
  draggedIndex.value = index;
}
const allowDrop = (event) => {
  console.log('allowDrop');
  event.preventDefault();
}
const drop = (targetIndex) => {
  console.log(targetIndex, 'drop');
  const draggedItem = data[draggedIndex.value];
  data.splice(draggedIndex.value, 1);
  data.splice(targetIndex, 0, draggedItem);
  console.log(data, 'data');
}
const isDragOver = (index) => {
  console.log(index, 'index')
  return draggedIndex.value === index;
};
export default defineComponent({
  name: 'announcement-page',
  components: {
    ActionDialog
  },
  setup() {
    return {
      data,
      columns,
      form,
      openAction,
      openActionDialog,
      currentPage,
      date,
      draggedIndex,
      dragStart,
      allowDrop,
      drop,
      isDragOver
    };
  }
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
</style>