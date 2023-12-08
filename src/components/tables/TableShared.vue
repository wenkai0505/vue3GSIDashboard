<!-- eslint-disable vue/no-unused-vars -->
<template>
    <q-card class="no-shadow no-border bg-unset">
        <q-card-section class="q-pb-none">
            <q-form>
                <q-slide-transition>
                    <div class="search-container q-mb-md" v-if="visible">
                        <div class="search-area">
                            <div class="first-item">
                                <template v-for="column in props.searchColumn" :key="column.name">
                                    <!-- Render q-select if inputType is 'select' -->
                                    <div>
                                        <q-select v-if="column.inputType === 'select'" :key="`${column.field}-select`"
                                            v-model="searchFormInitData[column.field]" :options="column.options"
                                            :label="column.label" dense outlined
                                            style="min-width: 135px; margin-right: 25px;" />


                                        <date-range-selector v-else-if="column.inputType === 'range'"
                                            :key="`${column.field}-range`" v-model="searchFormInitData[column.field]"
                                            @input="handleDateRangeInput($event)"></date-range-selector>

                                        <!-- Render q-input if inputType is 'text', 'number', or 'date' -->
                                        <q-input v-else :key="`${column.field}-input`"
                                            v-model="searchFormInitData[column.field]" :label="column.label"
                                            :type="column.inputType" dense outlined
                                            style="min-width: 135px; margin-right: 25px;" />
                                    </div>

                                </template>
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
                <div class="button-area q-mb-md" v-if="isAddbutton">
                    <!-- <q-btn icon-right="archive" label="匯出" class="icon" /> -->
                    <q-btn @click="openActionDialog" color="secondary">新增</q-btn>
                </div>
            </q-form>
        </q-card-section>
        <q-card-section>
            <q-table square hide-bottom v-model:pagination="initialPagination" :rows="tableData" :loading="loading"
                :columns="props.tableColumn" row-key="name" :filter="filter">
                <template v-slot:loading>
                    <q-inner-loading showing color="primary" />
                </template>

                <template v-for="(col, index) in props.tableColumn" v-slot:[`body-cell-${col.name}`]="props"
                    :key="col.name">
                    <q-td :style="{ width: col.width }">

                        <template v-if="col.dataType === 'string'">
                            <!-- Render for string dataType -->
                            {{ props.row[col.field] }}
                        </template>
                        <template v-else-if="col.dataType === 'decimal'">
                            <!-- Render for decimal dataType -->
                            {{ new Intl.NumberFormat().format(props.row[col.field]) }}
                        </template>
                        <template v-else-if="col.dataType === 'date'">
                            <!-- Render for date dataType -->
                            {{ new Date(props.row[col.field]).toLocaleDateString() }}
                        </template>
                        <template v-else-if="col.dataType === 'switch'">
                            <!-- Render for switch dataType -->
                            <q-toggle v-model="props.row[col.field]" />
                        </template>

                        <slot v-else-if="col.dataType === 'custom'" :name="`body-cell-${col.name}`" v-bind="props"></slot>
                        <template v-else>
                            <!-- Default render if no dataType matched -->
                            {{ props.row[col.field] }}
                        </template>
                    </q-td>
                </template>
                <template v-slot:bottom>
                    <tr>
                        <td :colspan="2">Total:</td>
                        <td>{{ 0 }}</td>
                    </tr>
                </template>
            </q-table>
        </q-card-section>
        <q-card-actions class="q-pa-md table-pagination">
            <div class="float-left-pagination">
                {{ `共${totalSize}条` }}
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
import { ref, defineProps, defineEmits, withDefaults, computed, watch, reactive } from 'vue';
import { TableColumn, SearchColumn, SearchFormData } from 'src/interface/common';
import DateRangeSelector from 'components/SharedComponents/DateRangeSelector.vue';

const props = withDefaults(defineProps<{
    isAddbutton: boolean;
    loading: boolean;
    tableData: any[];
    tableColumn: TableColumn[];
    searchColumn: SearchColumn[];
    page: number;
    pageSize: number;
    totalSize: number;
}>(), {
    loading: false,
    isAddbutton: false,
    tableData: () => [],
    tableColumn: () => [],
    searchColumn: () => [],
    page: 1,
    pageSize: 5,
    totalSize: 0,
});

const visible = ref(true)
const toggleVisibility = () => {
    visible.value = !visible.value
}

const openActionDialog = () => {
    emits('open:dialog');
}

const emits = defineEmits([
    'update:page',
    'update:pageSize',
    'open:dialog',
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



const searchFormInitData: SearchFormData = reactive({});

// Initialize searchFormInitData with default values based on searchColumn
props.searchColumn.forEach((column) => {
    if (column.searchable) {
        searchFormInitData[column.field] = ''; // Or any default value you prefer
    }
});

const handleDateRangeInput = (num: any) => {

    searchFormInitData.from = num.from;
    searchFormInitData.to = num.to;

};

// Watcher to log changes
watch(searchFormInitData, (newValue) => {
    console.log(JSON.stringify(newValue, null, 2));
}, { deep: true });

</script>
  
<style lang="scss" scoped>
::v-deep .q-field__control {
    height: 40px;
    align-items: center;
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
  