<template>
  <q-dialog>
    <q-card style="max-width: 2000px;" class="no-shadow" bordered>
      <q-form>
        <q-card-section class="flex justify-between items-center">
          <div class="flex justify-start">
            最新公告</div>
          <q-btn icon="close" color="black" flat round v-close-popup />
        </q-card-section>
      </q-form>
      <q-card-section class="flex justify-between items-center">
        <div class="row">
          <div class="col-6 q-pa-xs">
            <q-card class="my-card">
              <div class="flex justify-start bg-indigo-8 text-white q-pa-md">類型</div>
              <div class="flex column items-start q-pa-md">
                <q-select class="q-mx-md" dense outlined style="min-width: 200px" v-model="form.type"
                  :options="['All', 'Free', 'Paid']" label="請輸入內容" />
              </div>
            </q-card>
          </div>
          <div class="col-6 q-pa-xs">
            <q-card class="my-card">
              <div class="flex justify-start bg-indigo-8 text-white q-pa-md">公告對象</div>
              <div class="flex column items-start q-pa-md">
                <q-select class="q-mx-md" dense outlined style="min-width: 200px" v-model="form.type"
                  :options="['All', 'Free', 'Paid']" label="請選擇" />
              </div>
            </q-card>
          </div>
        </div>
      </q-card-section>
      <q-card-section>
        <div class="row">
          <div class="col-8 q-pa-xs">
            <q-card class="my-card">
              <div class="flex justify-start bg-indigo-8 text-white q-pa-md">公告時間</div>
              <div class="flex column items-start q-pa-md">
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
            </q-card>
          </div>
          <div class="col-4 q-pa-xs">
            <q-card class="my-card">
              <div class="flex justify-start bg-indigo-8 text-white q-pa-md">啟/停用</div>
              <div class="flex column items-start q-pa-md">
                <q-btn-toggle v-model="toggle" toggle-color="primary" :options="[
                  { label: '啟用', value: '0' },
                  { label: '未啟用', value: '1' }
                ]" />
              </div>
            </q-card>
          </div>
        </div>
      </q-card-section>
      <q-card-section>
        <div class="row">
          <div class="col-12 q-pa-xs">
            <q-card class="my-card">
              <div class="flex justify-start bg-indigo-8 text-white q-pa-md">類型</div>
              <div class="flex column items-start q-pa-xs">
                <q-option-group v-model="group2" type="checkbox" :options="cashOptions" class="flex">
                  <template v-slot:label="opt">
                    <div class="row items-start">
                      <span>{{ opt.label }}</span>
                    </div>
                  </template>
                </q-option-group>
              </div>
            </q-card>
          </div>
        </div>
      </q-card-section>
      <q-card-section>
        <div class="row">
          <div class="col-12 q-pa-xs">
            <q-card class="my-card">
              <div class="flex justify-start bg-indigo-8 text-white q-pa-md">標題</div>
              <div class="flex column items-start q-pa-md">
                <q-input outlined v-model="form.type" label="请输入内容" />
              </div>
            </q-card>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
const tab = ref('en')
const toggle = ref(0)
const form = ref({
  type: ''
})
export default defineComponent({
  name: 'action-dialog',
  setup() {
    return {
      tab,
      toggle,
      form,
      group: ref(['op1']),
      group2: ref(['1']),
      options: [
        {
          value: 'op1',
          label: '存款'
        },
        {
          value: 'op2',
          label: '出款'
        }
      ],
      cashOptions: [
        {
          value: '1',
          label: '銀行轉帳'
        },
        {
          value: '2',
          label: 'QR Code'
        },
        {
          value: '3',
          label: '電子錢包'
        },
        {
          value: '4',
          label: '加密貨幣'
        },
        {
          value: '5',
          label: 'Apple pay'
        },
        {
          value: '6',
          label: 'Paypal'
        }
      ]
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
</style>