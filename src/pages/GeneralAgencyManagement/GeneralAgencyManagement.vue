
<template>
    <div>
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @update:selected="handleSelectedRows" @open:dialog="openActionDialog">
            <template v-slot:body-cell-action="props">
                <q-td :props="props">
                    <div class="q-gutter-sm">
                        <q-btn flat round icon="settings" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.maintenance_now') }}</q-tooltip>
                        </q-btn>
                        <q-btn flat round icon="close" size="sm">
                            <q-tooltip class="bg-blue">{{ t('menu.cancel') }}</q-tooltip>
                        </q-btn>
                    </div>
                </q-td>
            </template>
        </table-shared>


        <q-dialog v-model="show">

        </q-dialog>
    </div>
</template>
  
<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { useI18n } from 'vue-i18n';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';


export default defineComponent({
    components: {
        TableShared,
    },
    setup() {

        const { t } = useI18n();
        const show = ref(false)
        const openActionDialog = () => {
            show.value = true
        }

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
                name: 'status',
                label: t('menu.status'),
                field: 'status',
                sortable: false,
                align: 'center',
            },
            {
                name: 'accountStatus',
                label: t('menu.account_status'),
                field: 'accountStatus',
                sortable: false,
                align: 'center',
            },
            {
                name: 'action',
                label: t('menu.action'),
                field: 'action',
                sortable: false,
                align: 'center',
                dataType: 'custom',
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


        return {
            loading,
            tableData,
            tableColumn,
            currentPage,
            currentPageSize,
            totalSize,
            show,
            searchColumn,
            fetchTableData,
            openActionDialog,
            handleSelectedRows,
            t,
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
  