<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @open:dialog="openDialog">
            <!-- Slot content goes here, if needed -->
            <template #body-cell-actions="props">
                <div :props="props" class="action-area">
                    <q-btn flat round @click="handleEdit(tableData)" icon="edit" size="sm">
                        <q-tooltip class="bg-blue">{{ t('menu.edit') }}</q-tooltip>
                    </q-btn>
                </div>
            </template>
        </table-shared>

        <dialog-shared v-model="isOpen" :title="t('menu.permission_level')">
            <template #body>
                <form-shared :dialogForm="dialogForm" />
            </template>
        </dialog-shared>
    </div>
</template>
  
<script lang="ts">
import { useI18n } from 'vue-i18n';
import { defineComponent, computed, ref } from 'vue';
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
        const { t } = useI18n();

        const dialogForm = ref<DialogForm[]>([
            {
                key: 'username',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.username');
                },
            },
            {
                key: 'select',
                inputType: 'select',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.status');
                },
                options: [t('menu.active'), t('menu.inactive'),],
            },
            {
                key: 'remark',
                inputType: 'input',
                type: 'text',
                value: '',
                label: t('menu.remark'),
            },
            {
                key: 'account_management',
                inputType: 'checkbox',
                type: 'text',
                value: [],
                label: t('menu.account_management'),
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
                    },
                    {
                        label: 'Option 3',
                        value: 'op3'
                    },
                    {
                        label: 'Option 3',
                        value: 'op3'
                    },
                    {
                        label: 'Option 3',
                        value: 'op3'
                    },
                    {
                        label: 'Option 3',
                        value: 'op3'
                    },
                ]
            },
        ]);

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'username',
                label: t('menu.username'),
                field: 'username',
                sortable: false,
                align: 'center',
            },
            {
                name: 'permission_content',
                label: t('menu.permission_content'),
                field: 'permission_content',
                sortable: false,
                align: 'center',
            },
            {
                name: 'accountStatus',
                label: t('menu.active'),
                field: 'accountStatus',
                sortable: false,
                align: 'center',
            },
            {
                name: 'actions',
                label: t('menu.actions'),
                field: 'actions',
                sortable: false,
                align: 'center',
                dataType: 'custom',
            },
            {
                name: 'remark',
                label: t('menu.remark'),
                field: 'remark',
                sortable: false,
                align: 'center',
            },
        ]);

        const searchColumn = computed((): SearchColumn[] => [
            {
                name: 'username',
                label: t('menu.username'),
                field: 'username',
                align: 'center',
                inputType: 'text',
            },
        ]);

        // Create a function that fetches data
        const fetchDataFunction = (params: { offset: number; limit: number }) => {
            const data = generateMockData(100, tableColumn.value);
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
            t,
            loading,
            tableData,
            tableColumn,
            currentPage,
            currentPageSize,
            totalSize,
            searchColumn,
            fetchTableData,
            isOpen, openDialog, dialogForm, handleEdit, handleCreate
        };
    },
});
</script>
  