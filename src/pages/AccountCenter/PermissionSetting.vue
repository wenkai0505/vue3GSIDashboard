<template>
  <q-page class="q-pa-sm">
    <q-card class="no-shadow" bordered>
      <div class="q-pb-md">
        <q-form class="q-gutter-md">
          <div class="row">
            <div class="flex items-center q-pa-xs">
              <span class="label">名稱</span>
              <q-input outlined v-model="text" label="名稱" />
            </div>

            <div class="flex items-center q-pa-xs">
              <q-btn color="primary">查詢</q-btn>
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
                color="secondary"
                label="新增"
                @click="openEditAccountDialog = true"
              />
            </div>
          </div>
        </q-form>
      </div>

      <q-card-section class="q-pa-none">
        <q-table :rows="data" :columns="columns" hide-bottom class="no-shadow">
          <template v-slot:body-cell-account="props">
            <q-td :props="props">
              <q-item style="max-width: 420px">
                <q-item-section>
                  <q-item-label
                    ><a @click="openEditAccountDialog = true">{{
                      props.row.account
                    }}</a></q-item-label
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

          <template v-slot:body-cell-Action="props">
            <q-td :props="props">
              <div class="q-pa-md q-gutter-sm">
                <q-btn
                  color="secondary"
                  label="編輯"
                  @click="openEditAccountDialog = true"
                />
                <q-btn
                  color="deep-orange"
                  glossy
                  label="刪除"
                  @click="openConfirmDialog = true"
                />
                <q-btn
                  color="primary"
                  @click="openEditAccountDialog = true"
                  label="複製"
                />
              </div>
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
    <q-dialog v-model="openEditAccountDialog">
      <q-card>
        <q-card-section>
          <div class="text-h6">新增/編輯帳號</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <p>TEST</p>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Decline" color="primary" v-close-popup />
          <q-btn flat label="Accept" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="openConfirmDialog" persistent>
      <q-card>
        <q-card-section class="row items-center">
          <!--<q-avatar icon="signal_wifi_off" color="primary" text-color="white" />-->
          <span class="q-ml-sm">永久刪除帳號是否繼續?</span>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="取消" color="primary" v-close-popup />
          <q-btn flat label="確定" color="primary" v-close-popup />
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
const openPermission = ref(false);

const text = ref('');
const form = ref({
  type: '',
});
const startDate = ref('');
const endDate = ref('');
const data = reactive([
  {
    no: '1',
    account: 'test1',
    username: 'test',
    permissionContent: '15',
    accountStatus: true,
    remark: '一般客服一般客服一般客服',
  },
  {
    no: '2',
    account: 'test1',
    username: 'test',
    permissionContent: '15',
    accountStatus: false,
    remark: 'test',
  },
]);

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
    name: 'Action',
    label: '功能',
    field: 'Action',
    sortable: false,
    align: 'center',
  },
  {
    name: 'remark',
    label: '備註',
    field: 'remark',
    sortable: false,
    align: 'center',
  },
];

const currentPage = ref(1);

export default defineComponent({
  name: 'PermissionSettingPage',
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
      openPermissionDialog,
      openPermission,
      startDate,
      endDate,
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
</style>
