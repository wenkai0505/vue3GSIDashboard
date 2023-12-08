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
                name: 'date',
                label: '日期',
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
                name: 'deposit_amount',
                label: '存款總額',
                field: 'deposit_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'withdrawal_amount',
                label: '取款總額',
                field: 'withdrawal_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'total_amount',
                label: '淨出入',
                field: 'total_amount',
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
  