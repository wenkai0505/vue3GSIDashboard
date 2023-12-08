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

export default defineComponent({
    components: {
        TableShared,
    },
    setup() {
        interface TableColumn {
            name: string;
            required?: boolean;
            label: string;
            align?: 'left' | 'right' | 'center';
            field: string;
            sortable?: boolean;
            searchable?: boolean;
            inputType?: 'text' | 'number' | 'date' | 'select';
            options?: string[];
        }
        const tableColumn: TableColumn[] = [
            {
                name: 'id',
                label: 'NO',
                field: 'id',
                sortable: false,
                align: 'center',
            },
            {
                name: 'category',
                label: '產品類型',
                field: 'category',
                sortable: false,
                align: 'center',
                searchable: true,
                inputType: 'select', // or 'text' for q-input
                options: ['All', 'Free', 'Paid'] // Options for q-select
            },
            {
                name: 'game',
                label: '產品',
                field: 'game',
                sortable: false,
                align: 'center',
                searchable: true,
                inputType: 'select', // or 'text' for q-input
                options: ['All', 'Free', 'Paid'] // Options for q-select
            },
            {
                name: 'count',
                label: '啟用代理',
                field: 'count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'personnel_switch',
                label: '入口開關',
                field: 'personnel_switch',
                sortable: false,
                align: 'center',
            },
            {
                name: 'route_switch',
                label: '集成開關',
                field: 'route_switch',
                sortable: false,
                align: 'center',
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
            fetchTableData
        };
    },
});
</script>
  