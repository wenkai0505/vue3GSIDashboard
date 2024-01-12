<template>
  <q-dialog>
    <q-card style="max-width: 2000px" class="no-shadow" bordered>
      <q-form>
        <q-card-section class="flex justify-end items-center">
          <q-btn v-close-popup="-1" icon="close" color="black" flat round />
        </q-card-section>
      </q-form>
      <q-card-section class="flex justify-between items-center">
        <div class="row">
          <div class="col-12 q-pa-xs flex">
            <q-btn round flat icon="table_chart" />
            <div class="flex justify-between items-center q-pa-md">
              <span>food.jpeg</span>
            </div>
          </div>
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
    name: "DownloadDialog",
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
