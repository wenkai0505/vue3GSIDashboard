<template>
    <div>
        <q-input filled style="min-width: 235px !important;" v-model="dateRangeLabel">
            <template v-slot:prepend>
                <q-icon name="event" class="cursor-pointer" @click="toggleDatepicker" />
                <q-popup-proxy ref="qPopupProxy" cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="dateRange" range @input="handleDateInput" />
                    <div class="row  q-mt-md custom-range">
                        <div class="custom-menu">
                            <q-btn flat label="昨天" @click="setYesterday" />
                            <q-btn flat label="今天" @click="setToday" />
                            <q-btn flat label="这两日" @click="set2daysAgo" />
                            <q-btn flat label="这三日" @click="set3daysAgo" />
                            <q-btn flat label="本周" @click="setThisWeek" />
                            <q-btn flat label="上周" @click="setLastWeek" />
                            <q-btn flat label="本月" @click="setThisMonth" />
                            <q-btn flat label="上月" @click="setLastMonth" />
                        </div>

                    </div>
                </q-popup-proxy>
            </template>
        </q-input>
    </div>
</template>
  
<script>
export default {
    name: 'DateRangePicker',
    props: {
        value: {
            type: Object,
            default: () => ({ from: '', to: '' }),
        }
    },
    data() {
        return {
            dateRange: { ...this.value },
            dateRangeLabel: '',
            showDatepicker: false
        }
    },
    watch: {
        value(val) {
            this.dateRange = { ...val };
            this.updateDateRangeLabel();
        },
        'dateRange.from': function (newVal, oldVal) {
            console.log(this.dateRange);
            if (newVal && this.dateRange.to) {
                this.confirmSelection();
            }
        },
        'dateRange.to': function (newVal, oldVal) {
            console.log(this.dateRange);
            if (newVal && this.dateRange.from) {
                this.confirmSelection();
            }
        },
    },
    methods: {
        setToday() {
            const today = new Date();
            this.setDateRange(today, today);
            this.hideDatepicker();
        },
        setYesterday() {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            this.setDateRange(yesterday, yesterday);
            this.hideDatepicker();
        },
        set2daysAgo() {
            const today = new Date();
            const twoDaysAgo = new Date();
            twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
            this.setDateRange(twoDaysAgo, today);
            this.hideDatepicker();
        },
        set3daysAgo() {
            const today = new Date();
            const threeDaysAgo = new Date();
            threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
            this.setDateRange(threeDaysAgo, today);
            this.hideDatepicker();
        },
        clearSelection() {
            this.setDateRange('', '');
            this.hideDatepicker();
        },
        setDateRange(from, to) {
            this.dateRange = {
                from: this.formatDate(from),
                to: this.formatDate(to)
            };
            this.updateDateRangeLabel();
        },
        formatDate(date) {
            return date instanceof Date ? date.toISOString().substring(0, 10) : '';
        },
        updateDateRangeLabel() {
            this.dateRangeLabel = this.dateRange.from && this.dateRange.to
                ? `${this.dateRange.from} 至 ${this.dateRange.to}`
                : '';
        },
        confirmSelection() {
            console.log(this.dateRange);
            this.updateDateRangeLabel();
            this.$emit('input', this.dateRange); // Emit the selected range
            this.hideDatepicker();
        },
        // Add methods for 'This Week', 'Last Week', 'This Month', 'Last Month'...
        toggleDatepicker() {
            this.showDatepicker = !this.showDatepicker;
        },
        hideDatepicker() {
            this.showDatepicker = false;
            this.$refs.qPopupProxy.hide(); // Explicitly hide the popup
        },
        handleDateInput(value) {
            // If both from and to dates are selected, confirm the selection
            if (value && value.from && value.to) {
                this.confirmSelection();
            }
        },
        setThisWeek() {
            let start = new Date();
            let end = new Date();

            // Set to the first day of this week
            start.setDate(start.getDate() - start.getDay());

            // Set to the last day of this week
            end.setDate(end.getDate() - end.getDay() + 6);

            this.setDateRange(start, end);
        },

        setLastWeek() {
            let start = new Date();
            let end = new Date();

            // Set to the first day of last week
            start.setDate(start.getDate() - start.getDay() - 7);

            // Set to the last day of last week
            end.setDate(end.getDate() - end.getDay() - 1);

            this.setDateRange(start, end);
        },

        setThisMonth() {
            let start = new Date();
            let end = new Date();

            // Set to the first day of this month
            start.setDate(1);

            // Set to the last day of this month
            end.setMonth(end.getMonth() + 1);
            end.setDate(0);

            this.setDateRange(start, end);
        },

        setLastMonth() {
            let start = new Date();
            let end = new Date();

            // Set to the first day of last month
            start.setMonth(start.getMonth() - 1);
            start.setDate(1);

            // Set to the last day of last month
            end.setMonth(end.getMonth());
            end.setDate(0);

            this.setDateRange(start, end);
        },

    }
}
</script>
<style >
.custom-range {

    margin: 1.5em 1em;
    padding-right: 4em;

    >.custom-menu {
        flex-direction: column;
        align-items: flex-start;
        display: flex;

        >button {
            padding: 10px 6px;
            box-shadow: rgba(99, 99, 99, 0.07) 0px 1px 0px 0px;

            >span {
                text-align: left !important;
                font-size: 13px;
            }
        }
    }

}

.q-menu.q-position-engine.scroll {
    display: flex !important;
    flex-direction: row-reverse;
}

::v-deep(.q-field--dense .q-field__label) {
    font-size: 14px;
    top: 10px !important;
}

::v-deep(.q-field__control),
::v-deep(.q-field__marginal) {
    height: unset !important;
}
</style>