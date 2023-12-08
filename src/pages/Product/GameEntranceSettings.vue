<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :loading="loading" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage"
            :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event"
            @update:pageSize="currentPageSize = $event">
            <!-- Slot content goes here, if needed -->

        </table-shared>
    </div>
</template>
  
<script lang="ts">
import { defineComponent } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn } from 'src/interface/common';

export default defineComponent({
    components: {
        TableShared,
    },
    setup() {

        const tableColumn: TableColumn[] = [
            { name: 'id', align: 'center', label: 'NO', field: 'id', sortable: true },
            { name: 'category', align: 'left', label: '產品類型', field: 'category', sortable: true },
            { name: 'game', align: 'left', label: '產品', field: 'game', sortable: true },
            { name: 'count', align: 'center', label: '遊戲代碼', field: 'count', sortable: true },
            { name: 'personnel_switch', align: 'center', label: '簡', field: 'personnel_switch', sortable: false },
            { name: 'route_switch', align: 'center', label: '繁', field: 'route_switch', sortable: false },
            { name: 'route_switch', align: 'center', label: '英', field: 'route_switch', sortable: false },
            { name: 'route_switch', align: 'center', label: '入口開關', field: 'route_switch', sortable: false },
            // Add additional fields as necessary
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
            fetchTableData
        };
    },
});
</script>
  