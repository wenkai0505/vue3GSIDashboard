
<template>
    <div>
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @update:selected="handleSelectedRows" @open:dialog="openActionDialog">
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
import { defineComponent, ref, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { useI18n } from 'vue-i18n';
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
                key: 'masterAgentID',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.master_agent_ID');
                },
            },
            {
                key: 'masterAgentName',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.master_agent_name');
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
            {
                key: 'confirmPassword',
                inputType: 'input',
                type: 'password',
                value: '',
                get label() {
                    return t('menu.confirm_password');
                },
            },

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
                key: 'masterAgentName',
                inputType: 'input',
                type: 'text',
                value: '',
                get label() {
                    return t('menu.master_agent_name');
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
            {
                key: 'currency',
                inputType: 'checkbox',
                type: 'text',
                value: [],
                get label() {
                    return t('menu.currency');
                },
                options: [
                    {
                        label: 'All',
                        value: 'All'
                    },
                    {
                        label: 'USD',
                        value: 'USD'
                    },
                ]
            },
            {
                key: 'productSetting',
                inputType: 'checkbox',
                type: 'text',
                value: [],
                get label() {
                    return t('menu.product_setting');
                },
                options: [
                    {
                        label: 'WOW',
                        value: 'WOW'
                    },
                    {
                        label: 'PGSOFT',
                        value: 'PGSOFT'
                    },
                ]
            },
        ])

        const handleSelectedRows = (selectedRows: any) => {
            console.log(selectedRows);
        }

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'masterAgentID',
                label: t('menu.master_agent_ID'),
                field: 'masterAgentID',
                sortable: false,
                align: 'center',
            },
            {
                name: 'masterAgentAccount',
                label: t('menu.master_agent_account'),
                field: 'masterAgentAccount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'masterAgentName',
                label: t('menu.master_agent_name'),
                field: 'masterAgentName',
                sortable: false,
                align: 'center',
            },
            {
                name: 'contact',
                label: t('menu.contact'),
                field: 'contact',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: t('menu.created_on'),
                field: 'date',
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
                name: 'master_agent_account',
                label: t('menu.master_agent_account'),
                field: 'master_agent_account',
                align: 'center',
                inputType: 'select',
                options: ['Mtest1', 'Mtest2', 'Mtest3']
            },
            {
                name: 'status',
                label: t('menu.active_disabled'),
                field: 'status',
                align: 'center',
                inputType: 'select',
                options: ['All', '停', '啟用']
            },
            {
                name: 'account_status',
                label: t('menu.account_status'),
                field: 'account_status',
                align: 'center',
                inputType: 'select',
                options: ['All', '停', '啟用']
            },
            {
                name: 'master_agent_name',
                label: t('menu.master_agent_name'),
                field: 'master_agent_name',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'contact',
                label: t('menu.contact'),
                field: 'contact',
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

        const { isOpen, openDialog } = useDialog();

        const handleCreate = () => {
            openDialog();
        };

        const handleEdit = (tableData: any) => {
            openDialog(tableData);
        };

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
            fetchTableData,
            handleSelectedRows,
            isOpen, openDialog, dialogForm, handleEdit, handleCreate, isAuthenticate, handleAuthenticate
        };
    },
});
</script>
  
<style>
.label {
    margin-right: 1vw;
}

.q-card.q-card--bordered.no-shadow {
    background: unset;
    border: unset;
}

.date-row {
    display: flex;
    align-items: center;
    justify-content: center;
}

.justify-end {
    justify-content: flex-end !important;
}

.btn {
    margin: 0px 4px !important;
}
</style>
  