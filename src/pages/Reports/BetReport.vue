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
import { defineComponent, ref, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';
import { useI18n } from 'vue-i18n';

export default defineComponent({
    components: {
        TableShared,
    },
    setup() {

        const { t } = useI18n();
        const show = ref(false)
        const openActionDialog = () => {
            show.value = true
        }

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'bet_number',
                label: t('menu.wager_number'),
                field: 'bet_number',
                sortable: false,
                align: 'center',
            },
            {
                name: 'member_account',
                label: t('menu.member_account'),
                field: 'member_account',
                sortable: false,
                align: 'center',
            },
            {
                name: 'bet_date',
                label: t('menu.bet_date'),
                field: 'bet_date',
                sortable: false,
                align: 'center',
            },
            {
                name: 'end_date',
                label: t('menu.settlement_date'),
                field: 'end_date',
                sortable: false,
                align: 'center',
            },
            {
                name: 'status',
                label: t('menu.status'),
                field: 'status',
                sortable: false,
                align: 'center',
            },
            {
                name: 'currency',
                label: t('menu.currency'),
                field: 'currency',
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
                name: 'games',
                label: t('menu.game'),
                field: 'games',
                sortable: false,
                align: 'center',
            },
            {
                name: 'bet_amount',
                label: t('menu.bet_amount'),
                field: 'bet_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'valid_bet_amount',
                label: t('menu.valid_bet'),
                field: 'valid_bet_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'winlose_amount',
                label: t('menu.winlose'),
                field: 'winlose_amount',
                sortable: false,
                align: 'center',
            },
            {
                name: 'winrate_count',
                label: t('menu.winrate_count'),
                field: 'winrate_count',
                sortable: false,
                align: 'center',
            },
            {
                name: 'event_amount',
                label: t('menu.event_amount'),
                field: 'event_amount',
                sortable: false,
                align: 'center',
            },
        ]);

        const searchColumn = computed((): SearchColumn[] => [
            {
                name: 'masterAgent',
                label: t('menu.master_agent'),
                field: 'masterAgent',
                align: 'center',
                inputType: 'select',
                options: ['Mtest1', 'Mtest2', 'Mtest3']
            },
            {
                name: 'agent',
                label: t('menu.agent'),
                field: 'agent',
                align: 'center',
                inputType: 'select',
                options: ['Atest1', 'Atest2', 'Atest3']
            },
            {
                name: 'currency',
                label: t('menu.currency'),
                field: 'currency',
                align: 'center',
                inputType: 'select',
                options: ['IDR', 'MYR', 'SGD', 'USD']
            },
            {
                name: 'date',
                label: t('menu.date'),
                field: 'date',
                align: 'center',
                inputType: 'range',
            },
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
                name: 'bet_number',
                label: t('menu.wager_number'),
                field: 'bet_number',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'member_account',
                label: t('menu.member_account'),
                field: 'member_account',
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
            t,
        };
    },
});
</script>
  