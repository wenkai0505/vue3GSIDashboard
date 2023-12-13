
  
<template>
    <div>
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData"
            :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize"
            :isMultiselect="true" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event"
            @update:selected="handleSelectedRows" @open:dialog="openActionDialog">

            <template v-slot:body-cell-maintainTime="props">
                <q-td :props="props">
                    <div class="date-row">
                        <div style="padding: 5px 10px;">
                            <!-- <DateRangeSelector :value="props.row.maintainTime"
                                @input="handleDateRangeInput(props.row, $event)" /> -->
                            <DateRangeSelector :value="props.row.maintainTime" />
                        </div>

                        <!-- <q-btn color="blue" @click="saveMaintainTime(props)">儲存</q-btn> -->
                        <q-btn color="blue">儲存</q-btn>
                    </div>

                </q-td>
            </template>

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
import { computed, defineComponent, ref } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';

import DateRangeSelector from 'components/SharedComponents/DateRangeSelector.vue';

import { TableColumn, SearchColumn } from 'src/interface/common';
export default defineComponent({
    components: {
        TableShared,
        DateRangeSelector
    },
    setup() {

        const show = ref(false)
        const openActionDialog = () => {
            show.value = true
        }

        const handleSelectedRows = (selectedRows: any) => {
            console.log(selectedRows);
        }

        const tableColumn = computed((): TableColumn[] => [
            { name: 'category', align: 'left', label: '產品類型', field: 'category', sortable: true },
            { name: 'name', align: 'left', label: '產品', field: 'name', sortable: true },
            { name: 'activatedQuantity', align: 'left', label: '啟用數量', field: 'activatedQuantity', sortable: true },
            { name: 'status', align: 'left', label: '狀態', field: 'status', sortable: true },
            { name: 'maintainTime', align: 'left', label: '維護時間', field: 'maintainTime', sortable: true, width: '120px', inputType: 'date', dataType: 'custom' },
            { name: 'actions', align: 'left', label: '功能', field: 'actions', sortable: false, dataType: 'custom', width: '100px' },
            // ... more columns here
        ]);



        const searchColumn = computed((): SearchColumn[] => [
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
                name: 'keyword',
                label: '关键字',
                field: 'keyword',
                align: 'center',
                inputType: 'text',
            },
        ]);

        // Create a function that fetches data
        const fetchDataFunction = (params: { offset: number; limit: number }) => {
            const data = generateMockData(100, tableColumn.value);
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
  