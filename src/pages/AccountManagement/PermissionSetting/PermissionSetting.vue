<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @open:dialog="openDialog">
            <!-- Slot content goes here, if needed -->
            <template #body-cell-actions="props">
                <div :props="props" class="action-area">
                    <q-icon class="icon" name="edit" @click="handleEdit(tableData)" />
                </div>
            </template>
        </table-shared>

        <dialog-shared v-model="isOpen" :title="'權限等級'">
            <template #body>
                <form-shared :dialogForm="dialogForm" />
            </template>
        </dialog-shared>
    </div>
</template>
  
<script lang="ts">
import { ref, defineComponent } from 'vue';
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
                key: 'select',
                inputType: 'select',
                type: 'text',
                value: '',
                label: 'Status',
                options: ['Active', 'Inactive',]
            },
            {
                key: 'remark',
                inputType: 'input',
                type: 'text',
                value: '',
                label: 'Remark'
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
        ]);

        const tableColumn: TableColumn[] = [
            {
                name: 'username',
                label: '名稱',
                field: 'username',
                sortable: false,
                align: 'center',
            },
            {
                name: 'page',
                label: '啟/停用',
                field: 'page',
                sortable: false,
                align: 'center',
            },
            {
                name: 'record',
                label: '紀錄',
                field: 'record',
                sortable: false,
                align: 'center',
            },
            {
                name: 'actions',
                label: '功能',
                field: 'actions',
                sortable: false,
                align: 'center',
                dataType: 'custom',
            },
            {
                name: 'username',
                label: '備註',
                field: 'username',
                sortable: false,
                align: 'center',
            },
        ];

        const searchColumn: SearchColumn[] = [
            {
                name: 'username',
                label: '名稱',
                field: 'username',
                align: 'center',
                inputType: 'text',
            },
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
            fetchTableData, isOpen,
            openDialog, dialogForm, handleEdit, handleCreate
        };
    },
});
<<<<<<< HEAD
=======

const tableData = reactive([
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

const group = ref(['1'])
const options1 = ref([
    { value: '1', label: '查看' },
    { value: '2', label: '編輯' },
    { value: '3', label: '匯出' },
]);

const options2 = ref([
    { value: '1', label: '查看' },
    { value: '2', label: '編輯' },
]);

// const options3 = ref([
//     { value: '1', label: '查看' },
// ]);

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

// const openAuthDialog = () => {
//     openAuthDialog.value = true;
// }
>>>>>>> 32a686279cb09daa76098e2757dc9139938e1006
</script>
  