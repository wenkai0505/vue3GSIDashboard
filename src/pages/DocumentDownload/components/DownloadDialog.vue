<template>
  <q-dialog>
    <q-card style="width: 350px" class="no-shadow">
      <q-form>
        <q-card-section class="flex justify-between items-center dialog-label">
          <div class="text-h6">{{ $t("dialog.file_download") }}</div>
          <q-btn v-close-popup="-1" icon="close" color="black" flat round />
        </q-card-section>
      </q-form>
      <q-card-section>
        <div class="row">
          <q-btn flat class="col-12 q-pa-xs flex justify-between" @click="onDownload()">
            <div class="flex flex-row">
              <q-btn flat icon="table_chart" />
              <div class="q-pa-md">
                <span>food.jpeg</span>
              </div>
            </div>
            <q-btn flat icon="download" color="black" />
          </q-btn>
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
      function onDownload() {
        console.log("onDownload")
      }
      return {
        onDownload
      }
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
  .dialog-label {
    border-bottom: 1px solid #c2c2ca;
  }
</style>
