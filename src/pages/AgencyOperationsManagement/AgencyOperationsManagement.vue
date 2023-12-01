<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
    <q-page class="q-pa-sm">

        <div class="row">

            <div class="flex items-center q-pa-xs">

                <q-select dense outlined style="min-width: 135px;margin-right: 25px;"
                    v-model="searchFormInitData.productType" :options="['CNY', 'USD', 'TNY']" label="產品類型" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.product"
                    :options="['Slot', 'Bbin', 'Cq9']" label="產品" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.product"
                    :options="['Slot', 'Bbin', 'Cq9']" label="遊戲名稱" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-select dense outlined style="min-width: 135px;margin-right: 25px;" v-model="searchFormInitData.product"
                    :options="['Slot', 'Bbin', 'Cq9']" label="遊戲名稱" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-input outlined dense style="width: 145px;margin-right: 25px;" v-model="searchFormInitData.keyword"
                    label="關鍵字" />
            </div>
            <div class="flex items-center q-pa-xs">
                <q-btn class=" btn-search" color="purple" @click="search(searchBaseData)">查詢</q-btn>
            </div>
        </div>
        <div style="margin-top:2em;">


            <q-table v-if="tableData" :rows="tableData" :columns="tableColumn" hide-bottom class="no-shadow">
                <template v-slot:body="props">
                    <q-tr :props="props">
                        <q-td key="id" :props="props">{{ props.row.id }}</q-td>
                        <q-td key="category" :props="props">{{ props.row.category }}</q-td>
                        <q-td key="game" :props="props">{{ props.row.game }}</q-td>
                        <q-td key="count" :props="props">{{ props.row.count }}</q-td>
                        <q-td key="game" :props="props">{{ props.row.game }}</q-td>
                        <q-td key="route_switch" :props="props">
                            <q-toggle v-model="props.row.route_switch"
                                @update:model-value="toggleStatus(props.row, 'route_switch')" color="green" />
                        </q-td>
                        <q-td key="route_switch" :props="props">
                            <q-toggle v-model="props.row.route_switch"
                                @update:model-value="toggleStatus(props.row, 'route_switch')" color="green" />
                        </q-td>

                        <q-td key="actions" :props="props" style="width: 100px;">
                            <div class="q-gutter-sm transition-button" @mouseover="hoverStates[props.row.id] = true"
                                @mouseleave="hoverStates[props.row.id] = false">
                                <q-btn v-if="hoverStates[props.row.id]" color="green">
                                    轉跳至代理端
                                </q-btn>
                                <q-btn v-else color="green" icon="forward">
                                </q-btn>
                            </div>
                        </q-td>

                    </q-tr>
                </template>
            </q-table>
            <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize"
                :totalSize="totalSize" />
            <ActionDialog v-model="openAction" />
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
    name: 'agency-operations-management',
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
        const hoverStates = ref({});

        // Inside the init function or where you fetch the table data
        const initHoverStates = (rows) => {
            hoverStates.value = rows.reduce((acc, row) => {
                acc[row.id] = false;
                return acc;
            }, {});
        };

        onMounted(async () => {
            await init();
            initHoverStates(tableData.value); // Pass the fetched table data
        });

        searchBaseData.value.offset =
            (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
        searchBaseData.value.size = searchFormInitData.value.pageSize;

        const tableColumn = [
            { name: 'id', align: 'center', label: '總代名稱', field: 'id', sortable: true },
            { name: 'category', align: 'left', label: '代理帳號', field: 'category', sortable: true },
            { name: 'game', align: 'left', label: '代理名稱', field: 'game', sortable: true },
            { name: 'count', align: 'center', label: '網站名稱', field: 'count', sortable: true },
            { name: 'personnel_switch', align: 'center', label: '前端網址', field: 'personnel_switch', sortable: false },
            { name: 'route_switch', align: 'center', label: '前端啟/停用', field: 'route_switch', sortable: false },
            { name: 'route_switch', align: 'center', label: '代理端啟/停用', field: 'route_switch', sortable: false },
            { name: 'actions', align: 'left', label: '功能', field: 'actions', sortable: false },
            // Add additional fields as necessary
        ];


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
            hoverStates,
            fetch,
            spinShow,
            searchBaseData,
            tableColumn,
            tableData,
            totalSize,
            searchFormInitData,
            toggleStatus,
        };
    },
});
</script>

<style lang="scss" scoped>
/* ... existing styles ... */

::v-deep(.q-field--dense .q-field__label) {
    font-size: 14px;
    top: 10px !important;
}


.label {
    margin-right: 1vw;
}

.q-card.q-card--bordered.no-shadow {
    background: unset;
    border: unset;
}

.q-btn {
    transition: opacity 1s ease-in-out;
    opacity: 1;
    /* Default state with full opacity */
}

.q-btn:hover {
    opacity: 0.5;
    /* Half transparent when hovered */
}
</style>
