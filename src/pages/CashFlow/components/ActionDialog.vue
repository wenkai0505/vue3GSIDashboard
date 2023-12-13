<template>
  <q-dialog>
    <q-card style="max-width: 2000px;" class="no-shadow" bordered>
      <q-form>
        <q-card-section class="flex justify-between items-center">
          <div class="flex justify-start">編輯支付</div>
          <q-btn icon="close" color="black" flat round v-close-popup />
        </q-card-section>
        <q-tab-panels v-model="tab" animated class="text-dark text-center">
          <q-tab-panel name="en-US" class="text-dark">
            <div class="flex justify-start text-white q-pa-md title">前端資訊</div>
            <q-card class="my-card">
              <q-card-section class="flex justify-between items-center">
                <q-tabs v-model="tab" narrow-indicator dense align="justify">
                  <q-tab class="text-primary" name="en-US" label="英" />
                  <q-tab class="text-primary" name="tai" label="泰" />
                  <q-tab class="text-primary" name="india" label="印" />
                </q-tabs>
                <span>套用到其他語系</span>
                <q-select class="q-mx-md" dense outlined style="min-width: 135px;margin-right: 25px;" v-model="form.type"
                  :options="['All', 'Free', 'Paid']" label="英文" />
                <q-btn color="primary">套用</q-btn>
              </q-card-section>
              <div class="row q-pa-md">
                <div class="col-8">
                  <div class="flex column items-start q-pa-xs">
                    <span class="label">支付商名稱</span>
                    <q-input outlined v-model="form.type" label="支付商名稱" />
                  </div>
                  <div class="row items-end">
                    <div class="col-5">
                      <div class="flex column items-start q-pa-xs">
                        <span class="label">LOGO</span>
                        <q-uploader url="http://localhost:4444/upload" style="max-width: 175px" />
                      </div>
                    </div>
                    <div class="col-4">
                      <div class="flex column items-start q-pa-xs">
                        <span class="text-left">拖曳圖片至虛線區域或 點擊選取圖片</span>
                        <span class="text-left">圖片尺寸200*80 px檔案大小10MB以內</span>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="flex column items-start q-pa-xs">
                        <q-btn color="red">刪除</q-btn>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-4">
                  <div class="flex column items-start q-pa-xs textarea">
                    <span class="label">詳細說明</span>
                    <q-input outlined v-model="form.type" type="textarea" label="詳細說明" />
                  </div>
                </div>
              </div>
            </q-card>
            <div class="row q-mt-md">
              <div class="col-6 q-pa-xs">
                <q-card class="my-card">
                  <div class="flex justify-start text-white title q-pa-md">啟/停用</div>
                  <div class="flex column items-start q-pa-md">
                    <q-btn-toggle v-model="toggle" toggle-color="primary" :options="[
                      { label: '啟用', value: '0' },
                      { label: '未啟用', value: '1' }
                    ]" />
                  </div>
                </q-card>
              </div>
              <div class="col-6 q-pa-xs">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">服務</div>
                  <div class="flex column items-start q-pa-md">
                    <q-option-group v-model="group" type="checkbox" :options="options" class="flex">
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">金流類型</div>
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">幣別及限額設定</div>
                  <div class="flex column items-start q-pa-md">
                    <div class="flex items-center q-pa-xs">
                      <span class="label">支援幣別</span>
                      <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="form.type"
                        :options="['All', 'Free', 'Paid']" label="美金" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                      <span class="label">存款限額</span>
                      <q-input outlined v-model="form.type" label="存款限額" />&nbsp;~&nbsp;
                      <q-input outlined v-model="form.type" label="存款限額" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                      <span class="label">出款限額</span>
                      <q-input outlined v-model="form.type" label="出款限額" />&nbsp;~&nbsp;
                      <q-input outlined v-model="form.type" label="出款限額" />
                    </div>
                  </div>
                </q-card>
              </div>
            </div>
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">開放總代</div>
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card textarea">
                  <div class="flex justify-start title text-white q-pa-md">備註</div>
                  <q-input outlined v-model="form.type" type="textarea" label="詳細說明" />
                </q-card>
              </div>
            </div>
            <div class="row justify-end q-mt-md q-pa-xs">
              <q-btn color="white" text-color="black" class="q-mr-md" v-close-popup>取消</q-btn>
              <q-btn color="primary">確認</q-btn>
            </div>
          </q-tab-panel>
          <q-tab-panel name="tai" class="text-dark">
            <div class="flex justify-start title text-white q-pa-md title">前端資訊</div>
            <q-card class="my-card">
              <q-card-section class="flex flex-center">
                <q-tabs v-model="tab" narrow-indicator dense align="justify">
                  <q-tab class="text-primary" name="en-US" label="英" />
                  <q-tab class="text-primary" name="tai" label="泰" />
                  <q-tab class="text-primary" name="india" label="印" />
                </q-tabs>
                <span>套用到其他語系</span>
                <q-select class="q-mx-md" dense outlined style="min-width: 135px;margin-right: 25px;" v-model="form.type"
                  :options="['All', 'Free', 'Paid']" label="英文" />
                <q-btn color="primary">套用</q-btn>
              </q-card-section>
              <div class="row q-pa-md">
                <div class="col-8">
                  <div class="flex column items-start q-pa-xs">
                    <span class="label">支付商名稱</span>
                    <q-input outlined v-model="form.type" label="支付商名稱" />
                  </div>
                  <div class="row items-end">
                    <div class="col-5">
                      <div class="flex column items-start q-pa-xs">
                        <span class="label">LOGO</span>
                        <q-uploader url="http://localhost:4444/upload" style="max-width: 175px" />
                      </div>
                    </div>
                    <div class="col-4">
                      <div class="flex column items-start q-pa-xs">
                        <span>拖曳圖片至虛線區域或 點擊選取圖片</span>
                        <span>圖片尺寸200*80 px檔案大小10MB以內</span>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="flex column items-start q-pa-xs">
                        <q-btn color="primary">刪除</q-btn>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-4">
                  <div class="flex column items-start q-pa-xs textarea">
                    <span class="label">詳細說明</span>
                    <q-input outlined v-model="form.type" type="textarea" label="詳細說明" />
                  </div>
                </div>
              </div>
            </q-card>
            <div class="row q-mt-md">
              <div class="col-6 q-pa-xs">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">啟/停用</div>
                  <div class="flex column items-start q-pa-md">
                    <q-btn-toggle v-model="toggle" toggle-color="primary" :options="[
                      { label: '啟用', value: '0' },
                      { label: '未啟用', value: '1' }
                    ]" />
                  </div>
                </q-card>
              </div>
              <div class="col-6 q-pa-xs">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">服務</div>
                  <div class="flex column items-start q-pa-md">
                    <q-option-group v-model="group" type="checkbox" :options="options" class="flex">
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">金流類型</div>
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">幣別及限額設定</div>
                  <div class="flex column items-start q-pa-md">
                    <div class="flex items-center q-pa-xs">
                      <span class="label">支援幣別</span>
                      <q-select class="q-mx-md" dense outlined style="min-width: 135px;margin-right: 25px;"
                        v-model="form.type" :options="['All', 'Free', 'Paid']" label="美金" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                      <span class="label">存款限額</span>
                      <q-input outlined v-model="form.type" label="存款限額" />&nbsp;~&nbsp;
                      <q-input outlined v-model="form.type" label="存款限額" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                      <span class="label">出款限額</span>
                      <q-input outlined v-model="form.type" label="出款限額" />&nbsp;~&nbsp;
                      <q-input outlined v-model="form.type" label="出款限額" />
                    </div>
                  </div>
                </q-card>
              </div>
            </div>
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">開放總代</div>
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card textarea">
                  <div class="flex justify-start title text-white q-pa-md">備註</div>
                  <q-input outlined v-model="form.type" type="textarea" label="詳細說明" />
                </q-card>
              </div>
            </div>
            <div class="row justify-end q-mt-md q-pa-xs">
              <q-btn color="white" text-color="black" class="q-mr-md" v-close-popup>取消</q-btn>
              <q-btn color="primary">確認</q-btn>
            </div>
          </q-tab-panel>
          <q-tab-panel name="india" class="text-dark">
            <div class="flex justify-start title text-white q-pa-md title">前端資訊</div>
            <q-card class="my-card">
              <q-card-section class="flex flex-center">
                <q-tabs v-model="tab" narrow-indicator dense align="justify">
                  <q-tab class="text-primary" name="en-US" label="英" />
                  <q-tab class="text-primary" name="tai" label="泰" />
                  <q-tab class="text-primary" name="india" label="印" />
                </q-tabs>
                <span>套用到其他語系</span>
                <q-select class="q-mx-md" dense outlined style="min-width: 135px;margin-right: 25px;" v-model="form.type"
                  :options="['All', 'Free', 'Paid']" label="英文" />
                <q-btn color="primary">套用</q-btn>
              </q-card-section>
              <div class="row q-pa-md">
                <div class="col-8">
                  <div class="flex column items-start q-pa-xs">
                    <span class="label">支付商名稱</span>
                    <q-input outlined v-model="form.type" label="支付商名稱" />
                  </div>
                  <div class="row items-end">
                    <div class="col-5">
                      <div class="flex column items-start q-pa-xs">
                        <span class="label">LOGO</span>
                        <q-uploader url="http://localhost:4444/upload" style="max-width: 175px" />
                      </div>
                    </div>
                    <div class="col-4">
                      <div class="flex column items-start q-pa-xs">
                        <span>拖曳圖片至虛線區域或 點擊選取圖片</span>
                        <span>圖片尺寸200*80 px檔案大小10MB以內</span>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="flex column items-start q-pa-xs">
                        <q-btn color="primary">刪除</q-btn>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-4">
                  <div class="flex column items-start q-pa-xs textarea">
                    <span class="label">詳細說明</span>
                    <q-input outlined v-model="form.type" type="textarea" label="詳細說明" />
                  </div>
                </div>
              </div>
            </q-card>
            <div class="row q-mt-md">
              <div class="col-6 q-pa-xs">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">啟/停用</div>
                  <div class="flex column items-start q-pa-md">
                    <q-btn-toggle v-model="toggle" toggle-color="primary" :options="[
                      { label: '啟用', value: '0' },
                      { label: '未啟用', value: '1' }
                    ]" />
                  </div>
                </q-card>
              </div>
              <div class="col-6 q-pa-xs">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">服務</div>
                  <div class="flex column items-start q-pa-md">
                    <q-option-group v-model="group" type="checkbox" :options="options" class="flex">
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">金流類型</div>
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">幣別及限額設定</div>
                  <div class="flex column items-start q-pa-md">
                    <div class="flex items-center q-pa-xs">
                      <span class="label">支援幣別</span>
                      <q-select class="q-mx-md" dense outlined style="min-width: 135px;margin-right: 25px;"
                        v-model="form.type" :options="['All', 'Free', 'Paid']" label="美金" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                      <span class="label">存款限額</span>
                      <q-input outlined v-model="form.type" label="存款限額" />&nbsp;~&nbsp;
                      <q-input outlined v-model="form.type" label="存款限額" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                      <span class="label">出款限額</span>
                      <q-input outlined v-model="form.type" label="出款限額" />&nbsp;~&nbsp;
                      <q-input outlined v-model="form.type" label="出款限額" />
                    </div>
                  </div>
                </q-card>
              </div>
            </div>
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card">
                  <div class="flex justify-start title text-white q-pa-md">開放總代</div>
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
            <div class="row q-mt-md">
              <div class="col-12">
                <q-card class="my-card textarea">
                  <div class="flex justify-start title text-white q-pa-md">備註</div>
                  <q-input outlined v-model="form.type" type="textarea" label="詳細說明" />
                </q-card>
              </div>
            </div>
            <div class="row justify-end q-mt-md q-pa-xs">
              <q-btn color="white" text-color="black" class="q-mr-md" v-close-popup>取消</q-btn>
              <q-btn color="primary">確認</q-btn>
            </div>
          </q-tab-panel>
        </q-tab-panels>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
const tab = ref('en-US')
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
}</style>