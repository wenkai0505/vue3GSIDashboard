<template>
    <div>
        <!-- Use the TableShared component and pass required props -->
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event">
            <!-- Slot content goes here, if needed -->
        </table-shared>
    </div>
</template>
  
<script lang="ts">
import { useI18n } from 'vue-i18n';
import { defineComponent, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn, DialogForm } from 'src/interface/common';

export default defineComponent({
    components: {
        TableShared
    },
    setup() {
        const { t } = useI18n();

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'account',
                label: t('menu.account'),
                field: 'account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'username',
                label: t('menu.username'),
                field: 'username',
                sortable: false,
                align: 'center',
            },
            {
                name: 'page',
                label: t('menu.page'),
                field: 'page',
                sortable: false,
                align: 'center',
            },
            {
                name: 'record',
                label: t('menu.record'),
                field: 'record',
                sortable: false,
                align: 'center',
            },
            {
                name: 'date',
                label: t('menu.date'),
                field: 'date',
                sortable: false,
                align: 'center',
            },
        ]);

        const searchColumn = computed((): SearchColumn[] => [

            {
                name: 'account',
                label: t('menu.account'),
                field: 'account',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'username',
                label: t('menu.username'),
                field: 'username',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'page',
                label: t('menu.page'),
                field: 'page',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'date',
                label: t('menu.date'),
                field: 'date',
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
            fetchTableData
        };
    },
});
</script>
  