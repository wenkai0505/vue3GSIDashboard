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
                name: 'online_count',
                label: '瀏覽人數',
                field: 'online_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'register_count',
                label: '註冊人數',
                field: 'register_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'login_count',
                label: '登入人數',
                field: 'login_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'pc_login_count',
                label: 'PC登入',
                field: 'pc_login_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'android_login_count',
                label: 'Android登入',
                field: 'android_login_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'ios_login_count',
                label: 'IOS登入',
                field: 'ios_login_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'h5_login_count',
                label: 'H5登入',
                field: 'h5_login_count',
                sortable: false,
                align: 'center',
            },
        ];

        const searchColumn: SearchColumn[] = [
            {
                name: 'agent',
                label: '代理',
                field: 'agent',
                align: 'center',
                inputType: 'select',
                options: ['Atest1', 'Atest2', 'Atest3']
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
  