<template>
  <q-dialog>
    <q-card class="custom-modal" style="width: 350px">
      <div class="title text-h6 q-px-lg q-py-md">權限內容</div>
      <!-- -<q-space />
        <q-btn icon="close" flat round dense v-close-popup /> -->
      <div class="q-px-lg">
        <div class="one-col-grid input-col-grid">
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
        </div>
      </div>

      <!-- <q-card-section style="width: 300px">
        <div>
          <p class="q-mb-sm">帳號管理</p>
          <div class="q-mb-sm q-pa-xs bg-gray">
            總代帳號管理-<a>查看</a>/<a>編輯</a>
          </div>
          <div class="q-mb-sm q-pa-xs bg-gray">
            權限設定-<a>查看</a>/<a>編輯</a>
          </div>
          <div class="q-mb-sm q-pa-xs bg-gray">
            操作紀錄-<a>查看</a>/<a>編輯</a>
          </div>
        </div>
        <div>
          <p class="q-mb-sm">帳號管理</p>
          <div class="q-mb-sm q-pa-xs bg-gray">
            代帳號管理-<a>查看</a>/<a>編輯</a>
          </div>
          <div class="q-mb-sm q-pa-xs bg-gray">
            權限設定-<a>查看</a>/<a>編輯</a>
          </div>
        </div>
      </q-card-section> -->
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
  import { defineComponent } from "vue"

  export default defineComponent({
    name: "permission-dialog",
    setup() {
      return {}
    }
  })
</script>
<style lang="scss" scoped>
  .custom-modal {
    width: 700px;
    background: #f5f6ff;
    border-radius: 12px;
  }

  .custom-modal .title {
    color: #553b85;
  }

  .custom-modal label {
    color: #505050;
  }

  :deep(.q-card) {
    background: #eaebf8;
    border-radius: 8px !important;
  }

  .one-col-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    margin-bottom: 24px;
  }

  .custom-card-title {
    background: #553b85;
    color: #f5f6ff;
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
    color: #553b85;
  }

  .custom-box {
    background: #eaebf0;
    border: none;
    border-radius: 4px;
    margin-bottom: 4px;
    padding: 2px 8px;
    text-align: left;
    cursor: pointer;
  }
</style>
