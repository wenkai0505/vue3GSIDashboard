<!-- eslint-disable vue/multi-word-component-names -->
<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
    <div>
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @update:selected="handleSelectedRows" @open:dialog="openDialog">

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
                        <q-btn flat round v-if="props.row.authstatue == 0" icon="lock_outline" size="sm" />
                        <q-btn v-else flat round icon="no_encryption" size="sm" />
                        <q-btn flat round @click="handleEdit(tableData)" icon="edit" size="sm" />
                        <q-btn flat round icon="delete" size="sm" />
                    </div>
                </q-td>
            </template>
        </table-shared>

        <dialog-shared v-model="isOpen" :title="'權限等級'">
            <template #body>
                <form-shared :dialogForm="dialogForm">
                    <template #Custom="{ item }">
                        <q-input :type="item.type" v-model="item.value" autocomplete="off" outlined />
                    </template>
                    <template #setting="{ item }">
                        <q-input :type="item.type" v-model="item.value" autocomplete="off" outlined />
                    </template>
                </form-shared>
            </template>
        </dialog-shared>
    </div>
</template>
  
<script lang="ts">
import { defineComponent, ref } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn, DialogForm } from 'src/interface/common';
import useDialog from 'src/hook/useDialog';
import DialogShared from 'src/components/dialogs/DialogShared.vue';
import FormShared from 'src/components/forms/FormShared.vue';

export default defineComponent({
    components: {
        TableShared, DialogShared, FormShared
    },
    setup() {

        const dialogForm = ref<DialogForm[]>([
            {
                key: 'username',
                inputType: 'input',
                type: 'text',
                value: '',
                label: '名稱'
            },
            {
                key: 'remark',
                inputType: 'input',
                type: 'text',
                value: '',
                label: 'Remark'
            },
            {
                key: 'select',
                inputType: 'select',
                type: 'text',
                value: '',
                label: 'Status',
                options: ['Active', 'Inactive',]
            },
            {
                key: 'account_management',
                inputType: 'checkbox',
                type: 'text',
                value: [],
                label: '帳號管理',
                options: [
                    {
                        label: 'Option 1',
                        value: 'op1'
                    },
                    {
                        label: 'Option 2',
                        value: 'op2'
                    },
                    {
                        label: 'Option 3',
                        value: 'op3'
                    }
                ]
            },
            {
                key: 'Custom',
                inputType: 'custom',
                type: 'text',
                value: '',
                label: 'Custom'
            },
            {
                key: 'setting',
                inputType: 'custom',
                type: 'text',
                value: '',
                label: 'setting'
            },
        ]);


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

        const { isOpen, openDialog } = useDialog();

        const handleCreate = () => {
            openDialog();
        };

        const handleEdit = (tableData: any) => {
            openDialog(tableData);
        };

        return {
            loading,
            tableData,
            tableColumn,
            currentPage,
            currentPageSize,
            totalSize,
            searchColumn,
            hoverStates,
            fetchTableData,
            handleSelectedRows,
            initHoverStates,
            isOpen, openDialog, dialogForm, handleEdit, handleCreate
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
  