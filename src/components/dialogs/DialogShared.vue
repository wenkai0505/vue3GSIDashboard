<!-- ModalShared.vue -->
<template>
    <!-- <q-dialog>
        <q-card class="custom-dialog">
            <div class="title q-pl-lg q-pr-sm q-py-md">{{ title }}
                <q-space />
                <q-btn icon="close" flat round dense v-close-popup />
            </div>
            <slot name="body"></slot>
        </q-card>
    </q-dialog> -->

    <q-dialog>
        <q-card>
            <div class="title">{{ title }}</div>

            <div style="max-height: 70vh;" class="scroll">
                <slot name="body"></slot>
            </div>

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
.q-dialog__inner>div {
    border-radius: 6px;
}

.scroll {
    overflow-x: hidden;
}

::-webkit-scrollbar {
    height: 12px;
    width: 14px;
    background: transparent;
    z-index: 12;
    overflow: visible;
}

::-webkit-scrollbar-thumb {
    width: 10px;
    background: #5D77E0;
    border-radius: 10px;
    z-index: 12;
    border: 4px solid rgba(0, 0, 0, 0);
    background-clip: padding-box;
    -webkit-transition: background-color .28s ease-in-out;
    transition: background-color .28s ease-in-out;
    margin: 4px;
    min-height: 32px;
    min-width: 32px;
}

::-webkit-scrollbar-thumb:hover {
    background: #5D77E0;
}

.title {
    display: flex;
    background: #5D77E0;
    color: white;
    font-size: 1.25rem;
    font-weight: 500;
    letter-spacing: 0.0125em;
    padding: 18px 32px;
}
</style>