<template>
    <div>
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @open:dialog="openActionDialog">
        </table-shared>
    </div>
</template>
  
<script lang="ts">
import { useI18n } from 'vue-i18n';
import { defineComponent, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';

export default defineComponent({
    components: {
        TableShared,
    },
    setup() {
        const { t } = useI18n();

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'product_type',
                label: t('menu.product_type'),
                field: 'product_type',
                sortable: false,
                align: 'center',
            },
            {
                name: 'product',
                label: t('menu.product'),
                field: 'product',
                sortable: false,
                align: 'center',
            },
            {
                name: 'game_code',
                label: t('menu.game_code'),
                field: 'game_code',
                sortable: false,
                align: 'center',
            },
            {
                name: 'chinese_simplified',
                label: t('menu.chinese_simplified'),
                field: 'chinese_simplified',
                sortable: false,
                align: 'center',
            },
            {
                name: 'chinese_traditional',
                label: t('menu.chinese_traditional'),
                field: 'chinese_traditional',
                sortable: false,
                align: 'center',
            },
            {
                name: 'english',
                label: t('menu.english'),
                field: 'english',
                sortable: false,
                align: 'center',
            },
            {
                name: 'personnel_switch',
                label: t('menu.personnel_switch'),
                field: 'personnel_switch',
                sortable: false,
                align: 'center',
                dataType: 'switch'
            },
        ]);



        const searchColumn = computed((): SearchColumn[] => [
            {
                name: 'product_type',
                label: t('menu.product_type'),
                field: 'product_type',
                align: 'center',
                inputType: 'select',
                options: ['Slot', 'Live Casino', 'Sport', 'Fishing']
            },
            {
                name: 'product',
                label: t('menu.product'),
                field: 'product',
                align: 'center',
                inputType: 'select',
                options: ['WOW Gaming', 'Pragmatic Play', 'PG Soft']
            },
            {
                name: 'game_name',
                label: t('menu.game_name'),
                field: 'game_name',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'keyword',
                label: t('menu.keyword'),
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
            t,
            loading,
            tableData,
            tableColumn,
            currentPage,
            currentPageSize,
            totalSize,
            searchColumn,
            fetchTableData,
        };
    },
});
</script>
  