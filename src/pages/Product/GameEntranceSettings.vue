<template>
    <div>
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @open:dialog="openActionDialog">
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
                name: 'product_type',
                label: '產品類型',
                field: 'product_type',
                sortable: false,
                align: 'center',
            },
            {
                name: 'product',
                label: '產品類型',
                field: 'product',
                sortable: false,
                align: 'center',
            },
            {
                name: 'mandarin',
                label: '簡',
                field: 'mandarin',
                sortable: false,
                align: 'center',
            },
            {
                name: 'traditional',
                label: '繁',
                field: 'traditional',
                sortable: false,
                align: 'center',
            },
            {
                name: 'english',
                label: '英',
                field: 'english',
                sortable: false,
                align: 'center',
            },
            {
                name: 'personnel_switch',
                label: '入口開關',
                field: 'personnel_switch',
                sortable: false,
                align: 'center',
                dataType: 'switch'
            },
        ];



        const searchColumn: SearchColumn[] = [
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
                name: 'game_name',
                label: '遊戲名稱',
                field: 'game_name',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'keyword',
                label: '关键字',
                field: 'keyword',
                align: 'center',
                inputType: 'text',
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
  