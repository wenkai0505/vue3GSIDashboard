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
import { ref, defineProps, defineEmits, withDefaults, computed } from 'vue';

import { TableColumn, SearchColumn } from 'src/interface/common';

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



const searchFormInitData: Record<string, string> = {};

props.searchColumn.forEach((column) => {
    if (column.searchable) {
        const initialValue = '';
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
  