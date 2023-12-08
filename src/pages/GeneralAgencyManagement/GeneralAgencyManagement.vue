<template>
    <q-page padding>
        <q-slide-transition>
            <div class="search-container q-mb-md" v-if="visible">
                <div class="search-area">
                    <div class="first-item">
                        <q-input class="input" v-model="form.type" label="總代帳號" dense outlined />
                        <q-select class="input" v-model="form.type" :options="['All', '停', '啟用']" label="停/啟用" dense
                            outlined />
                        <q-select class="input" v-model="form.type" :options="['All', '停', '啟用']" label="帳號狀態" dense
                            outlined />
                        <q-input class="input" v-model="form.type" label="總代名稱" dense outlined />
                        <q-input class="input" v-model="form.type" label="手機" dense outlined />
                        <q-input class="input" v-model="form.type" label="郵箱" dense outlined />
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
                        <q-td key="masterAgentID" :props="props">{{ props.row.masterAgentID }}</q-td>
                        <q-td key="masterAgentAccount" :props="props">{{ props.row.masterAgentAccount }}</q-td>
                        <q-td key="masterAgentName" :props="props">{{ props.row.masterAgentName }}</q-td>
                        <q-td key="contact" :props="props">{{ props.row.contact }}</q-td>
                        <q-td key="date" :props="props">{{ props.row.date }}</q-td>
                        <q-td key="status" :props="props">
                            <q-toggle v-model="props.row.status" color="green" />
                        </q-td>
                        <q-td key="accountStatus" :props="props">
                            <q-toggle v-model="props.row.accountStatus" color="green" />
                        </q-td>
                        <q-td key="action" :props="props" style="width: 100px;">
                            <div class="q-gutter-sm transition-button">
                                <q-btn color="blue">
                                    綁定驗證
                                </q-btn>
                                <q-btn color="green">
                                    編輯
                                </q-btn>
                            </div>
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

const tableData = ref([
    {
        masterAgentID: 'A168',
        masterAgentAccount: 'a16888',
        masterAgentName: '一路發集團',
        contact: 'Mike',
        date: '2023-01-01 13:59:11',
        status: true,
        accountStatus: false,
        action: '',
    },
    {
        masterAgentID: 'B666',
        masterAgentAccount: 'b66666',
        masterAgentName: '666集團',
        contact: 'Jack',
        date: '2023-01-01 13:59:11',
        status: true,
        accountStatus: false,
        action: '',
    },
    {
        masterAgentID: 'C888',
        masterAgentAccount: 'c88888',
        masterAgentName: '888集團',
        contact: 'Andy',
        date: '2023-01-01 13:59:11',
        status: true,
        accountStatus: false,
        action: '',
    },
    {
        masterAgentID: 'F771',
        masterAgentAccount: 'f77111',
        masterAgentName: '奇異集團',
        contact: 'Jones',
        date: '2023-01-01 13:59:11',
        status: true,
        accountStatus: false,
        action: '',
    },
    {
        masterAgentID: 'A250',
        masterAgentAccount: 'a25000',
        masterAgentName: '賓士集團',
        contact: 'Kevin',
        date: '2023-01-01 13:59:11',
        status: false,
        accountStatus: true,
        action: '',
    },
]);

const tableColumn = [
    {
        name: 'masterAgentID',
        label: '總代ID',
        field: 'masterAgentID',
        sortable: false,
        align: 'center',
    },
    {
        name: 'masterAgentAccount',
        label: '總代帳號',
        field: 'masterAgentAccount',
        sortable: false,
        align: 'center',
    },
    {
        name: 'masterAgentName',
        label: '總代名稱',
        field: 'masterAgentName',
        sortable: false,
        align: 'center',
    },
    {
        name: 'contact',
        label: '聯絡人',
        field: 'contact',
        sortable: false,
        align: 'center',
    },
    {
        name: 'date',
        label: '建立時間',
        field: 'date',
        sortable: false,
        align: 'center',
    },
    {
        name: 'status',
        label: '啟/停用',
        field: 'status',
        sortable: false,
        align: 'center',
    },
    {
        name: 'accountStatus',
        label: '帳號狀態',
        field: 'accountStatus',
        sortable: false,
        align: 'center',
    },
    {
        name: 'action',
        label: '功能',
        field: 'action',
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