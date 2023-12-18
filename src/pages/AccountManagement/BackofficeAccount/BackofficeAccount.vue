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
                    <q-btn v-if="props.row.accountStatus == 0" color="primary" :label="t('menu.not_frozen')" size="12px" />
                    <q-btn size="12px" v-else color="grey" glossy :label="t('menu.frozen')" />
                </q-td>
            </template>

            <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                    <div class="action-area">
                        <q-btn flat round v-if="props.row.authstatue == 0" icon="lock_outline" size="sm" />
                        <q-btn v-else flat round icon="no_encryption" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.unlock') }}</q-tooltip>
                        </q-btn>
                        <q-btn flat round @click="handleEdit(tableData)" icon="edit" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.edit') }}</q-tooltip>
                        </q-btn>
                        <q-btn flat round icon="delete" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.delete') }}</q-tooltip>
                        </q-btn>
                    </div>
                </q-td>
            </template>
        </table-shared>

        <dialog-shared v-model="isOpen" :title="t('menu.add_edit_account')">
            <template #body>
                <form-shared :dialogForm="dialogForm">
                    <template #Custom="{ item }">
                        <q-input :type="item.type" v-model="item.value" outlined />
                    </template>
                    <template #setting="{ item }">
                        <q-input :type="item.type" v-model="item.value" outlined />
                    </template>
                </form-shared>
            </template>
        </dialog-shared>
    </div>
</template>
  
<script lang="ts">
import { useI18n } from 'vue-i18n';
import { defineComponent, ref, computed } from 'vue';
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
                key: 'remark',
                inputType: 'input',
                type: 'text',
                value: '',
                label: t('menu.remark')
            },
            {
                key: 'select',
                inputType: 'select',
                type: 'text',
                value: '',
                label: t('menu.status'),
                options: [t('menu.active'), t('menu.inactive'),]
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
        ])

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

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'no',
                label: 'No.',
                field: 'no',
                sortable: false,
                align: 'center'
            },
            {
                name: 'account',
                label: t('menu.account'),
                field: 'account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'username',
                label: t('menu.username'),
                field: 'username',
                sortable: false,
                align: 'center',
            },
            {
                name: 'regtime',
                label: t('menu.created_date'),
                field: 'regtime',
                sortable: false,
                align: 'center',
            },
            {
                name: 'level',
                label: t('menu.permission_level'),
                field: 'level',
                sortable: false,
                align: 'center',
            },
            {
                name: 'permissionContent',
                label: t('menu.permission_content'),
                field: 'permissionContent',
                sortable: false,
                align: 'center',
            },
            {
                name: 'accountStatus',
                label: t('menu.active'),
                field: 'accountStatus',
                sortable: false,
                align: 'center',
                dataType: 'custom'
            },
            {
                name: 'status',
                label: t('menu.status'),
                field: 'status',
                sortable: false,
                align: 'center',
                dataType: 'custom'
            },
            {
                name: 'actions',
                label: t('menu.actions'),
                field: 'actions',
                sortable: false,
                align: 'center',
                dataType: 'custom'
            },
        ]);

        const searchColumn = computed((): SearchColumn[] => [
            {
                name: 'account',
                label: t('menu.account'),
                field: 'account',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'active',
                label: t('menu.active'),
                field: 'active',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'status',
                label: t('menu.status'),
                field: 'status',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'permission_level',
                label: t('menu.permission_level'),
                field: 'permission_level',
                align: 'center',
                inputType: 'select',
                options: ['Level 1', 'Level 2']
            },
            {
                name: 'username',
                label: t('menu.username'),
                field: 'username',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'phone_number',
                label: t('menu.phone_number'),
                field: 'phone_number',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'email',
                label: t('menu.email'),
                field: 'email',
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
            t,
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
  