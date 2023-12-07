<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
    <q-page padding>
        <q-slide-transition>
            <div class="search-container q-mb-md" v-if="visible">
                <div class="search-area">
                    <div class="first-item">
                        <q-select dense outlined v-model="form.productType" :options="['CNY', 'USD', 'TNY']" label="產品類型" />
                        <q-select dense outlined v-model="form.product" :options="['Slot', 'Bbin', 'Cq9']" label="產品" />
                        <q-input outlined dense v-model="form.gameName" label="遊戲名稱" />
                        <q-input outlined dense v-model="form.keyword" label="關鍵字" />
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

        <div class="button-area q-mb-md">
            <!-- <q-btn icon-right="archive" label="匯出" class="icon" /> -->
            <q-btn @click="openActionDialog" color="secondary">新增</q-btn>
        </div>

        <q-card-section class="q-pa-none">
            <q-table :rows="tableData" :columns="tableColumn" hide-bottom separator="cell" class="no-shadow">
                <template v-slot:body="props">
                    <q-tr :props="props">
                        <q-td key="productType" :props="props">{{ props.row.productType }}</q-td>
                        <q-td key="product" :props="props">{{ props.row.product }}</q-td>
                        <q-td key="gameCode" :props="props">{{ props.row.gameCode }}</q-td>
                        <q-td key="simplied" :props="props">{{ props.row.simplied }}</q-td>
                        <q-td key="traditional" :props="props">{{ props.row.traditional }}</q-td>
                        <q-td key="english" :props="props">{{ props.row.english }}</q-td>
                        <q-td key="route_switch" :props="props">
                            <q-toggle v-model="props.row.route_switch" color="green" />
                        </q-td>
                    </q-tr>
                </template>
            </q-table>
        </q-card-section>

        <ListPagination />
    </q-page>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import ListPagination from 'src/components/paginations/ListPagination.vue';
const form = {
    productType: '',
    product: '',
    keyword: '',
    gameName: '',
}
const show = ref(false)
const visible = ref(true)
const openActionDialog = () => {
    show.value = true
}
const toggleVisibility = () => {
    visible.value = !visible.value
}

const tableData = ref([
    {
        productType: 'SLOTS',
        product: 'WOW',
        gameCode: 'wow_slots_001',
        simplied: '狂暴野牛',
        traditional: '狂暴野牛',
        english: '狂暴野牛',
        route_switch: true,
    },
    {
        productType: 'SLOTS',
        product: 'WOW',
        gameCode: 'wow_slots_002',
        simplied: '狂暴野牛II',
        traditional: '狂暴野牛II',
        english: '狂暴野牛II',
        route_switch: true,
    },
    {
        productType: 'SLOTS',
        product: 'WOW',
        gameCode: 'wow_slots_003',
        simplied: '野牛逆襲',
        traditional: '野牛逆襲',
        english: '野牛逆襲',
        route_switch: true,
    },
    {
        productType: 'SLOTS',
        product: 'WOW',
        gameCode: 'wow_slots_004',
        simplied: '奧林匹斯之鍊',
        traditional: '奧林匹斯之鍊',
        english: '奧林匹斯之鍊',
        route_switch: false,
    },
    {
        productType: 'SLOTS',
        product: 'WOW',
        gameCode: 'wow_slots_005',
        simplied: '急速賽車',
        traditional: '急速賽車',
        english: '急速賽車',
        route_switch: true,
    },
]);

const tableColumn = [
    {
        name: 'productType',
        label: '產品類型',
        field: 'productType',
        sortable: false,
        align: 'center',
    },
    {
        name: 'product',
        label: '產品',
        field: 'product',
        sortable: false,
        align: 'center',
    },
    {
        name: 'gameCode',
        label: '遊戲代碼',
        field: 'gameCode',
        sortable: false,
        align: 'center',
    },
    {
        name: 'simplied',
        label: '簡',
        field: 'simplied',
        sortable: false,
        align: 'center',
    },
    {
        name: 'traditional',
        label: '繁',
        field: 'traditional',
        sortable: false,
        align: 'center',
    },
    {
        name: 'english',
        label: '英',
        field: 'english',
        sortable: false,
        align: 'center',
    },
    {
        name: 'route_switch',
        label: '入口開關',
        field: 'route_switch',
        sortable: false,
        align: 'center',
    },
];

</script>

<style scoped>
/* Page */
.visible-area {
    display: flex;
    justify-content: end;
    align-items: center;
    color: #555555;
    cursor: pointer;
}

.visible-area .icon {
    font-size: 1.715em;
}

.action-area {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
}

/* Modal */
.q-dialog__inner>div::-webkit-scrollbar {
    display: none;
}

.custom-modal {
    width: 700px;
    background: #F5F6FF;
    border-radius: 12px;
}

.custom-modal .title {
    color: #553B85;
}

.custom-modal label {
    color: #505050;
}

:deep(.q-card) {
    background: #eaebf8;
    border-radius: 8px !important;
}

.two-col-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 24px;
}

.three-col-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 20px;
    margin-bottom: 24px;

}

@media screen and (max-width: 600px) {

    .two-col-grid,
    .three-col-grid {
        grid-template-columns: 1fr;
    }

    .input-col-grid {
        grid-template-columns: 1fr 1fr !important;
    }
}

.custom-card-title {
    background: #553B85;
    color: #F5F6FF;
}

.custom-input {
    min-width: 100%;
}

:deep(.q-field--outlined .q-field__control) {
    height: 40px;
}

.flex-column {
    display: flex;
    flex-direction: column;
}

.custom-label {
    color: black;
}

.custom-box-label {
    padding: 2px 8px;
    color: #553B85;
}

.custom-box {
    background: white;
    border: none;
    border-radius: 4px;
    margin-bottom: 4px;
    padding: 2px 8px;
    text-align: left;
    cursor: pointer;
}

.button-submit {
    background: #0D0DF8;
    color: #AEAEFD;
    border-radius: 8px;
}

.button-cancel {
    border: 1px solid #0D0DF8;
    color: #0D0DF8;
    border-radius: 8px;
}

.button-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

:deep(.q-editor__toolbar-group) {
    display: flex;
}

:deep(.q-scrollarea__content) {
    position: unset !important;
}

:deep(.q-dialog__inner>div) {
    overflow: unset !important;
}

:deep(.q-dialog__inner--minimized>div) {
    max-height: none !important;
}

.q-form label {
    color: #505050;
}
</style>
  