<template>
  <q-dialog>
    <q-card class="bg-grey-2">
      <q-card-section class="row items-center blue q-py-sm">
        <div class="text-h6">權限內容</div>
        <!--<q-space />
        <q-btn icon="close" flat round dense v-close-popup />-->
      </q-card-section>

      <q-separator />

      <q-card-section style="width: 300px">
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
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'permission-dialog',
  setup() {
    return {};
  },
});
</script>
<style lang="scss" scoped>
.bg-gray {
  background-color: lightgray;
}

.blue {
  color: white;
  background: #0d0df8;
}

.text-h6 {
  font-size: 1.01rem;
}
</style>
