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
                        <!-- <q-btn flat round v-if="props.row.authstatue == 0" icon="lock_outline" size="sm" /> -->
                        <q-btn flat round @click="handleAuthenticate" icon="no_encryption" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.unlock') }}</q-tooltip>
                        </q-btn>
                        <q-btn flat round @click="handleEdit(tableData)" icon="edit" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.edit') }}</q-tooltip>
                        </q-btn>
                        <q-btn flat round @click="handleDelete" icon="delete" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.delete') }}</q-tooltip>
                        </q-btn>
                    </div>
                </q-td>
            </template>
        </table-shared>

        <dialog-shared v-model="isOpen" :title="t('menu.add_edit_account')">
            <template #body>
                <form-shared :dialogForm="dialogForm">
                    <template #activeDisabled="{ item }">
                        <q-toggle v-model="item.value" color="green" />
                    </template>
                    <template #accountStatus="{ item }">
                        <q-btn-toggle v-model="item.value" toggle-color="primary" :options="[
                            { label: t('menu.not_frozen'), value: 'not_frozen' },
                            { label: t('menu.frozen'), value: 'frozen' },
                        ]" />
                    </template>
                    <template #twoFactorAuth="{ item }">
                        <q-btn-toggle v-model="item.value" toggle-color="primary" :options="[
                            { label: t('menu.not_frozen'), value: 'not_frozen' },
                            { label: t('menu.frozen'), value: 'frozen' },
                        ]" />
                    </template>
                    <!-- <template #setting="{ item }">
                        <q-input :type="item.type" v-model="item.value" outlined />
                    </template> -->
                </form-shared>
            </template>
        </dialog-shared>

        <dialog-shared v-model="isDelete" :title="t('menu.delete_account')">
            <template #body>
                <div class="popup-area">
                    <div class="body">
                        <q-avatar icon="warning" color="red" text-color="white" size="lg" />
                        {{ t('menu.delete_account_content') }}
                    </div>
                    <div class="footer">
                        <q-btn type="submit" label="確定" class="button-submit col-5" v-close-popup />
                        <q-btn type="reset" outline label="取消" class="button-cancel col-5" v-close-popup />
                    </div>
                </div>
            </template>
        </dialog-shared>

        <dialog-shared v-model="isAuthenticate" :title="t('menu.authenticate_account')">
            <template #body>
                <div class="popup-area">
                    <div class="body">
                        <q-avatar icon="lock" color="primary" text-color="white" size="lg" />
                        {{ t('menu.authenticate_account_content') }}
                    </div>
                    <div class="footer">
                        <q-btn type="submit" label="確定" class="button-submit col-5" v-close-popup />
                        <q-btn type="reset" outline label="取消" class="button-cancel col-5" v-close-popup />
                    </div>
                </div>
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
                key: 'account',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.account');
                },
            },
            {
                key: 'password',
                inputType: 'input',
                type: 'password',
                value: '',
                get label() {
                    return t('menu.password');
                },
            },
            // {
            //     key: 'select',
            //     inputType: 'select',
            //     type: 'text',
            //     value: '',
            //     label: t('menu.status'),
            //     options: [t('menu.active'), t('menu.inactive'),]
            // },
            // {
            //     key: 'account_management',
            //     inputType: 'checkbox',
            //     type: 'text',
            //     value: [],
            //     label: t('menu.account_management'),
            //     options: [
            //         {
            //             label: 'Option 1',
            //             value: 'op1'
            //         },
            //         {
            //             label: 'Option 2',
            //             value: 'op2'
            //         },
            //         {
            //             label: 'Option 3',
            //             value: 'op3'
            //         }
            //     ]
            // },
            {
                key: 'activeDisabled',
                inputType: 'custom',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.active_disabled');
                },
            },
            {
                key: 'accountStatus',
                inputType: 'custom',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.account_status');
                },
            },
            {
                key: 'twoFactorAuth',
                inputType: 'custom',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.two_factor_auth');
                },
            },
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
                key: 'phoneNumber',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.phone_number');
                },
            },
            {
                key: 'email',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.email');
                },
            },
            {
                key: 'remark',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.remark');
                },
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

        const isDelete = ref(false)

        const handleDelete = () => {
            isDelete.value = true;
        }

        const isAuthenticate = ref(false)

        const handleAuthenticate = () => {
            isAuthenticate.value = true;
        }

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
            isOpen, openDialog, dialogForm, handleEdit, handleCreate, isDelete, handleDelete, isAuthenticate, handleAuthenticate
        };
    },
});
</script>

  