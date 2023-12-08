<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData"
            :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize"
            @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @open:dialog="openActionDialog">
            <!-- Slot content goes here, if needed -->

            <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                    <div class="q-gutter-sm">
                        <q-btn color="red">立即維護</q-btn>
                        <q-btn color="green">撤銷</q-btn>
                        <!-- Add more buttons here if needed -->
                    </div>
                </q-td>
            </template>
        </table-shared>


        <q-dialog v-model="show">

        </q-dialog>
    </div>
</template>
  
<script lang="ts">
import { defineComponent, h, ref } from 'vue';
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
                searchLabel: '產品類型',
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
                searchLabel: '產品',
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
                dataType: 'switch'
            },
            {
                name: 'route_switch',
                label: '集成開關',
                field: 'route_switch',
                sortable: false,
                align: 'center',
                dataType: 'switch',
            },
            {
                name: 'actions',
                label: '功能',
                field: 'actions',
                sortable: false,
                align: 'center',
                dataType: 'custom',
                width: '100px'
            },
        ];



        const searchColumn: SearchColumn[] = [

            {
                name: 'category',
                label: '產品類型',
                field: 'category',
                align: 'center',
                inputType: 'select',
                options: ['All', 'Free', 'Paid']
            },
            {
                name: 'category',
                label: '產品',
                field: 'game',
                align: 'center',
                inputType: 'text',
            }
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
  