<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @open:dialog="openActionDialog">
            <!-- Slot content goes here, if needed -->
        </table-shared>


        <q-dialog v-model="show">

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

        const show = ref(false)
        const openActionDialog = () => {
            show.value = true
        }

        const tableColumn: TableColumn[] = [
            {
                name: 'withdrawal_number',
                label: '出款編號',
                field: 'withdrawal_number',
                sortable: false,
                align: 'center',
            },
            {
                name: 'master_agent_account',
                label: '總代帳號',
                field: 'master_agent_account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'master_agent_name',
                label: '總代名稱',
                field: 'master_agent_name',
                sortable: false,
                align: 'center',
            },
            {
                name: 'agent_account',
                label: '代理帳號',
                field: 'agent_account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'agent_name',
                label: '代理名稱',
                field: 'agent_name',
                sortable: false,
                align: 'center',
            },
            {
                name: 'member_account',
                label: '會員帳號',
                field: 'member_account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: '申請時間',
                field: 'date',
                sortable: false,
                align: 'center',
            },
            {
                name: 'currency',
                label: '幣別',
                field: 'currency',
                sortable: false,
                align: 'center',
            },
            {
                name: 'payment_provider',
                label: '支付商',
                field: 'payment_provider',
                sortable: false,
                align: 'center',
            },
            {
                name: 'payment_method',
                label: '金流類型',
                field: 'payment_method',
                sortable: false,
                align: 'center',
            },
            {
                name: 'withdrawal_amount',
                label: '出款金額',
                field: 'withdrawal_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'deduct_amount',
                label: '扣除費用',
                field: 'deduct_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'total_amount',
                label: '稽核',
                field: 'total_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'real_withdrawal_amount',
                label: '實際出款',
                field: 'real_withdrawal_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'withdrawal_status',
                label: '出款狀態',
                field: 'withdrawal_status',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: '核准時間',
                field: 'date',
                sortable: false,
                align: 'center',
            },
        ];

        const searchColumn: SearchColumn[] = [
            {
                name: 'masterAgent',
                label: '總代',
                field: 'masterAgent',
                align: 'center',
                inputType: 'select',
                options: ['Mtest1', 'Mtest2', 'Mtest3']
            },
            {
                name: 'agent',
                label: '代理',
                field: 'agent',
                align: 'center',
                inputType: 'select',
                options: ['Atest1', 'Atest2', 'Atest3']
            },
            {
                name: 'currency',
                label: '幣別',
                field: 'currency',
                align: 'center',
                inputType: 'select',
                options: ['IDR', 'MYR', 'SGD', 'USD']
            },
            {
                name: 'withdrawalMethod',
                label: '出款方式',
                field: 'withdrawalMethod',
                align: 'center',
                inputType: 'select',
                options: ['Bank', 'TNG']
            },
            {
                name: 'withdrawalNumber',
                label: '出款編號',
                field: 'withdrawalNumber',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'memberAccount',
                label: '會員帳號',
                field: 'memberAccount',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'approvalStatus',
                label: '出款狀態',
                field: 'approvalStatus',
                align: 'center',
                inputType: 'select',
                options: ['Pending', 'Approved']
            },
            {
                name: 'date',
                label: '日期',
                field: 'date',
                align: 'center',
                inputType: 'range',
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
            openActionDialog
        };
    },
});
</script>
  