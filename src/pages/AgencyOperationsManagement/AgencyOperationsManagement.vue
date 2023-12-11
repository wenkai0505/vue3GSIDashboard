<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
    <div>
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData"
            :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize"
            :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event"
            @update:selected="handleSelectedRows" @open:dialog="openActionDialog">



            <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                    <div class="q-gutter-sm transition-button" @mouseover="hoverStates[props.row.id] = true"
                        @mouseleave="hoverStates[props.row.id] = false">
                        <q-btn v-if="hoverStates[props.row.id]" color="green">
                            轉跳至代理端
                        </q-btn>
                        <q-btn v-else color="green" icon="forward">
                        </q-btn>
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


        interface HoverStates {
            [key: string]: boolean;
        }

        // Then use the interface to define hoverStates
        const hoverStates = ref<HoverStates>({});

        // Inside the init function or where you fetch the table data
        const initHoverStates = (rows: any[]) => {
            hoverStates.value = rows.reduce((acc: { [x: string]: boolean; }, row: { id: string | number; }) => {
                acc[row.id] = false;
                return acc;
            }, {});
        };

        const tableColumn: TableColumn[] = [
            { name: 'id', align: 'center', label: '總代名稱', field: 'id', sortable: true },
            { name: 'category', align: 'left', label: '代理帳號', field: 'category', sortable: true },
            { name: 'game', align: 'left', label: '代理名稱', field: 'game', sortable: true },
            { name: 'count', align: 'center', label: '網站名稱', field: 'count', sortable: true },
            { name: 'personnel_switch', align: 'center', label: '前端網址', field: 'personnel_switch', dataType: 'switch', sortable: false },
            { name: 'route_switch', align: 'center', label: '前端啟/停用', field: 'route_switch', dataType: 'switch', sortable: false },
            { name: 'route_switch2', align: 'center', label: '代理端啟/停用', field: 'route_switch2', dataType: 'switch', sortable: false },
            { name: 'actions', align: 'left', label: '功能', field: 'actions', sortable: false, dataType: 'custom', width: '80px' },
        ];


        const searchColumn: SearchColumn[] = [
            {
                name: 'product_type',
                label: '產品類型',
                field: 'product_type',
                align: 'center',
                inputType: 'select',
                options: ['CNY', 'USD', 'TNY']
            },
            {
                name: 'product',
                label: '產品',
                field: 'product',
                align: 'center',
                inputType: 'select',
                options: ['Slot', 'Bbin', 'Cq9']
            },
            {
                name: 'name',
                label: '遊戲名稱',
                field: 'keyword',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'contact',
                label: '關鍵字',
                field: 'contact',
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

        fetchTableData().then(() => {
            initHoverStates(tableData.value);
        });
        return {
            loading,
            tableData,
            tableColumn,
            currentPage,
            currentPageSize,
            totalSize,
            show,
            searchColumn,
            hoverStates,
            fetchTableData,
            openActionDialog,
            handleSelectedRows,
            initHoverStates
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
  