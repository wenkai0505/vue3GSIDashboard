<template>
  <q-dialog>
    <q-card style="max-width: 2000px" class="no-shadow" bordered>
      <q-form>
        <q-card-section class="flex justify-between items-center">
          <div class="flex justify-start">提示</div>
          <q-btn v-close-popup="-1" icon="close" color="black" flat round />
        </q-card-section>
      </q-form>
      <q-card-section class="flex justify-between items-center">
        <q-btn round flat icon="warning" color="orange" />
        <div class="flex justify-between items-center q-pa-md text-red">
          <span>此操作將刪除該檔案，是否繼續？</span>
        </div>
      </q-card-section>
      <q-card-section>
        <div class="row justify-end q-pa-xs">
          <q-btn v-close-popup color="white" text-color="black" class="q-mr-md">取消</q-btn>
          <q-btn color="primary">確認</q-btn>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
  import { defineComponent, ref } from "vue"
  export default defineComponent({
    name: "DeleteDialog",
    setup() {
      return {}
    }
  })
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

  .title {
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
    background-color: #0d0df8;
  }

  .table-pagination {
    ::v-deep(.q-field__control) {
      width: 100px;
    }

    span {
      margin: 0 1vw;
    }
  }

  .textarea {
    ::v-deep(.q-field__control) {
      height: 180px;
    }
  }

  ::v-deep(.q-tab-panel) {
    padding: 0 16px;
  }

  .q-editor {
    width: -webkit-fill-available;
  }
</style>
