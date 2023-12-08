<template>
    <q-card class="no-shadow no-border bg-unset">
        <q-card-section class="q-pb-none">
            <q-form>
                <div class="row">
                    <!-- Iterate over columns to create search inputs -->
                    <template v-for="column in props.tableColumn" :key="column.name">
                        <div class="flex items-center q-pa-xs" v-if="column.searchable">
                            <!-- Render q-select if inputType is 'select' -->
                            <q-select v-if="column.inputType === 'select'" :key="`${column.field}-select`"
                                v-model="searchFormInitData[column.field]" :options="column.options" :label="column.label"
                                dense outlined style="min-width: 135px; margin-right: 25px;" />
                            <!-- Render q-input if inputType is 'text', 'number', or 'date' -->
                            <q-input v-else :key="`${column.field}-input`" v-model="searchFormInitData[column.field]"
                                :label="column.label" :type="column.inputType" dense outlined
                                style="min-width: 135px; margin-right: 25px;" />
                        </div>
                    </template>

                    <div class="flex items-center q-pa-xs">
                        <q-btn color="purple">查詢</q-btn>
                    </div>
                </div>
            </q-form>
        </q-card-section>
        <q-card-section>
            <q-table square hide-bottom v-model:pagination="initialPagination" :rows="tableData" :loading="loading"
                :columns="props.tableColumn" row-key="name" :filter="filter">
                <template v-slot:loading>
                    <q-inner-loading showing color="primary" />
                </template>
            </q-table>
        </q-card-section>
        <q-card-actions class="q-py-md q-px-none table-pagination">
            <div class="float-left-pagination">
                <span>{{ `共${totalSize}条` }}</span>
                <q-select dense outlined style="min-width: 100px" :modelValue="pageSize" @update:modelValue="updatePageSize"
                    :options="pageSizeOption" class="float-right" label="条/页" />
            </div>
            <div class="float-right-pagination">
                <q-pagination :modelValue="page" @update:modelValue="updatePage" :min="1" :max="maxPages" :max-pages="6"
                    direction-links outline />
            </div>
        </q-card-actions>
    </q-card>
</template>
  
<script lang="ts" setup>
import { ref, defineProps, defineEmits, withDefaults, computed, reactive } from 'vue';

interface TableColumn {
    name: string;
    required?: boolean;
    label: string;
    align?: 'left' | 'right' | 'center';
    field: string;
    sortable?: boolean;
    searchable?: boolean;
    inputType?: 'text' | 'number' | 'date' | 'select';
    options?: string[];
}

const props = withDefaults(defineProps<{
    loading: boolean;
    tableData: any[];
    tableColumn: TableColumn[];
    page: number;
    pageSize: number;
    totalSize: number;
}>(), {
    loading: false,
    tableData: () => [],
    tableColumn: () => [],
    page: 1,
    pageSize: 5,
    totalSize: 0,
});


const emits = defineEmits([
    'update:page',
    'update:pageSize',
]);

const pageSizeOption = [5, 10, 20, 50, 100];
const filter = ref('');
const initialPagination = ref({
    sortBy: 'desc',
    descending: false,
    rowsPerPage: props.pageSize,
});

const maxPages = computed(() => Math.ceil(props.totalSize / props.pageSize));

const updatePageSize = (num: number) => {
    initialPagination.value.rowsPerPage = num;
    emits('update:pageSize', num);

};

const updatePage = (num: number) => {
    emits('update:page', num);
};



const searchFormInitData: Record<string, string> = {};

// Loop through the table columns and initialize searchFormInitData
props.tableColumn.forEach((column) => {
    if (column.searchable) {
        const initialValue = ''; // Initialize with an empty string or appropriate default
        searchFormInitData[column.field] = initialValue;
    }
});


</script>
  
<style lang="scss" scoped>
::v-deep .q-field__control {
    height: 40px;
}

::v-deep .q-field__label {
    top: 0.7vw;
    font-size: 14px;
}

.label {
    margin-right: 1vw;
}

.table-pagination {
    &-wrap {
        .q-card-actions {
            padding-top: 0;
            padding-bottom: 0;
        }
    }

    ::v-deep .q-field__control {
        width: 100px;
    }

    span {
        margin: 0 1vw;
    }
}

.bg-unset,
.q-card,
.q-table__card {
    background: unset !important;
}

.float-left-pagination,
.float-right-pagination {
    float: left;
    width: 50%;
    justify-content: flex-start;
    display: flex;
    align-items: center;
    gap: 10px;

    &.float-right-pagination {
        float: right;
        justify-content: flex-end;
    }
}
</style>
  