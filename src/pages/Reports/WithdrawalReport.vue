<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event">
            <!-- Slot content goes here, if needed -->
        </table-shared>
    </div>
</template>
  
<script lang="ts">
import { useI18n } from 'vue-i18n';
import { defineComponent, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';

export default defineComponent({
    components: {
        TableShared,
    },
    setup() {
        const { t } = useI18n();

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'withdrawal_number',
                label: t('menu.withdrawal_number'),
                field: 'withdrawal_number',
                sortable: false,
                align: 'center',
            },
            {
                name: 'master_agent_account',
                label: t('menu.master_agent_account'),
                field: 'master_agent_account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'master_agent_name',
                label: t('menu.master_agent_name'),
                field: 'master_agent_name',
                sortable: false,
                align: 'center',
            },
            {
                name: 'agent_account',
                label: t('menu.agent_account'),
                field: 'agent_account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'agent_name',
                label: t('menu.agent_name'),
                field: 'agent_name',
                sortable: false,
                align: 'center',
            },
            {
                name: 'member_account',
                label: t('menu.member_account'),
                field: 'member_account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: t('menu.date'),
                field: 'date',
                sortable: false,
                align: 'center',
            },
            {
                name: 'currency',
                label: t('menu.currency'),
                field: 'currency',
                sortable: false,
                align: 'center',
            },
            {
                name: 'payment_provider',
                label: t('menu.payment_provider'),
                field: 'payment_provider',
                sortable: false,
                align: 'center',
            },
            {
                name: 'payment_method',
                label: t('menu.payment_method'),
                field: 'payment_method',
                sortable: false,
                align: 'center',
            },
            {
                name: 'withdrawal_amount',
                label: t('menu.withdrawal_amount'),
                field: 'withdrawal_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'deduct_amount',
                label: t('menu.deduct_amount'),
                field: 'deduct_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'total_amount',
                label: t('menu.total_amount'),
                field: 'total_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'real_withdrawal_amount',
                label: t('menu.withdrawal_amount'),
                field: 'real_withdrawal_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'withdrawal_status',
                label: t('menu.withdrawal_status'),
                field: 'withdrawal_status',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: t('menu.date'),
                field: 'date',
                sortable: false,
                align: 'center',
            },
        ]);

        const searchColumn = computed((): SearchColumn[] => [
            {
                name: 'masterAgent',
                label: t('menu.master_agent'),
                field: 'masterAgent',
                align: 'center',
                inputType: 'select',
                options: ['Mtest1', 'Mtest2', 'Mtest3']
            },
            {
                name: 'agent',
                label: t('menu.agent'),
                field: 'agent',
                align: 'center',
                inputType: 'select',
                options: ['Atest1', 'Atest2', 'Atest3']
            },
            {
                name: 'currency',
                label: t('menu.currency'),
                field: 'currency',
                align: 'center',
                inputType: 'select',
                options: ['IDR', 'MYR', 'SGD', 'USD']
            },
            {
                name: 'withdrawalMethod',
                label: t('menu.withdrawal_method'),
                field: 'withdrawalMethod',
                align: 'center',
                inputType: 'select',
                options: ['Bank', 'TNG']
            },
            {
                name: 'withdrawalNumber',
                label: t('menu.withdrawal_number'),
                field: 'withdrawalNumber',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'memberAccount',
                label: t('menu.member_account'),
                field: 'memberAccount',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'approvalStatus',
                label: t('menu.approval_status'),
                field: 'approvalStatus',
                align: 'center',
                inputType: 'select',
                options: ['Pending', 'Approved']
            },
            {
                name: 'date',
                label: t('menu.date'),
                field: 'date',
                align: 'center',
                inputType: 'range',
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
            t,
            loading,
            tableData,
            tableColumn,
            currentPage,
            currentPageSize,
            totalSize,
            searchColumn,
            fetchTableData,
        };
    },
});
</script>
  