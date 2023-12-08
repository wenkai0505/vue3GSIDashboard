<template>
    <q-page class="q-pa-sm">
        <q-card class="no-shadow bg-grey-2">
            <div class="q-pb-md q-ml-md q-pt-md">
                <q-form class="q-gutter-md">
                    <div class="row">
                        <div class="flex items-center q-pa-xs">
                            <q-input outlined v-model="text" label="名稱" />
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
                            <q-btn class="purple_btn" label="新增" @click="openEditAccountDialog = true" />
                        </div>
                    </div>
                </q-form>
            </div>

            <q-card-section class="q-pa-none">
                <q-table :rows="data" :columns="columns" hide-bottom separator="cell" class="no-shadow">
                    <template v-slot:body-cell-account="props">
                        <q-td :props="props">
                            <q-item style="max-width: 420px">
                                <q-item-section>
                                    <q-item-label><a @click="openEditPerrmissionDialog">{{
                                        props.row.account
                                    }}</a></q-item-label>
                                </q-item-section>
                            </q-item>
                        </q-td>
                    </template>
                    <template v-slot:body-cell-permissionContent="props">
                        <q-td :props="props">
                            <q-btn @click="openPermissionDialog" color="primary" :label="props.row.permissionContent" size="12px" />
                        </q-td>
                    </template>
                    <template v-slot:body-cell-accountStatus="props">
                        <q-td :props="props">
                            <q-toggle v-model="props.row.accountStatus" color="green" @click="ToggleChangeAccountStatus(props.row)" />
                        </q-td>
                    </template>

                    <template v-slot:body-cell-Action="props">
                        <q-td :props="props">
                            <div class="action-area">
                                <q-btn flat round @click="openEditPerrmissionDialog" icon="edit" size="sm" />
                                <q-btn flat round icon="delete" @click="openConfirmDialog = true" size="sm" />
                                <q-btn flat round icon="content_copy" @click="openEditPerrmissionDialog" size="sm" />
                            </div>
                        </q-td>
                    </template>
                </q-table>
            </q-card-section>
        </q-card>

        <q-dialog v-model="openConfirmDialog" persistent>
            <q-card>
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

        <q-dialog v-model="openEditPerrmission">
            <q-card class="my-card" style="min-width: 700px">
                <q-card-section class="bg-primary text-white">
                    <div class="text-h6">新增/編輯權限</div>
                </q-card-section>

                <q-separator />
                <div class="q-pa-md row">
                    <q-card class="my-card col-5 q-ml-md">
                        <q-card-section class="bg-primary text-white q-pa-sm">
                            <div>名稱</div>
                        </q-card-section>
                        <q-separator />
                        <q-card-actions align="left">
                            <q-input outlined v-model="form.type" label="名稱" style="min-width: 100%" />
                        </q-card-actions>
                    </q-card>
                    <q-card class="my-card col-5 q-ml-xl">
                        <q-card-section class="bg-primary text-white q-pa-sm">
                            <div>備註</div>
                        </q-card-section>
                        <q-separator />
                        <q-card-actions align="left">
                            <q-input outlined v-model="form.type" label="備註" style="min-width: 100%" />
                        </q-card-actions>
                    </q-card>
                </div>

                <div class="q-pa-md row">
                    <q-card class="my-card col-11 q-ml-md">
                        <div class="q-pa-md row">
                            <div class="my-card col-5 q-ml-md">
                                <div class="q-mb-xs bg-gray q-pt-sm">
                                    <span class="q-mb-xs q-ma-sm">帳號管理</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex" color="cyan">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>

                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">總代帳號管理</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                                <q-separator />
                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">權限設定</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                                <q-separator />
                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">操作紀錄</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                            </div>

                            <div class="my-card col-5 q-ml-xl">
                                <div class="q-mb-xs bg-gray q-pt-sm">
                                    <span class="q-mb-xs q-ma-sm">代理管理</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex" color="cyan">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>

                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">代理帳號管理</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                                <q-separator />
                                <div class="q-mb-xs bg-gray q-pt-sm">
                                    <span class="q-mb-xs q-ma-sm">公告管理</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex" color="cyan">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>

                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">最新公告</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                            </div>
                            <!--end-->

                            <div class="my-card col-5 q-ml-md">
                                <div class="q-mb-xs bg-gray q-pt-sm">
                                    <span class="q-mb-xs q-ma-sm">統計報表</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex" color="cyan">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>

                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">現金報表</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                                <q-separator />
                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">投注報表</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                                <q-separator />
                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">用戶報表</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                            </div>
                            <!--end-->
                            <div class="my-card col-5 q-ml-xl">
                                <div class="q-mb-xs bg-gray q-pt-sm">
                                    <span class="q-mb-xs q-ma-sm">文檔下載</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex" color="cyan">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>

                                <div class="q-mb-xs">
                                    <span class="q-ma-sm">文檔下載</span>
                                    <q-option-group v-model="group" type="checkbox" :options="options1" class="flex">
                                        <template v-slot:label="opt">
                                            <div class="row items-start">
                                                <span>{{ opt.label }}</span>
                                            </div>
                                        </template>
                                    </q-option-group>
                                </div>
                            </div>
                            <!--end-->
                        </div>
                    </q-card>
                </div>

                <q-card-actions align="center">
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
const openPermission = ref(false);
const openEditPerrmission = ref(false);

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
        const openEditPerrmissionDialog = () => {
            openEditPerrmission.value = true;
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
            openEditPerrmissionDialog,
            openEditPerrmission,
            openPermission,
            startDate,
            endDate,
            group: ref(['1']),
            options1: [
                {
                    value: '1',
                    label: '查看',
                },
                {
                    value: '2',
                    label: '編輯',
                },
                {
                    value: '3',
                    label: '匯出',
                },
            ],
            options2: [
                {
                    value: '1',
                    label: '查看',
                },
                {
                    value: '2',
                    label: '編輯',
                },
            ],
            options3: [
                {
                    value: '1',
                    label: '查看',
                },
            ],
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

.bg-gray {
    background-color: #0d0df8;
    color: white;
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

.my-card {
    .bg-primary {
        background: #0d0df8 !important;
    }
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
                background-color: #EAEBF0 !important;
            }

            &:hover {
                background-color: #c1caff !important;
            }
        }
    }
}
</style>
