<template>
    <q-page padding>
        <div class="row">

            <div class="flex items-center q-pa-xs">
                <span class="label">產品類型</span>
                <q-select dense outlined style="min-width: 200px" v-model="searchFormInitData.productType"
                    :options="['CNY', 'USD', 'TNY']" label="產品類型" />
            </div>
            <div class="flex items-center q-pa-xs">
                <span class="label">產品</span>
                <q-select dense outlined style="min-width: 200px" v-model="searchFormInitData.product"
                    :options="['Slot', 'Bbin', 'Cq9']" label="產品" />
            </div>

            <div class="flex items-center q-pa-xs">
                <span class="label">關鍵字</span>
                <q-input outlined dense v-model="searchFormInitData.keyword" label="關鍵字" />
            </div>
            <div class="flex items-center q-pa-xs">
                <q-btn class="btn-search" color="purple" @click="search(searchBaseData)">查詢</q-btn>
            </div>
        </div>
        <div style="margin-top:2em;">
            <div v-if="getSelectedString()">
                <div class="date-row justify-end">
                    <div class="q-pa-md">
                        <q-input filled v-model="maintenanceStart">
                            <template v-slot:prepend>
                                <q-icon name="event" class="cursor-pointer">
                                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                        <q-date v-model="maintenanceStart" mask="YYYY-MM-DD HH:mm">
                                            <div class="row items-center justify-end">
                                                <q-btn v-close-popup label="Close" color="primary" flat />
                                            </div>
                                        </q-date>
                                    </q-popup-proxy>
                                </q-icon>
                            </template>

                            <template v-slot:append>
                                <q-icon name="access_time" class="cursor-pointer">
                                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                        <q-time v-model="maintenanceStart" mask="YYYY-MM-DD HH:mm" format24h>
                                            <div class="row items-center justify-end">
                                                <q-btn v-close-popup label="Close" color="primary" flat />
                                            </div>
                                        </q-time>
                                    </q-popup-proxy>
                                </q-icon>
                            </template>
                        </q-input>
                    </div>
                    至
                    <div class="q-pa-md">
                        <q-input filled v-model="maintenanceEnd">
                            <template v-slot:prepend>
                                <q-icon name="event" class="cursor-pointer">
                                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                        <q-date v-model="maintenanceEnd" mask="YYYY-MM-DD HH:mm">
                                            <div class="row items-center justify-end">
                                                <q-btn v-close-popup label="Close" color="primary" flat />
                                            </div>
                                        </q-date>
                                    </q-popup-proxy>
                                </q-icon>
                            </template>

                            <template v-slot:append>
                                <q-icon name="access_time" class="cursor-pointer">
                                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                        <q-time v-model="maintenanceEnd" mask="YYYY-MM-DD HH:mm" format24h>
                                            <div class="row items-center justify-end">
                                                <q-btn v-close-popup label="Close" color="primary" flat />
                                            </div>
                                        </q-time>
                                    </q-popup-proxy>
                                </q-icon>
                            </template>
                        </q-input>
                    </div>
                    <q-btn class="btn" color="blue">批次儲存</q-btn>

                    <q-btn class="btn" color="red">批次維護</q-btn>
                    <q-btn class="btn" color="green">批次撤銷</q-btn>
                </div>
            </div>

            <q-table v-if="tableData" :rows="tableData" :columns="columns" hide-bottom class="no-shadow" flat bordered
                selection="multiple" v-model:selected="selected">
                :rows-per-page-options="[5, 10, 15]">
                <template v-slot:body-cell-maintainTime="props">
                    <q-td :props="props">
                        <div class="date-row">
                            <div class="q-pa-md">
                                <q-input filled v-model="props.row.maintainTime">
                                    <template v-slot:prepend>
                                        <q-icon name="event" class="cursor-pointer">
                                            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                                <q-date v-model="props.row.maintainTime" mask="YYYY-MM-DD HH:mm">
                                                    <div class="row items-center justify-end">
                                                        <q-btn v-close-popup label="Close" color="primary" flat />
                                                    </div>
                                                </q-date>
                                            </q-popup-proxy>
                                        </q-icon>
                                    </template>

                                    <template v-slot:append>
                                        <q-icon name="access_time" class="cursor-pointer">
                                            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                                <q-time v-model="props.row.maintainTime" mask="YYYY-MM-DD HH:mm" format24h>
                                                    <div class="row items-center justify-end">
                                                        <q-btn v-close-popup label="Close" color="primary" flat />
                                                    </div>
                                                </q-time>
                                            </q-popup-proxy>
                                        </q-icon>
                                    </template>
                                </q-input>
                            </div>
                            至
                            <div class="q-pa-md">
                                <q-input filled v-model="props.row.maintainTime">
                                    <template v-slot:prepend>
                                        <q-icon name="event" class="cursor-pointer">
                                            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                                <q-date v-model="props.row.maintainTime" mask="YYYY-MM-DD HH:mm">
                                                    <div class="row items-center justify-end">
                                                        <q-btn v-close-popup label="Close" color="primary" flat />
                                                    </div>
                                                </q-date>
                                            </q-popup-proxy>
                                        </q-icon>
                                    </template>

                                    <template v-slot:append>
                                        <q-icon name="access_time" class="cursor-pointer">
                                            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                                <q-time v-model="props.row.maintainTime" mask="YYYY-MM-DD HH:mm" format24h>
                                                    <div class="row items-center justify-end">
                                                        <q-btn v-close-popup label="Close" color="primary" flat />
                                                    </div>
                                                </q-time>
                                            </q-popup-proxy>
                                        </q-icon>
                                    </template>
                                </q-input>
                            </div>
                            <q-btn color="blue">儲存</q-btn>
                        </div>

                    </q-td>
                </template>

                <template v-slot:body-cell-actions="props">
                    <q-td :props="props">
                        <div class="q-gutter-sm">
                            <q-btn color="red">立即維護</q-btn>
                            <q-btn color="green">撤銷</q-btn>
                            <!-- Add more buttons here if needed -->
                        </div>
                    </q-td>
                </template>
            </q-table>
            <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize"
                :totalSize="totalSize" />

        </div>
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
import { getCreditList } from '/src/api/credit.ts';
import { useSearchCondition } from '/src/hook/searchCondition';
import { useSearch } from '/src/hook/useSearch';
export default defineComponent({
    name: 'product-maintenance-settings',
    components: {
        ListPagination: defineAsyncComponent(() =>
            import('components/paginations/ListPagination.vue')
        ),
    },
    setup() {
        let { spinShow, tableData, totalSize, search } = useSearch(getCreditList);
        let { searchBaseData, addSearchCondition } = useSearchCondition();

        const searchFormInitData = ref({
            page: 1,
            pageSize: 10,
            productType: '',
            product: '',
            keyword: '',
        });

        const selected = ref([]);

        const maintenanceStart = ref();

        const maintenanceEnd = ref();

        searchBaseData.value.offset =
            (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
        searchBaseData.value.size = searchFormInitData.value.pageSize;

        const columns = [
            { name: 'category', align: 'left', label: '產品類型', field: 'category', sortable: true },
            { name: 'name', align: 'left', label: '產品', field: 'name', sortable: true },
            { name: 'activatedQuantity', align: 'left', label: '啟用數量', field: 'activatedQuantity', sortable: true },
            { name: 'status', align: 'left', label: '狀態', field: 'status', sortable: true },
            { name: 'maintainTime', align: 'left', label: '維護時間', field: 'maintainTime', sortable: true },
            { name: 'actions', align: 'left', label: '功能', field: 'actions', sortable: false },
            // ... more columns here
        ]

        // 初始化資料
        const init = async () => {
            await search(searchBaseData.value);
            // await getPlatformDropdownList().then(res => platformDropdownList.value = res.data)
            // await getMemberTagDropdownList().then(res => labelListDropdownList.value = res.data)
        };



        const toggleStatus = (row, key) => {
            row[key] = !row[key];
            // After updating the status, you might want to emit an event or call an API to sync with the backend
            // this.$emit('status-changed', { row, [key]: row[key] });
            // Or call your API service here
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
            search,
            fetch,
            spinShow,
            maintenanceStart,
            maintenanceEnd,
            searchBaseData,
            columns,
            selected,
            tableData,
            totalSize,
            searchFormInitData,
            toggleStatus,
            getSelectedString() {
                return selected.value.length === 0 ? false : true
            }
        };
    },
});
</script>


  
<style lang="scss" scoped>
::v-deep(.q-field--dense .q-field__label) {
    font-size: 14px;
    top: 10px !important;
}

::v-deep(.q-field__control),
::v-deep(.q-field__marginal) {
    height: unset !important;
}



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
  