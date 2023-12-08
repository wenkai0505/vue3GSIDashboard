<template>
    <q-page padding>
        <q-slide-transition>
            <div class="search-container q-mb-md" v-if="visible">
                <div class="search-area">
                    <div class="first-item">
                        <q-input class="input" v-model="form.type" label="帳號" dense outlined />
                        <q-select class="input" v-model="form.type" :options="['All', '停', '啟用']" label="请选择" dense outlined />
                        <q-input class="input" v-model="form.type" outlined dense :options="['All', '已凍結', '未凍結']" label="狀態" />
                        <q-input class="input" v-model="form.type" outlined dense label="權限等級" />
                        <q-input class="input" v-model="form.type" outlined dense label="名稱" />
                        <q-input class="input" v-model="form.type" outlined dense label="手機" />
                        <q-input class="input" v-model="form.type" outlined dense label="Email" />
                    </div>
                    <div class="second-item">
                        <q-btn class="button" color="purple">查詢</q-btn>
                    </div>
                </div>
            </div>
        </q-slide-transition>

        <div class="visible-area q-mb-md">
            <div @click="toggleVisibility" v-if="visible">
                隱藏
                <q-icon class="icon" name="keyboard_arrow_down" />
            </div>
            <div @click="toggleVisibility" v-else>
                顯示
                <q-icon class="icon" name="keyboard_arrow_down" />
            </div>
        </div>

        <div class="button-area q-mb-md">
            <q-btn @click="openEditAccountDialog" color="secondary">新增</q-btn>
        </div>

        <q-card-section class="q-pa-none">
            <q-table :rows="tableData" :columns="tableColumn" hide-bottom separator="cell" class="no-shadow">
                <template v-slot:body-cell-account="props">
                    <q-td :props="props">
                        <a class="nameEdit" @click="openEditAccountDialog">{{ props.row.account
                        }}</a>

                    </q-td>
                </template>
                <template v-slot:body-cell-permissionContent="props">
                    <q-td :props="props">
                        <q-btn @click="openPermissionDialog" color="primary" :label="props.row.permissionContent" size="12px" />
                    </q-td>
                </template>
                <template v-slot:body-cell-accountStatus="props">
                    <q-td :props="props">
                        <q-toggle v-model="props.row.accountStatus" color="green" />
                    </q-td>
                </template>
                <template v-slot:body-cell-statue="props">
                    <q-td :props="props">
                        <q-btn v-if="props.row.accountStatus == 0" color="primary" label="未凍結" size="12px" />
                        <q-btn size="12px" v-else color="grey" glossy label="已凍結" />
                    </q-td>
                </template>
                <template v-slot:body-cell-Action="props">
                    <q-td :props="props">
                        <div class="action-area">
                            <q-btn flat round v-if="props.row.authstatue == 0" @click="openConfirmAuthDialog" icon="lock_outline" size="sm" />
                            <q-btn v-else flat round @click="openConfirmAuthDialog" icon="no_encryption" size="sm" />
                            <q-btn flat round @click="openEditAccountDialog" icon="edit" size="sm" />
                            <q-btn flat round @click="openConfirmAuthDialog" icon="delete" size="sm" />
                        </div>

                    </q-td>
                </template>
            </q-table>
        </q-card-section>

        <q-dialog v-model="openEdit">
            <q-card class="custom-modal">
                <div class="title text-h6 q-px-lg q-py-md">新增/編輯帳號</div>
                <q-scroll-area class="q-px-lg" style="height: 450px; max-height: 450px; margin-right: 2px">
                    <div class="two-col-grid">
                        <q-card>
                            <div class="custom-card-title q-pa-sm">帳號</div>
                            <q-card-section>
                                <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                                <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
                            </q-card-section>
                        </q-card>
                        <q-card class="col-4">
                            <div class="custom-card-title q-pa-sm">修改密碼</div>
                            <q-card-section>
                                <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                                <div class="text-red">禁止輸入( ) / ' * #等特殊字元</div>
                            </q-card-section>
                        </q-card>
                    </div>
                    <div class="three-col-grid">
                        <q-card>
                            <div class="custom-card-title q-pa-sm">啟/停用</div>
                            <q-card-section>
                                <q-btn-toggle v-model="form.type" toggle-color="primary" :options="[
                                    { label: '啟用', value: '0' },
                                    { label: '未啟用', value: '1' },
                                ]" />
                            </q-card-section>
                        </q-card>
                        <q-card>
                            <div class="custom-card-title q-pa-sm">帳號狀態</div>
                            <q-card-section>
                                <q-btn-toggle v-model="form.type" toggle-color="primary" :options="[
                                    { label: '未凍結', value: '0' },
                                    { label: '已凍結', value: '1' },
                                ]" />
                            </q-card-section>
                        </q-card>
                        <q-card>
                            <div class="custom-card-title q-pa-sm">二次驗證綁定</div>
                            <q-card-section>
                                <q-btn-toggle v-model="form.type" toggle-color="primary" :options="[
                                    { label: '綁定', value: '0' },
                                    { label: '解除綁定', value: '1' },
                                ]" />
                            </q-card-section>
                        </q-card>
                    </div>

                    <div class="q-pb-lg">
                        <q-card class="col-12">
                            <div class="custom-card-title q-pa-sm">帳號</div>
                            <q-card-section>
                                <div class="two-col-grid input-col-grid">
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
                                    <div class="flex-column">
                                        <div class="custom-box-label">代理管理</div>
                                        <button class="custom-box">代帳號管理-查看/編輯</button>
                                        <button class="custom-box">權限設定-查看/編輯</button>
                                    </div>
                                    <div class="flex-column">
                                        <div class="custom-box-label">統計報表</div>
                                        <button class="custom-box">工單查詢-查看</button>
                                    </div>
                                </div>
                            </q-card-section>
                        </q-card>
                    </div>

                    <div class="q-pb-lg">
                        <q-card>
                            <div class="custom-card-title q-pa-sm">帳號資訊</div>
                            <q-card-section>
                                <div class="three-col-grid input-col-grid">
                                    <div>
                                        <div>名稱</div>
                                        <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                                    </div>
                                    <div>
                                        <div>手機</div>
                                        <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                                    </div>
                                    <div>
                                        <div>Email</div>
                                        <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />
                                    </div>
                                </div>
                                <div>Remark</div>
                                <q-input v-model="form.type" class="custom-input q-pb-sm" outlined />

                            </q-card-section>
                        </q-card>
                    </div>
                </q-scroll-area>

                <div class="button-grid q-px-lg q-py-md">
                    <q-btn label="確定" class="button-submit col-5" v-close-popup />
                    <q-btn outline label="取消" class="button-cancel col-5" v-close-popup />
                </div>
            </q-card>
        </q-dialog>

        <q-dialog v-model="openConfirm" persistent>
            <q-card class="bg-grey-2">
                <q-card-section class="row items-center">
                    <!--<q-avatar icon="signal_wifi_off" color="primary" text-color="white" />-->
                    <span class="q-ml-sm">永久刪除帳號是否繼續?</span>
                </q-card-section>
                <div class="button-grid q-px-lg q-py-md">
                    <q-btn label="確定" class="button-submit col-5" v-close-popup />
                    <q-btn outline label="取消" class="button-cancel col-5" v-close-popup />
                </div>
            </q-card>
        </q-dialog>
        <q-dialog v-model="openConfirm" persistent>
            <q-card class="bg-grey-2">
                <q-card-section class="row items-center">
                    <!--<q-avatar icon="signal_wifi_off" color="primary" text-color="white" />-->
                    <span class="q-ml-sm">是否解除綁定?</span>
                </q-card-section>

                <div class="button-grid q-px-lg q-py-md">
                    <q-btn label="確定" class="button-submit col-5" v-close-popup />
                    <q-btn outline label="取消" class="button-cancel col-5" v-close-popup />
                </div>
            </q-card>
        </q-dialog>

        <q-dialog v-model="openAuth">
            <q-card class="custom-modal" style="width: 350px">
                <div class="title text-h6 q-px-lg q-py-md">新增/編輯帳號</div>

                <q-form class="q-px-lg">
                    <div class="q-mb-md">
                        <div class="label q-mb-xs">掃描二維碼</div>
                        <q-img src="https://cdn.quasar.dev/img/chicken-salad.jpg" style="width: 100%; border-radius: 4px;" />
                    </div>
                    <div class="q-mb-md">
                        <div class="label q-mb-xs">輸入動態碼</div>
                        <q-input outlined v-model="form.type" label="帳號" />
                    </div>
                </q-form>

                <div class="button-grid q-px-lg q-py-md">
                    <q-btn label="確定" class="button-submit col-5" v-close-popup />
                    <q-btn outline label="取消" class="button-cancel col-5" v-close-popup />
                </div>
            </q-card>
        </q-dialog>
        <PermissionDialog v-model="openPermission" />
        <ListPagination />

    </q-page>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import PermissionDialog from './components/PermissionDialog.vue';
import ListPagination from 'src/components/paginations/ListPagination.vue';

const openEdit = ref(false);
const openConfirm = ref(false);
const openPermission = ref(false);
const openAuth = ref(false);

const form = ref({
    type: '',
});

const tableData = reactive([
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

const tableColumn = [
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

const visible = ref(true)

const toggleVisibility = () => {
    visible.value = !visible.value
}

const openEditAccountDialog = () => {
    openEdit.value = true;
}

const openConfirmAuthDialog = () => {
    openConfirm.value = true;
}

const openPermissionDialog = () => {
    openPermission.value = true;
}

const openAuthDialog = () => {
    openAuthDialog.value = true;
}
</script>

<style scoped>
.q-dialog__inner>div::-webkit-scrollbar {
    display: none;
}

.custom-modal {
    width: 700px;
    background: #F5F6FF;
    border-radius: 12px;
}

.custom-modal .title {
    color: #553B85;
}

.custom-modal label {
    color: #505050;
}

:deep(.q-card) {
    background: #eaebf8;
    border-radius: 8px !important;
}

.two-col-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 24px;
}

.three-col-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 20px;
    margin-bottom: 24px;

}

@media screen and (max-width: 600px) {

    .two-col-grid,
    .three-col-grid {
        grid-template-columns: 1fr;
    }

    .input-col-grid {
        grid-template-columns: 1fr 1fr !important;
    }
}

.custom-card-title {
    background: #553B85;
    color: #F5F6FF;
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
    color: #553B85;
}

.custom-box {
    background: white;
    border: none;
    border-radius: 4px;
    margin-bottom: 4px;
    padding: 2px 8px;
    text-align: left;
    cursor: pointer;
}

:deep(.q-editor__toolbar-group) {
    display: flex;
}

:deep(.q-scrollarea__content) {
    position: unset !important;
}

:deep(.q-dialog__inner>div) {
    overflow: unset !important;
}

:deep(.q-dialog__inner--minimized>div) {
    max-height: none !important;
}

.q-form label {
    color: #505050;
}

.nameEdit {
    cursor: pointer;
    color: #0D0DF8;
}
</style>