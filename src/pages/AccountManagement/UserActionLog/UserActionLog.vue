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

        <dialog-shared v-model="isOpen" :title="'Custom title'">
            <template #body>
                <form-shared :dialogForm="dialogForm">
                </form-shared>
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
                label: 'Your name'
            },
            {
                key: 'age',
                inputType: 'select',
                type: 'text',
                value: '',
                label: 'Your age',
                options: ['Option 1', 'Option 2', 'Option 3']
            },
            {
                key: 'age',
                inputType: 'input',
                type: 'password',
                value: '',
                label: 'Your age'
            },
        ]);

        const tableColumn: TableColumn[] = [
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
                name: 'page',
                label: '頁面',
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
                name: 'date',
                label: '異動時間',
                field: 'date',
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
        ];

        const searchColumn: SearchColumn[] = [

            {
                name: 'account',
                label: '帳號',
                field: 'account',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'username',
                label: '名稱',
                field: 'username',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'page',
                label: '頁面',
                field: 'page',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'date',
                label: '異動時間',
                field: 'date',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'keyword',
                label: '關鍵字',
                field: 'keyword',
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
</script>
  