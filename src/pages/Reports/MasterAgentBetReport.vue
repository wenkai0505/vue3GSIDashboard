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
                name: 'currency',
                label: '幣別',
                field: 'currency',
                sortable: false,
                align: 'center',
            },
            {
                name: 'bet_people_count',
                label: '下注人數',
                field: 'bet_people_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'quantity_count',
                label: '單量',
                field: 'quantity_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'jackpot_count',
                label: '中獎數',
                field: 'jackpot_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'bet_amount',
                label: '投注金額',
                field: 'bet_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'valid_bet_amount',
                label: '有效投注',
                field: 'valid_bet_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'winlose_amount',
                label: '盈虧',
                field: 'winlose_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'winrate_count',
                label: '盈虧比',
                field: 'winrate_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'event_amount',
                label: '活動獎金',
                field: 'event_amount',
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
                name: 'product_type',
                label: '產品類型',
                field: 'product_type',
                align: 'center',
                inputType: 'select',
                options: ['Slot', 'Live Casino', 'Sport', 'Fishing']
            },
            {
                name: 'product',
                label: '產品',
                field: 'product',
                align: 'center',
                inputType: 'select',
                options: ['WOW Gaming', 'Pragmatic Play', 'PG Soft']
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
  