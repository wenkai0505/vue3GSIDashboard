<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
    <q-page class="q-pa-sm">

        <div class="row">

            <div class="flex items-center q-pa-xs">

                <q-select dense outlined style="min-width: 135px;margin-right: 15px;"
                    v-model="searchFormInitData.productType" :options="['CNY', 'USD', 'TNY']" label="總代帳號" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-select dense outlined style="min-width: 135px;margin-right: 15px;" v-model="searchFormInitData.switch"
                    :options="['Slot', 'Bbin', 'Cq9']" label="停/啟用" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-select dense outlined style="min-width: 135px;margin-right: 15px;" v-model="searchFormInitData.status"
                    :options="['Slot', 'Bbin', 'Cq9']" label="帳號狀態" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-input outlined dense style="width: 145px;margin-right: 15px;" v-model="searchFormInitData.name"
                    label="總代名稱" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-input outlined dense style="width: 145px;margin-right: 15px;" v-model="searchFormInitData.phone"
                    label="手機" />
            </div>
            <div class="flex items-center q-pa-xs">

                <q-input outlined dense style="width: 145px;margin-right: 15px;" v-model="searchFormInitData.email"
                    label="Email" />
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
                        <q-td key="status" :props="props">
                            <div class="q-gutter-sm">
                                <q-btn color="grey">未凍結</q-btn>
                            </div>
                        </q-td>
                        <q-td key="actions" :props="props">
                            <div class="q-gutter-sm">
                                <q-btn color="blue" @click="openModal2WithRowData(props.row)">解除綁定</q-btn>
                                <q-btn color="green" @click="openModalWithRowData(props.row)">編輯</q-btn>

                            </div>
                        </q-td>

                    </q-tr>
                </template>
            </q-table>
            <ListPagination v-model:page="searchBaseData.page" v-model:pageSize="searchBaseData.pageSize"
                :totalSize="totalSize" />

            <edit-modal-component2 v-model="modal2Open" :row-data="selectedRowData" />
            <edit-modal-component v-model="modalOpen" :row-data="selectedRowData" />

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
    name: 'general-agency-management',
    components: {
        ListPagination: defineAsyncComponent(() =>
            import('components/paginations/ListPagination.vue')
        ),
        'edit-modal-component': defineAsyncComponent(() =>
            import('components/SharedComponents/ModalComponent.vue')
        ), 'edit-modal-component2': defineAsyncComponent(() =>
            import('components/SharedComponents/ModalComponent2.vue')
        ),
    },
    setup() {
        let { spinShow, tableData, totalSize, search } = useSearch(getCreditList);
        let { searchBaseData, addSearchCondition } = useSearchCondition();
        const modalOpen = ref(false); const modal2Open = ref(false);
        const selectedRowData = ref({});

        const openModalWithRowData = (rowData) => {
            selectedRowData.value = rowData;
            modalOpen.value = true;
        };

        const openModal2WithRowData = (rowData) => {
            selectedRowData.value = rowData;
            modal2Open.value = true;
        };

        const searchFormInitData = ref({
            page: 1,
            pageSize: 10,
            productType: '',
            product: '',
            keyword: '',
        });

        searchBaseData.value.offset =
            (searchFormInitData.value.page - 1) * searchFormInitData.value.pageSize;
        searchBaseData.value.size = searchFormInitData.value.pageSize;

        const tableColumn = [
            { name: 'id', align: 'center', label: '總代ID', field: 'id', sortable: true },
            { name: 'category', align: 'left', label: '總代帳號', field: 'category', sortable: true },
            { name: 'game', align: 'left', label: '總代名稱', field: 'game', sortable: true },
            { name: 'count', align: 'center', label: '聯絡人', field: 'count', sortable: true },
            { name: 'personnel_switch', align: 'center', label: '建立時間', field: 'personnel_switch', sortable: false },
            { name: 'route_switch', align: 'center', label: '啟/停用', field: 'route_switch', sortable: false },
            { name: 'status', align: 'center', label: '帳號狀態', field: 'status', sortable: false },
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
            fetch,
            spinShow,
            searchBaseData,
            tableColumn,
            tableData,
            totalSize,
            searchFormInitData,
            toggleStatus,
            openModalWithRowData,
            openModal2WithRowData,
            modalOpen,
            modal2Open,
            selectedRowData
        };
    },
});
</script>
  
<style lang="scss" scoped>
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
</style>
  