<!-- eslint-disable vue/multi-word-component-names -->
<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
    <div>
        <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @update:selected="handleSelectedRows" @open:dialog="openActionDialog">

            <template v-slot:body-cell-action="props">
                <q-td :props="props">
                    <div class="action-area">
                        <!-- <q-item-section>
              <q-btn color="secondary" label="編輯" @click="openActionDialog" />
            </q-item-section>
            <q-item-section>
              <q-btn color="white" text-color="primary" label="下載" @click="openDownloadDialog" />
            </q-item-section>
            <q-item-section>
              <q-btn color="red" label="刪除" @click="openDeleteDialog" />
            </q-item-section> -->
                        <q-btn flat round icon="edit" size="sm" @click="openActionDialog">
                            <q-tooltip class="bg-blue">{{ t('menu.edit') }}</q-tooltip>
                        </q-btn>
                        <q-btn flat round icon="download" size="sm" @click="openDownloadDialog">
                            <q-tooltip class="bg-blue">{{ t('menu.download') }}</q-tooltip>
                        </q-btn>
                        <q-btn flat round icon="delete" size="sm" @click="openDeleteDialog">
                            <q-tooltip class="bg-blue">{{ t('menu.delete') }}</q-tooltip>
                        </q-btn>
                    </div>
                </q-td>
            </template>

        </table-shared>

        <ActionDialog v-model="openAction" />
        <DownloadDialog v-model="openDownload" />
        <DeleteDialog v-model="openDelete" />

    </div>
</template>

<script lang="ts">
import { useI18n } from 'vue-i18n';
import { defineComponent, ref, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';
import ActionDialog from '/src/pages/DocumentDownload/components/ActionDialog.vue'
import DownloadDialog from '/src/pages/DocumentDownload/components/DownloadDialog.vue'
import DeleteDialog from '/src/pages/DocumentDownload/components/DeleteDialog.vue'

export default defineComponent({
    components: {
        TableShared,
        ActionDialog,
        DownloadDialog,
        DeleteDialog,
    },
    setup() {
        const { t } = useI18n();
        const show = ref(false)

        const handleSelectedRows = (selectedRows: any) => {
            console.log(selectedRows);
        }
        const openAction = ref(false)
        const openDownload = ref(false)
        const openDelete = ref(false)
        const data = ref([])
        const openActionDialog = () => {
            openAction.value = true
        }
        const openDownloadDialog = () => {
            openDownload.value = true
        }
        const openDeleteDialog = () => {
            openDelete.value = true
        }
        const draggedIndex = ref(null);

        const dragStart = (index: any) => {
            console.log('dragStart', index);
            draggedIndex.value = index;
        }
        const allowDrop = (event: { preventDefault: () => void; }) => {
            console.log('allowDrop');
            event.preventDefault();
        }
        const drop = (targetIndex: any) => {
            console.log(targetIndex, 'drop');
            // const draggedItem = data.value[draggedIndex.value];
            // data.value.splice(draggedIndex.value, 1);
            // data.value.splice(targetIndex, 0, draggedItem);
            console.log(data.value, 'data');
        }
        const isDragOver = (index: null) => {
            console.log(index, 'index')
            return draggedIndex.value === index;
        };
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

        const tableColumn = computed((): TableColumn[] => [
            { name: 'id', label: t('menu.sequence'), field: 'id', sortable: true, align: 'left' },
            { name: 'Type', label: t('menu.type'), field: 'Type', sortable: true, align: 'left' },
            { name: 'Object', label: t('menu.display_target'), field: 'Object', sortable: true, align: 'left' },
            { name: 'Title', label: t('menu.title'), field: 'Title', sortable: false, align: 'center' },
            { name: 'CreatedTime', label: t('menu.created_on'), field: 'CreatedTime', sortable: false, align: 'center', dataType: 'date' },
            { name: 'Time', label: t('menu.display_time'), field: 'Time', sortable: false, align: 'center', dataType: 'date' },
            { name: 'Enable_disable', label: t('menu.active_disabled'), field: 'Enable_disable', sortable: false, align: 'center', dataType: 'switch' },
            { name: 'action', label: t('menu.action'), field: 'action', sortable: false, align: 'center', dataType: 'custom' },
        ]);

        const searchColumn = computed((): SearchColumn[] => [
            {
                name: 'type',
                label: t('menu.type'),
                field: 'type',
                align: 'center',
                inputType: 'select',
                options: ['CNY', 'USD', 'TNY']
            },
            {
                name: 'product',
                label: t('menu.display_target'),
                field: 'product',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'contact',
                label: t('menu.keyword'),
                field: 'contact',
                align: 'center',
                inputType: 'text',
            },
            {
                name: 'product',
                label: t('menu.active_disabled'),
                field: 'product',
                align: 'center',
                inputType: 'select',
                options: [t('menu.active'), t('menu.inactive')]
            },
            {
                name: 'date',
                label: t('menu.date'),
                field: 'date',
                align: 'center',
                inputType: 'range',
            }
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
            draggedIndex,
            dragStart,
            allowDrop,
            drop,
            isDragOver,
            fetchTableData,
            openAction,
            openActionDialog,
            handleSelectedRows,
            initHoverStates,
            openDownload,
            openDownloadDialog,
            openDelete,
            openDeleteDialog,
            t,
        };
    },
});
</script>

<style lang="scss" scoped>
::v-deep(.q-field__control) {
    height: 40px;
    align-items: center;
}

::v-deep(.q-field__label) {
    top: 0.7vw;
    font-size: 14px;
}

.label {
    margin-right: 1vw;
}

.table-pagination {
    ::v-deep(.q-field__control) {
        width: 100px;
    }

    span {
        margin: 0 1vw;
    }
}

.btn-search {
    background-color: #652DCC !important;
    border-radius: 10px;
}

::v-deep(.q-table) {
    thead {
        background-color: #0d0df8 !important;
        color: #fff;
    }

    tbody {
        tr {
            &:nth-child(even) {
                background-color: #EAEBF0 !important;
            }

            &:hover {
                background-color: #c1caff !important;
            }
        }
    }
}
</style>
