<template>
    <q-page padding>
        <q-slide-transition>
            <div class="search-container q-mb-md" v-if="visible">
                <div class="search-area">
                    <div class="first-item">
                        <q-select dense outlined v-model="form.productType" :options="['CNY', 'USD', 'TNY']" label="產品類型" />
                        <q-select dense outlined v-model="form.product" :options="['Slot', 'Bbin', 'Cq9']" label="產品" />
                        <q-input outlined dense v-model="form.keyword" label="關鍵字" />
                    </div>
                    <div class="second-item">
                        <q-btn class="button" color="purple">查詢</q-btn>
                    </div>
                </div>
            </div>
        </q-slide-transition>
        <div class="visible-area q-mb-md">
            <div @click="toggleVisibility" v-if="visible">
                隱藏
                <q-icon class="icon" name="keyboard_arrow_down" />
            </div>
            <div @click="toggleVisibility" v-else>
                顯示
                <q-icon class="icon" name="keyboard_arrow_down" />
            </div>
        </div>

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
  