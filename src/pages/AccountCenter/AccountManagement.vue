<template>
  <q-page class="q-pa-sm">
    <q-card class="no-shadow" bordered>
      <!--<q-card-section>
        <div class="text-h6 text-grey-8">
          Inline Actions
          <q-btn
            label="Export"
            class="float-right text-capitalize text-indigo-8 shadow-3"
            icon="person"
          />
        </div>-->

      <!---<div class="top-bar el-row is-justify-between el-row--flex">
          <div class="top-bar-sub-left el-col el-col-24">
            <div class="row filter-items">
              <div class="filter-item">
                <span class="label"> 状态 </span>
                <div class="el-input el-input--mini el-input--suffix">
                  <q-input
                    class="select_flex"
                    outlined bg-color="white"
                    v-model="text"
                    label="请输入内容"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row justify-center search_tool">
          <q-col class="col-md-3 q-mr-sm flex-container">
            <label style="margin-right: 8px">帳號</label>
            <q-input
              class="select_flex"
              outlined bg-color="white"
              v-model="text"
              label="请输入内容"
            />
          </q-col>
          <q-col class="col-md-3 q-mr-sm flex-container">
            <label style="margin-right: 8px">停/啟用</label>
            <q-select
              class="select_flex"
              outlined bg-color="white"
              v-model="model"
              :options="options"
              label="请选择"
            />
          </q-col>
          <q-col class="col-md-2 q-mr-sm flex-container">
            <label style="margin-right: 8px">狀態</label>
            <q-select
              class="select_flex"
              outlined bg-color="white"
              v-model="model"
              :options="options"
              label="请选择"
            />
          </q-col>
          <q-col class="col-md-2 q-mr-sm flex-container">
            <label style="margin-right: 8px">權限等級</label>
            <q-select
              outlined bg-color="white"
              v-model="model"
              :options="options"
              label="outlined bg-color="white""
              class="select_flex"
            />
          </q-col>
        </div>
        <div class="row justify-center search_tool q-mt-sm">
          <q-col class="col-md-2 q-mr-sm flex-container">
            <label style="margin-right: 8px">名稱</label>
            <q-input
              class="select_flex"
              outlined bg-color="white"
              v-model="text"
              label="请输入内容"
            />
          </q-col>
          <q-col class="col-md-2 q-mr-sm flex-container">
            <label style="margin-right: 8px">手機</label>
            <q-input
              class="select_flex"
              outlined bg-color="white"
              v-model="text"
              label="请输入内容"
            /> </q-col
          ><q-col class="col-md-2 q-mr-sm flex-container">
            <label style="margin-right: 8px">E-mail</label>
            <q-input
              class="select_flex"
              outlined bg-color="white"
              v-model="text"
              label="请输入内容"
            />
          </q-col>
        </div>
      </q-card-section>-->
      <q-separator></q-separator>
      <q-card-section class="q-pa-none">
        <q-table
          :rows="data"
          row-key="no"
          :columns="columns"
          hide-bottom
          class="no-shadow"
          selection="multiple"
        >
          <template v-slot:body-cell-account="props">
            <q-td :props="props">
              <q-item style="max-width: 420px">
                <q-item-section>
                  <q-item-label
                    ><a @click="editAccountDialog = true">{{
                      props.row.account
                    }}</a></q-item-label
                  >
                </q-item-section>
              </q-item>
            </q-td>
          </template>
          <template v-slot:body-cell-permissionContent="props">
            <q-td :props="props">
              <q-btn color="primary" :label="props.row.permissionContent" />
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

          <q-btn color="primary" label="Primary" />
          <template v-slot:body-cell-Action="props">
            <q-td :props="props">
              <q-btn icon="edit" size="sm" flat dense />
              <q-btn icon="delete" size="sm" class="q-ml-sm" flat dense />
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
    <!---->
    <q-dialog v-model="editAccountDialog">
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
  </q-page>
</template>

<script>
import { defineComponent, ref } from 'vue';

const editAccountDialog = ref(false);
const data = [
  {
    no: '1',
    account: 'test1',
    username: 'test',
    regtime: '2023-01-01',
    level: 'admin',
    permissionContent: '15',
    accountStatus: true,
    statue: 1,
  },
  {
    no: '2',
    account: 'test1',
    username: 'test',
    regtime: '2023-01-01',
    level: 'admin',
    permissionContent: '15',
    accountStatus: false,
    statue: 1,
  },
];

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

export default defineComponent({
  name: 'TableActions',
  setup() {
    const ToggleChangeAccountStatus = (row) => {
      row.accountStatus = !row.accountStatus;
    };
    return {
      data,
      columns,
      ToggleChangeAccountStatus,
      editAccountDialog,
    };
  },
});
</script>

<style lang="scss">
.search_tool {
  .flex-container {
    display: flex;
    align-items: center;
    width: 200px;
  }
  .select_flex {
    min-width: '0';
    flex: 1;
  }
}
</style>
