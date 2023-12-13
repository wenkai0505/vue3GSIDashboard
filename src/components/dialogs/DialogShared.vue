<!-- ModalShared.vue -->
<template>
    <q-dialog>
        <q-card class="custom-dialog">
            <div class="title q-pl-lg q-pr-sm q-py-md">{{ title }}
                <q-space />
                <q-btn icon="close" flat round dense v-close-popup />
            </div>
            <slot name="body"></slot>
        </q-card>
    </q-dialog>
</template>

<script>
export default {
    props: {
        isOpen: Boolean,
        title: String,
    },
}
</script>

<style>
.q-dialog__inner>div::-webkit-scrollbar {
    display: none;
}

.custom-dialog {
    width: 700px;
    background: #F5F6FF;
    border-radius: 12px;
}

.custom-dialog .title {
    display: flex;
    color: #553B85;
    font-size: 1.25rem;
    font-weight: 500;
    line-height: 2rem;
    letter-spacing: 0.0125em;
}

.q-dialog__inner--minimized>div {
    max-height: calc(100vh - 48px) !important;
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
}
</style>