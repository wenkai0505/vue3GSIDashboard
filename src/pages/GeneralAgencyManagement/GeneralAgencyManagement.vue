
<template>
    <div>
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData"
            :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize"
            :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event"
            @update:selected="handleSelectedRows" @open:dialog="openActionDialog">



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

        const handleSelectedRows = (selectedRows: any) => {
            console.log(selectedRows);
        }



        const tableColumn: TableColumn[] = [
            {
                name: 'masterAgentID',
                label: '總代ID',
                field: 'masterAgentID',
                sortable: false,
                align: 'center',
            },
            {
                name: 'masterAgentAccount',
                label: '總代帳號',
                field: 'masterAgentAccount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'masterAgentName',
                label: '總代名稱',
                field: 'masterAgentName',
                sortable: false,
                align: 'center',
            },
            {
                name: 'contact',
                label: '聯絡人',
                field: 'contact',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: '建立時間',
                field: 'date',
                sortable: false,
                align: 'center',
            },
            {
                name: 'status',
                label: '啟/停用',
                field: 'status',
                sortable: false,
                align: 'center',
            },
            {
                name: 'accountStatus',
                label: '帳號狀態',
                field: 'accountStatus',
                sortable: false,
                align: 'center',
            },
            {
                name: 'action',
                label: '功能',
                field: 'action',
                sortable: false,
                align: 'center', dataType: 'custom'
            },
        ];

        const searchColumn: SearchColumn[] = [
            {
                name: 'product_type',
                label: '總代帳號',
                field: 'product_type',
                align: 'center',
                inputType: 'select',
                options: ['All', '停', '啟用']
            },
            {
                name: 'product',
                label: '停/啟用',
                field: 'product',
                align: 'center',
                inputType: 'select',
                options: ['All', '停', '啟用']
            },
            {
                name: 'status',
                label: '帳號狀態',
                field: 'status',
                align: 'center',
                inputType: 'select',
                options: ['All', '停', '啟用']
            },
            {
                name: 'name',
                label: '總代名稱',
                field: 'keyword',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'contact',
                label: '手機',
                field: 'contact',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'keyword',
                label: '郵箱',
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
            openActionDialog,
            handleSelectedRows
        };
    },
});
</script>
  
<style>
.label {
    margin-right: 1vw;
}

.q-card.q-card--bordered.no-shadow {
    background: unset;
    border: unset;
}

.date-row {
    display: flex;
    align-items: center;
    justify-content: center;
}

.justify-end {
    justify-content: flex-end !important;
}

.btn {
    margin: 0px 4px !important;
}
</style>
  