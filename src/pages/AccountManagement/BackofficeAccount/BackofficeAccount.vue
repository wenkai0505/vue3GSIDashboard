<!-- eslint-disable vue/multi-word-component-names -->
<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
    <div>
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData"
            :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize"
            :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event"
            @update:selected="handleSelectedRows" @open:dialog="openEditAccountDialog">

            <template v-slot:body-cell-accountStatus="props">
                <q-td :props="props">
                    <q-toggle v-model="props.row.accountStatus" color="green" />
                </q-td>
            </template>
            <template v-slot:body-cell-status="props">
                <q-td :props="props">
                    <q-btn v-if="props.row.accountStatus == 0" color="primary" label="未凍結" size="12px" />
                    <q-btn size="12px" v-else color="grey" glossy label="已凍結" />
                </q-td>
            </template>

            <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                    <div class="action-area">
                        <q-btn flat round v-if="props.row.authstatue == 0" @click="openConfirmAuthDialog"
                            icon="lock_outline" size="sm" />
                        <q-btn v-else flat round @click="openConfirmAuthDialog" icon="no_encryption" size="sm" />
                        <q-btn flat round @click="openEditAccountDialog" icon="edit" size="sm" />
                        <q-btn flat round @click="openConfirmAuthDialog" icon="delete" size="sm" />
                    </div>
                </q-td>
            </template>

        </table-shared>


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


    </div>
</template>
  
<script lang="ts">
import { defineComponent, ref } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';


export default defineComponent({
    components: {
        TableShared,
    },
    setup() {

        const openEdit = ref(false);
        const openConfirm = ref(false);
        const openPermission = ref(false);

        const form = ref({
            type: '',
        });

        const handleSelectedRows = (selectedRows: any) => {
            console.log(selectedRows);
        }


        interface HoverStates {
            [key: string]: boolean;
        }

        // Then use the interface to define hoverStates
        const hoverStates = ref<HoverStates>({});

        // Inside the init function or where you fetch the table data
        const initHoverStates = (rows: any[]) => {
            hoverStates.value = rows.reduce((acc: { [x: string]: boolean; }, row: { id: string | number; }) => {
                acc[row.id] = false;
                return acc;
            }, {});
        };

        const tableColumn: TableColumn[] = [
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
                dataType: 'custom'
            },
            {
                name: 'status',
                label: '狀態',
                field: 'status',
                sortable: false,
                align: 'center',
                dataType: 'custom'
            },
            {
                name: 'actions',
                label: '功能',
                field: 'actions',
                sortable: false,
                align: 'center',
                dataType: 'custom'
            },
        ];

        const searchColumn: SearchColumn[] = [
            {
                name: 'product_type',
                label: '類型',
                field: 'product_type',
                align: 'center',
                inputType: 'select',
                options: ['CNY', 'USD', 'TNY']
            },
            {
                name: 'product',
                label: '對象',
                field: 'product',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'contact',
                label: '關鍵字',
                field: 'contact',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'product',
                label: '停/啟用',
                field: 'product',
                align: 'center',
                inputType: 'select',
                options: ['Slot', 'Bbin', 'Cq9']
            },
            {
                name: 'date',
                label: '日期',
                field: 'date',
                align: 'center',
                inputType: 'range',
            }
        ];


        // Create a function that fetches data
        const fetchDataFunction = (params: { offset: number; limit: number }) => {
            const data = generateMockData(100, tableColumn);
            return Promise.resolve({
                results: data.slice(params.offset, params.offset + params.limit),
                total: data.length
            });
        };



        const {
            loading,
            tableData,
            currentPage,
            currentPageSize,
            totalSize,
            fetchTableData
        } = useTable(fetchDataFunction);

        fetchTableData().then(() => {
            initHoverStates(tableData.value);
        });


        const openEditAccountDialog = () => {
            openEdit.value = true;
        }

        const openConfirmAuthDialog = () => {
            openConfirm.value = true;
        }

        const openPermissionDialog = () => {
            openPermission.value = true;
        }

        return {
            loading,
            tableData,
            tableColumn,
            currentPage,
            currentPageSize,
            totalSize,
            searchColumn,
            hoverStates,
            openEdit,
            openConfirm,
            openPermission,
            form,
            fetchTableData,
            handleSelectedRows,
            initHoverStates,
            openEditAccountDialog,
            openConfirmAuthDialog,
            openPermissionDialog
        };
    },
});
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
  