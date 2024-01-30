<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-6">
          <q-input v-model="form.commission_name" outlined stack-label :label="$t('table_header.commission_name')" />
        </div>
        <div class="col-6">
          <q-input v-model="form.effect_time" outlined stack-label :label="$t('table_header.valid_time')">
            <template #prepend>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="form.effect_time" mask="YYYY-MM-DD">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>
        <div class="col-6">
          <div class="q-pt-sm">
            {{ $t("table_header.settle_cycle") }}
          </div>
          <div class="radio-group">
            <div>
              <q-radio
                v-model="form.settlement_cycle"
                val="allday"
                :label="$t('settlement_cycle.daily')"
                class="q-radio-w q-mr-md"
              />
              <div class="d-flex">
                <label>00:00 - 23:59</label>
              </div>
            </div>
            <div>
              <q-radio
                v-model="form.settlement_cycle"
                val="everyWeek"
                :label="$t('settlement_cycle.weekly')"
                class="q-radio-w q-mr-md"
              />
              <div class="d-flex">
                <label>{{ $t("edit_form.weekly") }}</label>
                <q-select v-model="form.every_week" :options="weekList" map-options dense outlined />
              </div>
            </div>

            <div>
              <q-radio
                v-model="form.settlement_cycle"
                val="everyMounth"
                :label="$t('settlement_cycle.monthly')"
                class="q-radio-w q-mr-md"
              />
              <div class="d-flex">
                <label>{{ $t("edit_form.per_month") }}</label>
                <q-select v-model="form.every_mounth" :options="dayList" map-options dense outlined />
                <label>{{ $t("edit_form.day") }}</label>
              </div>
            </div>

            <div>
              <q-radio
                v-model="form.settlement_cycle"
                val="season"
                :label="$t('settlement_cycle.sessionly')"
                class="q-radio-w q-mr-md"
              />
              <div class="d-flex">
                <label>{{ $t("edit_form.every") }}01，04，07，10{{ $t("edit_form.month") }}</label>
                <q-select v-model="form.season" :options="dayList" map-options dense outlined />
                <label>{{ $t("edit_form.day") }}</label>
              </div>
            </div>
            <div>
              <q-radio
                v-model="form.settlement_cycle"
                val="halfYear"
                :label="$t('settlement_cycle.half_year')"
                class="q-radio-w q-mr-md"
              />
              <div class="d-flex">
                <label>{{ $t("edit_form.every") }}01，07{{ $t("edit_form.month") }}</label>
                <q-select v-model="form.half_year" :options="dayList" map-options dense outlined />
                <label>{{ $t("edit_form.day") }}</label>
              </div>
            </div>
          </div>
        </div>
        <div class="col-4">
          <div class="q-pt-sm">
            <!--
              <div>
                <label>{{ $t("common.effective_time") }}</label>
                <div class="d-flex">
                  <q-input v-model="form.effect_time" outlined stack-label :label="$t('common.select_date')">
                    <template #prepend>
                      <q-icon name="event" color="main-color" />
                    </template>
                  </q-input>
                </div>
              </div>-->
            <div class="q-pt-md">
              <label>{{ $t("query_params.distribution_type") }}</label>
              <div class="d-flex">
                <q-radio v-model="form.reward_type" val="1" :label="$t('reward_type.auto')" />
                <q-radio v-model="form.reward_type" val="2" :label="$t('reward_type.manual')" style="width: 50%" />
              </div>
            </div>
            <div class="q-pt-md">
              <label>{{ $t("edit_form.audit_multiple") }}</label>

              <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
                <q-btn size="md" square flat @click="form.audit_multiple -= auditMultipleStep">-</q-btn>
                <q-number
                  v-model="form.audit_multiple"
                  :options="generalOptions"
                  dense
                  borderless
                  square
                  class="audit-multiple"
                />
                <q-btn size="md" square flat @click="form.audit_multiple += auditMultipleStep">+</q-btn>
              </div>
            </div>
          </div>
        </div>
        <!--end-->
      </div>
    </q-card-section>

    <q-card-section align="center">
      <q-btn color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, ref } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useI18n } from "vue-i18n"

  const { nextPrevStep } = useStepper()
  const { t } = useI18n()

  const form = reactive({
    id: 0,
    commission_name: "",
    settlement_cycle: "allday",
    every_week: 1,
    every_mounth: 1,
    season: 1,
    half_year: 1,
    effect_time: "",
    reward_type: 1,
    audit_multiple: 1
  })
  // 稽核倍數
  const auditMultipleStep = 0.01
  const dayList = ref<number[]>([])
  const generalOptions = {
    min: 0,
    minimumFractionDigits: "2"
  }
  const weekList = ref([
    {
      label: "一",
      value: 1
    },
    {
      label: "二",
      value: 2
    },
    {
      label: "三",
      value: 3
    },
    {
      label: "四",
      value: 4
    },
    {
      label: "五",
      value: 5
    },
    {
      label: "六",
      value: 6
    },
    {
      label: "日",
      value: 7
    }
  ])
  onMounted(() => {
    for (let i: number = 1; i <= 31; i++) {
      dayList.value.push(i)
    }
  })

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>

<style scoped>
  .q-align-center {
    align-items: center;
  }

  .q-radio-w {
    /*width: 45%;*/
  }
  .radio-group {
    display: flex;
    flex-direction: column;
  }

  .radio-group > div {
    display: flex;
    margin-bottom: 0.8em;
  }

  .d-flex {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  }

  .direction {
    flex-direction: row !important;
    align-items: center !important;
  }

  .d-center {
    display: flex;
    justify-content: flex-start;
  }
  .audit-multiple-container {
    width: 60%;
    border: 1px solid #999;

    .q-btn {
      height: 40px;
      background-color: #f3f4ff;
    }
    .audit-multiple {
      border-left: 1px solid #999;
      border-right: 1px solid #999;
    }
    ::v-deep(input.q-field__input) {
      text-align: center !important;
    }
  }
</style>
