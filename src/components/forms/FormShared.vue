<template>
    <q-form @submit="onSubmit">
        <div class="form-area">
            <q-scroll-area>
                <template v-for="item in dialogForm" :key="item.key">
                    <div class="q-px-lg q-mb-md">
                        <div class="label q-mb-xs">{{ item.label }}</div>
                        <q-input v-if="item.inputType === 'input'" :type="item.type" v-model="item.value" autocomplete="off" outlined />
                        <q-select v-else-if="item.inputType === 'select'" v-model="item.value" :options="item.options" dense outlined />
                        <q-option-group v-else-if="item.inputType === 'checkbox'" v-model="item.value" :options="item.options" type="checkbox" color="primary" dense />
                        <slot v-else-if="item.inputType === 'custom'" :name="`${item.key}`" :item="item"></slot>
                    </div>
                </template>
            </q-scroll-area>
            <div class="footer q-px-lg q-py-md">
                <q-btn type="submit" label="確定" class="button-submit col-5" v-close-popup />
                <q-btn type="reset" outline label="取消" class="button-cancel col-5" v-close-popup />
            </div>
        </div>
    </q-form>
</template>

<script>
export default {
    props: {
        dialogForm: Object
    },
    setup(props) {

        const onSubmit = () => {
            console.log('Form submitted with dialogForm:', JSON.parse(JSON.stringify(props.dialogForm)));
            onReset()
        };

        const onReset = () => {
            props.dialogForm.forEach((item) => {
                if (item.inputType === 'checkbox') {
                    // Initialize as an array if it's a checkbox group
                    item.value = [];
                } else {
                    item.value = null;
                }
            });
        };

        return {
            onSubmit, onReset
        }
    }
}
</script>

<style scoped>
.form-area .label {
    color: #505050;
}

.form-area .q-scrollarea {
    height: 450px;
    margin-right: 2px;
}

.form-area .footer {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.form-area .footer .button-submit {
    background: #0D0DF8;
    color: #AEAEFD;
    border-radius: 8px;
}

.form-area .footer .button-cancel {
    border: 1px solid #0D0DF8;
    color: #0D0DF8;
    border-radius: 8px;
}
</style>