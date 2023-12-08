<template>
  <q-page padding>
    <q-slide-transition>
      <div class="search-container q-mb-md" v-if="visible">
        <div class="search-area">
          <div class="first-item">
            <q-input class="input" v-model="form.type" label="帳號" dense outlined />
            <q-select class="input" v-model="form.type" :options="['All', '停', '啟用']" label="请选择" dense outlined />
            <q-input class="input" v-model="form.type" label="名稱" dense outlined />
            <q-input class="input" v-model="form.type" label="頁面" dense outlined />
            <q-input class="input" v-model="form.type" label="異動時間" dense outlined />
            <q-input class="input" v-model="form.type" label="關鍵字" dense outlined />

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
        <template v-slot:body-cell-Action="props">
          <q-td :props="props">
            <q-btn flat round @click="openActionDialog" icon="edit" />
            <q-btn flat round icon="delete" />
          </q-td>
        </template>
      </q-table>
    </q-card-section>

    <q-dialog v-model="show">
      <q-card class="custom-modal">
        <div class="title text-h6 q-px-lg q-py-md">新增/編輯帳號</div>
        <q-scroll-area class="q-px-lg" style="height: 450px; max-height: 450px; margin-right: 2px">
          <div class="two-col-grid">
            <q-card>
              <div class="custom-card-title q-pa-sm">帳號</div>
              <q-card-section>
                <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
              </q-card-section>
            </q-card>
            <q-card class="col-4">
              <div class="custom-card-title q-pa-sm">修改密碼</div>
              <q-card-section>
                <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
              </q-card-section>
            </q-card>
          </div>
          <div class="three-col-grid">
            <q-card>
              <div class="custom-card-title q-pa-sm">啟/停用</div>
              <q-card-section>
                <q-btn-toggle v-model="form.type" toggle-color="primary" :options="[
                  { label: '啟用', value: '0' },
                  { label: '未啟用', value: '1' },
                ]" />
              </q-card-section>
            </q-card>
            <q-card>
              <div class="custom-card-title q-pa-sm">帳號狀態</div>
              <q-card-section>
                <q-btn-toggle v-model="form.type" toggle-color="primary" :options="[
                  { label: '未凍結', value: '0' },
                  { label: '已凍結', value: '1' },
                ]" />
              </q-card-section>
            </q-card>
            <q-card>
              <div class="custom-card-title q-pa-sm">二次驗證綁定</div>
              <q-card-section>
                <q-btn-toggle v-model="form.type" toggle-color="primary" :options="[
                  { label: '綁定', value: '0' },
                  { label: '解除綁定', value: '1' },
                ]" />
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

          <div class="q-pb-lg">
            <q-card>
              <div class="custom-card-title q-pa-sm">工單設定</div>
              <q-card-section>
                <div class="three-col-grid input-col-grid">
                  <div>
                    <div>名稱</div>
                    <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                  </div>
                  <div>
                    <div>手機</div>
                    <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                  </div>
                  <div>
                    <div>Email</div>
                    <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                  </div>
                </div>
                <div>Remark</div>
                <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />

              </q-card-section>
            </q-card>
          </div>
        </q-scroll-area>

        <div class="button-grid q-px-lg q-py-md">
          <q-btn outline label="取消" class="button-cancel col-5" v-close-popup />
          <q-btn label="確定" class="button-submit col-5" v-close-popup />
        </div>
      </q-card>
    </q-dialog>

    <ListPagination />
  </q-page>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import ListPagination from 'src/components/paginations/ListPagination.vue';
const form = {
  type: ''
}
const show = ref(false)
const visible = ref(true)
const openActionDialog = () => {
  show.value = true
}
const toggleVisibility = () => {
  visible.value = !visible.value
}

const tableData = reactive([
  {
    account: 'admin',
    username: 'admin',
    page: '總代帳號管理',
    record: '新增總代帳號[OOOO]',
    date: '2023-08-12 12:01:58'
  },
]);

const tableColumn = [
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
    name: 'page',
    label: '頁面',
    field: 'page',
    sortable: false,
    align: 'center',
  },
  {
    name: 'record',
    label: '紀錄',
    field: 'record',
    sortable: false,
    align: 'center',
  },
  {
    name: 'date',
    label: '異動時間',
    field: 'date',
    sortable: false,
    align: 'center',
  },
  {
    name: 'Action',
    label: '功能',
    field: 'Action',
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