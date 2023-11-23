<template>
  <q-page class="q-pa-sm">
    <q-card class="no-shadow bg-grey-2">
      <div class="q-pb-md q-ml-md q-pt-md">
        <q-form class="q-gutter-md">
          <div class="row">
            <div class="flex items-center q-pa-xs">
              <span class="label">帳號</span>
              <q-input outlined v-model="form.type" label="帳號" />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">停/啟用</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="form.type"
                :options="['All', '停', '啟用']"
                label="请选择"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">狀態</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="form.type"
                :options="['All', '已凍結', '未凍結']"
                class="float-right"
                label="请选择"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">權限等級</span>
              <q-select
                dense
                outlined
                style="min-width: 200px"
                v-model="form.type"
                :options="['All', '1', '2']"
                class="float-right"
                label="请选择"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">名稱</span>
              <q-input outlined v-model="text" label="名稱" />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">手機</span>
              <q-input outlined v-model="text" label="手機" />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">E-mail</span>
              <q-input outlined v-model="text" label="E-mail" />
            </div>

            <div class="flex items-center q-pa-xs">
              <q-btn class="purple_btn">查詢</q-btn>
            </div>
          </div>
        </q-form>
      </div>
      <q-separator></q-separator>

      <div class="q-pb-md">
        <q-form class="q-mt-lg">
          <div class="row justify-end q-mr-xl">
            <div class="flex">
              <q-btn
                class="purple_btn"
                label="新增"
                @click="openEditAccountDialog = true"
              />
            </div>
          </div>
        </q-form>
      </div>

      <q-card-section class="q-pa-none">
        <q-table
          :rows="data"
          :columns="columns"
          hide-bottom
          separator="cell"
          class="no-shadow"
        >
          <template v-slot:body-cell-account="props">
            <q-td :props="props">
              <q-item style="max-width: 420px">
                <q-item-section>
                  <q-item-label
                    ><a
                      class="nameEdit"
                      @click="openEditAccountDialog = true"
                      >{{ props.row.account }}</a
                    ></q-item-label
                  >
                </q-item-section>
              </q-item>
            </q-td>
          </template>
          <template v-slot:body-cell-permissionContent="props">
            <q-td :props="props">
              <q-btn
                @click="openPermissionDialog"
                color="primary"
                :label="props.row.permissionContent"
                size="12px"
              />
            </q-td>
          </template>
          <template v-slot:body-cell-accountStatus="props">
            <q-td :props="props">
              <q-toggle
                v-model="props.row.accountStatus"
                color="green"
                @click="ToggleChangeAccountStatus(props.row)"
              />
            </q-td>
          </template>
          <template v-slot:body-cell-statue="props">
            <q-td :props="props">
              <q-btn
                v-if="props.row.accountStatus == 0"
                color="primary"
                label="未凍結"
                size="12px"
              />
              <q-btn size="12px" v-else color="grey" glossy label="已凍結" />
            </q-td>
          </template>
          <template v-slot:body-cell-Action="props">
            <q-td :props="props">
              <div class="q-pa-md q-gutter-sm">
                <q-btn
                  flat
                  round
                  v-if="props.row.authstatue == 0"
                  @click="openConfirmAuthDialog = true"
                  icon="lock_outline"
                />
                <q-btn
                  v-else
                  flat
                  round
                  @click="openAuthDialog = true"
                  icon="no_encryption"
                />

                <q-btn
                  flat
                  round
                  @click="openEditAccountDialog = true"
                  icon="edit"
                />
                <q-btn
                  flat
                  round
                  @click="openConfirmDialog = true"
                  icon="delete"
                />
              </div>
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>

    <q-dialog v-model="openEditAccountDialog">
      <q-card class="my-card bg-grey-2" style="min-width: 600px">
        <q-card-section class="bg-primary text-white q-py-sm">
          <div class="text-h6">新增/編輯帳號</div>
        </q-card-section>

        <q-separator />
        <div class="q-pa-md row">
          <q-card class="my-card col-5 q-ml-md">
            <q-card-section class="bg-primary text-white q-pa-sm">
              <div>帳號</div>
            </q-card-section>
            <q-separator />
            <q-card-actions align="left">
              <q-input
                outlined
                v-model="form.type"
                label="帳號"
                style="min-width: 100%"
              />
              <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
            </q-card-actions>
          </q-card>
          <q-card class="my-card col-5 q-ml-xl">
            <q-card-section class="bg-primary text-white q-pa-sm">
              <div>修改密碼</div>
            </q-card-section>
            <q-separator />
            <q-card-actions align="left">
              <q-input
                outlined
                v-model="form.type"
                label="密碼"
                style="min-width: 100%"
              />
              <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
            </q-card-actions>
          </q-card>
        </div>
        <div class="q-pa-md row">
          <q-card class="my-card col-3 q-ml-md">
            <q-card-section class="bg-primary text-white q-pa-sm">
              <div>啟/停用</div>
            </q-card-section>
            <q-separator />
            <q-card-actions align="center">
              <q-btn-toggle
                v-model="dialogData.accountStatus"
                toggle-color="primary"
                :options="[
                  { label: '啟用', value: '0' },
                  { label: '未啟用', value: '1' },
                ]"
              />
            </q-card-actions>
          </q-card>
          <q-card class="my-card col-3 q-ml-xl">
            <q-card-section class="bg-primary text-white q-pa-sm">
              <div>帳號狀態</div>
            </q-card-section>
            <q-separator />
            <q-card-actions align="center">
              <q-btn-toggle
                v-model="dialogData.accountStatus"
                toggle-color="primary"
                :options="[
                  { label: '未凍結', value: '0' },
                  { label: '已凍結', value: '1' },
                ]"
              />
            </q-card-actions>
          </q-card>
          <q-card class="my-card col-3 q-ml-xl">
            <q-card-section class="bg-primary text-white q-pa-sm">
              <div>驗證綁定</div>
            </q-card-section>
            <q-separator />
            <q-card-actions align="center">
              <q-btn-toggle
                v-model="dialogData.accountStatus"
                toggle-color="primary"
                :options="[
                  { label: '綁定', value: '0' },
                  { label: '解除綁定', value: '1' },
                ]"
              />
            </q-card-actions>
          </q-card>
        </div>
        <div class="q-pa-md row">
          <q-card class="my-card col-11 q-ml-md">
            <q-card-section class="bg-primary text-white q-pa-sm">
              <div>權限資訊</div>
            </q-card-section>
            <q-separator />
            <q-card class="my-card col-12 q-ml-md">
              <div class="flex items-center q-pa-md">
                <span class="label">權限等級</span>
                <q-select
                  dense
                  outlined
                  style="min-width: 200px"
                  v-model="form.type"
                  :options="['All', '1', '2']"
                  class="float-right"
                  label="请选择"
                />
              </div>
              <div class="col-5"></div>
            </q-card>
            <div class="q-pa-md row">
              <div class="my-card col-6 q-ml-md">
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
              <div class="q-pl-xl">
                <p class="q-mb-sm">統計報表</p>
                <div class="q-mb-sm q-pa-xs bg-gray">現金報表-<a>查看</a></div>
                <div class="q-mb-sm q-pa-xs bg-gray">投注報表-<a>查看</a></div>
                <div class="q-mb-sm q-pa-xs bg-gray">用戶報表-<a>查看</a></div>
              </div>

              <div class="my-card col-6 q-ml-md">
                <p class="q-mb-sm">代理管理</p>
                <div class="q-mb-sm q-pa-xs bg-gray">
                  代帳號管理-<a>查看</a>/<a>編輯</a>
                </div>
                <div class="q-mb-sm q-pa-xs bg-gray">
                  權限設定-<a>查看</a>/<a>編輯</a>
                </div>
              </div>
              <div class="q-pl-xl">
                <p class="q-mb-sm">工單查詢</p>
                <div class="q-mb-sm q-pa-xs bg-gray">工單查詢-<a>查看</a></div>
              </div>
            </div>
          </q-card>
        </div>

        <div class="q-pa-md row">
          <q-card class="my-card col-11 q-ml-md">
            <q-card-section class="bg-primary text-white q-pa-sm">
              <div>帳號資訊</div>
            </q-card-section>
            <q-separator />
            <q-card class="my-card col-11 q-ml-md">
              <div class="row">
                <div class="col-4">
                  <div class="flex items-center q-pa-md">
                    <div class="label">名稱</div>
                    <q-input outlined v-model="form.type" label="名稱" />
                  </div>
                </div>
                <div class="col-4">
                  <div class="flex items-center q-pa-md">
                    <div class="label">手機</div>
                    <q-input outlined v-model="form.type" label="手機" />
                  </div>
                </div>
                <div class="col-4">
                  <div class="flex items-center q-pa-md">
                    <div class="label">E-mail</div>
                    <q-input outlined v-model="form.type" label="E-mail" />
                  </div>
                </div>
              </div>
              <div class="row q-pa-md textarea">
                <div class="col-12">
                  <div class="label">備註</div>
                  <q-input
                    outlined
                    v-model="form.type"
                    type="textarea"
                    label="詳細說明"
                  />
                </div>
              </div>
            </q-card>
          </q-card>
        </div>
        <q-card-actions align="center">
          <q-btn outline label="取消" class="cancel_btn" v-close-popup />
          <q-btn label="確定" class="sure_btn" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="openConfirmDialog" persistent>
      <q-card class="bg-grey-2">
        <q-card-section class="row items-center">
          <!--<q-avatar icon="signal_wifi_off" color="primary" text-color="white" />-->
          <span class="q-ml-sm">永久刪除帳號是否繼續?</span>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn outline label="取消" class="cancel_btn" v-close-popup />
          <q-btn label="確定" class="sure_btn" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
    <q-dialog v-model="openConfirmAuthDialog" persistent>
      <q-card class="bg-grey-2">
        <q-card-section class="row items-center">
          <!--<q-avatar icon="signal_wifi_off" color="primary" text-color="white" />-->
          <span class="q-ml-sm">是否解除綁定?</span>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn outline label="取消" class="cancel_btn" v-close-popup />
          <q-btn label="確定" class="sure_btn" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!--綁定Auth-->
    <q-dialog v-model="openAuthDialog">
      <q-card class="bg-grey-2">
        <q-card-section class="blue q-py-sm">
          <div class="text-h6">綁定authenticator</div>
        </q-card-section>

        <q-separator />

        <q-card-section>
          <q-form class="q-gutter-md">
            <div class="flex q-pa-xs">
              <span class="label">掃描二維碼</span>
              <q-img
                src="https://cdn.quasar.dev/img/chicken-salad.jpg"
                style="width: 67%"
              />
            </div>
            <div class="flex items-center q-pa-xs">
              <span class="label">輸入動態碼</span>
              <q-input outlined v-model="form.type" label="帳號" />
            </div>
          </q-form>
        </q-card-section>

        <q-separator />

        <q-card-actions align="right">
          <q-btn outline label="取消" class="cancel_btn" v-close-popup />
          <q-btn label="確定" class="sure_btn" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
    <PermissionDialog v-model="openPermission" />
  </q-page>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from 'vue';
import PermissionDialog from '/src/pages/AccountCenter/components/PermissionDialog.vue';

const openEditAccountDialog = ref(false);
const openConfirmDialog = ref(false);
const openConfirmAuthDialog = ref(false);
const openPermission = ref(false);
const openAuthDialog = ref(false);
const text = ref('');
const form = ref({
  type: '',
});

const data = reactive([
  {
    no: '1',
    account: 'test1',
    username: 'test',
    regtime: '2023-01-01',
    level: 'admin',
    permissionContent: '15',
    accountStatus: true,
    statue: 1,
    authstatue: 1,
  },
  {
    no: '2',
    account: 'test1',
    username: 'test',
    regtime: '2023-01-01',
    level: 'admin',
    permissionContent: '15',
    accountStatus: false,
    statue: 0,
    authstatue: 0,
  },
]);
const dialogData = reactive({
  accountStatus: false,
});

const columns = [
  { name: 'no', label: 'No.', field: 'no', sortable: false, align: 'center' },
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
    name: 'regtime',
    label: '新增時間',
    field: 'regtime',
    sortable: false,
    align: 'center',
  },
  {
    name: 'level',
    label: '權限等級',
    field: 'level',
    sortable: false,
    align: 'center',
  },
  {
    name: 'permissionContent',
    label: '權限內容',
    field: 'permissionContent',
    sortable: false,
    align: 'center',
  },
  {
    name: 'accountStatus',
    label: '啟/停用',
    field: 'accountStatus',
    sortable: false,
    align: 'center',
  },
  {
    name: 'statue',
    label: '狀態',
    field: 'statue',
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

const currentPage = ref(1);

export default defineComponent({
  name: 'AccountPage',
  components: { PermissionDialog },
  setup() {
    const ToggleChangeAccountStatus = (row: any) => {
      console.log(row.accountStatus);
      row.accountStatus = !row.accountStatus;
    };
    const openPermissionDialog = () => {
      openPermission.value = true;
    };
    return {
      data,
      columns,
      form,
      text,
      currentPage,
      ToggleChangeAccountStatus,
      openEditAccountDialog,
      openConfirmDialog,
      openConfirmAuthDialog,
      openPermissionDialog,
      openPermission,
      openAuthDialog,
      dialogData,
    };
  },
});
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

.table-pagination {
  ::v-deep(.q-field__control) {
    width: 100px;
  }

  span {
    margin: 0 1vw;
  }
}
.q_datapick {
  height: 40px;
  ::v-deep(.q-field__append) {
    height: 100% !important;
  }
}
.textarea {
  ::v-deep(.q-field__control) {
    height: 180px;
  }
}
.my-card {
  .bg-primary {
    background: #5d77e0 !important;
  }
}
.blue {
  color: white;
  background: #5d77e0 !important;
}
.text-h6 {
  font-size: 1.01rem;
}
.nameEdit {
  cursor: pointer;
  color: #237bf9;
}
.purple_btn {
  background-color: #642eca;
  color: white;
}
.cancel_btn {
  color: #0d0df8;
}
.sure_btn {
  background-color: #0d0df8;
  color: white;
}
.bg-gray {
  background-color: lightgray;
}
::v-deep(.q-table) {
  thead,
  tr,
  th,
  td {
    border-color: white;
  }
  thead {
    background-color: #0d0df8 !important;
    color: #fff;
    border-color: red;
  }
  tbody {
    tr {
      &:nth-child(even) {
        background-color: #eaebf0 !important;
      }
      &:hover {
        background-color: #c1caff !important;
      }
    }
  }
}
</style>
