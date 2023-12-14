
  
<template>
    <div>
        <table-shared :isAddbutton="false" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" :isMultiselect="true" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @update:selected="handleSelectedRows">

            <template v-slot:body-cell-maintainence_period="props">
                <q-td :props="props">
                    <div class="date-row">
                        <div style="padding: 5px 10px;">
                            <!-- <DateRangeSelector :value="props.row.maintainTime"
                                @input="handleDateRangeInput(props.row, $event)" /> -->
                            <DateRangeSelector :value="props.row.maintainence_period" />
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
                    </div>
                </q-td>
            </template>

        </table-shared>
    </div>
</template>
  
<script lang="ts">
import { useI18n } from 'vue-i18n';
import { computed, defineComponent } from 'vue';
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
        const { t } = useI18n();

        const handleSelectedRows = (selectedRows: any) => {
            console.log(selectedRows);
        }

        const tableColumn = computed((): TableColumn[] => [
            {
                name: 'category',
                align: 'center',
                label: t('menu.product_type'),
                field: 'category',
                sortable: true
            },
            {
                name: 'name',
                align: 'center',
                label: t('menu.product'),
                field: 'name',
                sortable: true
            },
            {
                name: 'activated_quantity',
                align: 'center',
                label: t('menu.activated_quantity'),
                field: 'activated_quantity',
                sortable: true
            },
            {
                name: 'status',
                align: 'center',
                label: t('menu.status'),
                field: 'status',
                sortable: true
            },
            {
                name: 'maintainence_period',
                align: 'center',
                label: t('menu.maintenance_period'),
                field: 'maintenance_period',
                sortable: true,
                inputType: 'date',
                dataType: 'custom',
                width: '120px',
            },
            {
                name: 'actions',
                align: 'center',
                label: t('menu.actions'),
                field: 'actions',
                sortable: false,
                dataType: 'custom',
            },
            // ... more columns here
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
  