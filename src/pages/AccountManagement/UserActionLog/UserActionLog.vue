<template>
    <q-page padding>
        <q-slide-transition>
            <div class="search-container q-mb-md" v-if="visible">
                <div class="search-area">
                    <div class="first-item">
                        <q-input class="input" v-model="form.type" label="帳號" dense outlined />
                        <q-select class="input" v-model="form.type" :options="['All', '停', '啟用']" label="请选择" dense outlined />
                        <q-input class="input" v-model="form.type" label="名稱" dense outlined />
                        <q-input class="input" v-model="form.type" label="頁面" dense outlined />
                        <q-input class="input" v-model="form.type" label="異動時間" dense outlined />
                        <q-input class="input" v-model="form.type" label="關鍵字" dense outlined />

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
            </q-table>
        </q-card-section>

        <ListPagination />
    </q-page>
</template>

<script lang="ts" setup>
import ListPagination from 'src/components/paginations/ListPagination.vue';

import { ref, reactive } from 'vue';
const form = {
    type: ''
}
const show = ref(false)
const visible = ref(true)
const openActionDialog = () => {
    show.value = true
}
const toggleVisibility = () => {
    visible.value = !visible.value
}

const tableData = reactive([
    {
        account: 'admin',
        username: 'admin',
        page: '總代帳號管理',
        record: '新增總代帳號[OOOO]',
        date: '2023-08-12 12:01:58'
    },
]);

const tableColumn = [
    {
        name: 'account',
        label: '帳號',
        field: 'account',
        sortable: false,
        align: 'center',
    },
    {
        name: 'username',
        label: '名稱',
        field: 'username',
        sortable: false,
        align: 'center',
    },
    {
        name: 'page',
        label: '頁面',
        field: 'page',
        sortable: false,
        align: 'center',
    },
    {
        name: 'record',
        label: '紀錄',
        field: 'record',
        sortable: false,
        align: 'center',
    },
    {
        name: 'date',
        label: '異動時間',
        field: 'date',
        sortable: false,
        align: 'center',
    },
];
</script>
