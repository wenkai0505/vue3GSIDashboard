<template>
    <q-dialog>
        <q-card class="custom-modal">
            <div class="title text-h6 q-px-lg q-py-md">新增/編輯帳號</div>
            <q-scroll-area class="q-px-lg" style="height: 450px; max-height: 450px; margin-right: 2px">
                <slot name="header" :title="title"></slot>

            </q-scroll-area>

            <div class="button-grid q-px-lg q-py-md">
                <q-btn label="確定" class="button-submit col-5" v-close-popup />
                <q-btn outline label="取消" class="button-cancel col-5" v-close-popup />
            </div>
        </q-card>
    </q-dialog>
</template>

<script>
export default {
    props: {
        show: Boolean
    }
}
</script>

<style>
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
</style>