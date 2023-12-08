<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @open:dialog="openActionDialog">
            <!-- Slot content goes here, if needed -->
            <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                    hello
                </q-td>
            </template>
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
                name: 'account',
                label: '帳號',
                field: 'account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'username',
                label: '名稱',
                field: 'username',
                sortable: false,
                align: 'center',
            },
            {
                name: 'page',
                label: '頁面',
                field: 'page',
                sortable: false,
                align: 'center',
            },
            {
                name: 'record',
                label: '紀錄',
                field: 'record',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: '異動時間',
                field: 'date',
                sortable: false,
                align: 'center',
            },
            {
                name: 'actions',
                label: 'Actions',
                field: 'actions',
                sortable: false,
                align: 'center',
                dataType: 'actions',
            },
            {
                name: 'route_switch',
                label: '集成開關',
                field: 'route_switch',
                sortable: false,
                align: 'center',
                dataType: 'switch',
            },
        ];

        const searchColumn: SearchColumn[] = [

            {
                name: 'account',
                label: '帳號',
                field: 'account',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'username',
                label: '名稱',
                field: 'username',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'page',
                label: '頁面',
                field: 'page',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'date',
                label: '異動時間',
                field: 'date',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'keyword',
                label: '關鍵字',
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
  