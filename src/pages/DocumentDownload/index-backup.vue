<template>
    <q-page class="q-pa-sm">
        <div class="q-pb-md">
            <q-form class="q-gutter-md">
                <div class="row">
                    <div class="flex items-center q-pa-xs">
                        <q-select dense outlined bg-color="white" style="min-width: 135px;margin-right: 25px;"
                            v-model="searchFormInitData.type" :options="['All', 'Free', 'Paid']" label="類型" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                        <q-select dense outlined bg-color="white" style="min-width: 135px;margin-right: 25px;"
                            v-model="searchFormInitData.object" :options="['All', 'Free', 'Paid']" label="對象" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                        <q-input outlined dense style="width: 145px;margin-right: 25px;"
                            v-model="searchFormInitData.keyword" label="關鍵字" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                        <q-select dense outlined bg-color="white" style="min-width: 135px;margin-right: 25px;"
                            v-model="searchFormInitData.toggle" :options="['All', 'Free', 'Paid']" class="float-right"
                            label="停/啟用" />
                    </div>
                    <div class="flex items-center q-pa-xs">
                        <q-input filled v-model="date">
                            <template v-slot:prepend>
                                <q-icon name="event" class="cursor-pointer">
                                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                        <q-date v-model="searchFormInitData.date" mask="YYYY-MM-DD HH:mm">
                                            <div class="row items-center justify-center">
                                                <q-btn v-close-popup label="Close" color="primary" flat />
                                            </div>
                                        </q-date>
                                    </q-popup-proxy>
                                </q-icon>
                            </template>

                            <template v-slot:append>
                                <q-icon name="access_time" class="cursor-pointer">
                                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                        <q-time v-model="date" mask="YYYY-MM-DD HH:mm" format24h>
                                            <div class="row items-center justify-center">
                                                <q-btn v-close-popup label="Close" color="primary" flat />
                                            </div>
                                        </q-time>
                                    </q-popup-proxy>
                                </q-icon>
                            </template>
                        </q-input>
                    </div>
                    <div class="flex items-center q-pa-xs">
                        <q-btn color="primary" @click="search(searchBaseData)" class="btn-search">查詢</q-btn>
                    </div>
                </div>
            </q-form>
        </div>
        <q-card class="no-shadow" bordered>
            <q-card-section class="q-pa-none">
                <q-table v-if="tableData" :rows="tableData" :columns="columns" hide-bottom class="no-shadow">
                    <template v-slot:body-cell-id="props">
                        <q-td :draggable="true" @dragstart="dragStart(props.row.id)" @dragover.prevent="allowDrop"
                            @drop="drop(props.row.id)" @dragenter="dragEnter(props.row.id)" @dragleave="dragLeave"
                            :class="{ 'drag-over': isDragOver(props.row.id) }" style="height: 50px;">
                            {{ props.row.id }}
                        </q-td>
                    </template>
                    <template v-slot:body-cell-Enable_disable="props">
                        <q-td :props="props">
                            <q-item>
                                <q-item-section>
                                    <q-toggle v-model="props.row.Enable_disable" color="green" />
                                </q-item-section>
                            </q-item>
                        </q-td>
                    </template>
                    <template v-slot:body-cell-Title="props">
                        <q-td :props="props">
                            <q-item>
                                <q-item-section>
                                    {{ props.row.Title }}
                                </q-item-section>
                            </q-item>
                        </q-td>
                    </template>
                    <template v-slot:body-cell-Action="props">
                        <q-td :props="props">
                            <q-item>
                                <q-item-section>
                                    <q-btn color="secondary" label="編輯" @click="openActionDialog" />
                                </q-item-section>
                                <q-item-section>
                                    <q-btn color="white" text-color="primary" label="下載" @click="openDownloadDialog" />
                                </q-item-section>
                                <q-item-section>
                                    <q-btn color="red" label="刪除" @click="openDeleteDialog" />
                                </q-item-section>
                            </q-item>
                        </q-td>
                    </template>
                </q-table>
            </q-card-section>
        </q-card>
        <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize"
            :totalSize="totalSize" />
        <ActionDialog v-model="openAction" />
        <DownloadDialog v-model="openDownload" />
        <DeleteDialog v-model="openDelete" />
    </q-page>
</template>
  
<script>
import {
    defineComponent,
    defineAsyncComponent,
    ref,
    watch,
    onMounted,
} from 'vue';
import ActionDialog from '/src/pages/DocumentDownload/components/ActionDialog.vue'
import DownloadDialog from '/src/pages/DocumentDownload/components/DownloadDialog.vue'
import DeleteDialog from '/src/pages/DocumentDownload/components/DeleteDialog.vue'
import { getCreditList } from '../../api/credit.ts';
import { useSearchCondition } from '../../hook/searchCondition';
import { useSearch } from '../../hook/useSearch';

const columns = [
    { name: 'id', label: '排序', field: 'id', sortable: true, align: 'left' },
    { name: 'Type', label: '類型', field: 'Type', sortable: true, align: 'left' },
    { name: 'Object', label: '顯示對象', field: 'Object', sortable: true, align: 'left' },
    { name: 'Title', label: '標題', field: 'Title', sortable: false, align: 'center' },
    { name: 'CreatedTime', label: '建立時間', field: 'CreatedTime', sortable: false, align: 'center' },
    { name: 'Time', label: '顯示時間', field: 'Time', sortable: false, align: 'center' },
    { name: 'Enable_disable', label: '啟/停用', field: 'Enable_disable', sortable: false, align: 'center' },
    { name: 'Action', label: '功能', field: 'Action', sortable: false, align: 'center' },
];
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

const dragStart = (index) => {
    console.log('dragStart', index);
    draggedIndex.value = index;
}
const allowDrop = (event) => {
    console.log('allowDrop');
    event.preventDefault();
}
const drop = (targetIndex) => {
    console.log(targetIndex, 'drop');
    const draggedItem = data.value[draggedIndex.value];
    data.value.splice(draggedIndex.value, 1);
    data.value.splice(targetIndex, 0, draggedItem);
    console.log(data.value, 'data');
}
const isDragOver = (index) => {
    console.log(index, 'index')
    return draggedIndex.value === index;
};
export default defineComponent({
    name: 'announcement-page',
    components: {
        ActionDialog,
        DownloadDialog,
        DeleteDialog,
        ListPagination: defineAsyncComponent(() =>
            import('components/paginations/ListPagination.vue')
        )
    },
    setup() {
        let { spinShow, tableData, totalSize, search } = useSearch(getCreditList);
        // [說明] searchBaseData為全頁面都有的參數 ,  searchFormInitData 為該頁面多出來的搜尋條件(非共用)
        let { searchBaseData, addSearchCondition } = useSearchCondition();
        let searchFormInitData = ref({
            page: 1,
            pageSize: 10,
            type: '',
            object: '',
            currency: '',
            keyword: '',
            toggle: '',
            date: ''
        });

        searchBaseData.value.offset =
            (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
        searchBaseData.value.size = searchFormInitData.value.pageSize;

        // 初始化資料
        const init = async () => {
            await search(searchBaseData.value);
        };

        const fetch = () => {
            search(searchBaseData.value);
        };

        onMounted(async () => {
            await init();
        });

        watch(
            () => searchFormInitData,
            () => {
                addSearchCondition(searchFormInitData.value);
            },
            {
                deep: true,
                immediate: true,
            }
        );

        watch(
            () => searchBaseData.value.page,
            (newPage) => {
                searchBaseData.value.offset =
                    (newPage - 1) * searchFormInitData.value.pageSize;
                search(searchBaseData.value);
            }
        );

        watch(
            () => searchBaseData.value.pageSize,
            (newSize) => {
                searchBaseData.value.page = 1;
                searchBaseData.value.size = newSize;
                search(searchBaseData.value);
            }
        );
        return {
            columns,
            openAction,
            openActionDialog,
            draggedIndex,
            dragStart,
            allowDrop,
            drop,
            isDragOver,
            search,
            fetch,
            spinShow,
            searchBaseData,
            tableData,
            totalSize,
            searchFormInitData,
            data,
            openDownload,
            openDownloadDialog,
            openDelete,
            openDeleteDialog
        };
    }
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