<template>
  <div class="q-pa-md">
    <q-card class="q-pa-md editLevelWrapper">
      <q-card-section>
        <div class="text-h6 text-bold">{{ $t("common.edit_commission_group") }}</div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-6">
            <q-input v-model="formData.account" outlined stack-label :label="$t('table_header.commission_name')" />
          </div>
          <div class="col-6">
            <q-input v-model="formData.effect_time" outlined stack-label :label="$t('table_header.valid_time')">
              <template #prepend>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="formData.effect_time" mask="YYYY-MM-DD">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-px-xl relative">
        <!-- 結算週期 -->
        <div class="text-bold row items-baseline q-mb-md">
          <div class="col-8">
            <div class="q-pt-sm">
              {{ $t("table_header.settle_cycle") }}
            </div>
            <div class="radio-group">
              <div>
                <q-radio
                  v-model="formData.settlementCycle"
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
                  v-model="formData.settlementCycle"
                  val="timeslot"
                  :label="$t('settlement_cycle.weekly')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>每周</label>
                  <q-select v-model="formData.everyweek" :options="weekList" dense outlined />
                </div>
              </div>

              <div>
                <q-radio
                  v-model="formData.settlementCycle"
                  val="specificdate"
                  :label="$t('settlement_cycle.monthly')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>每月</label>
                  <q-select v-model="formData.everyweek" :options="weekList" dense outlined />
                  <label>日</label>
                </div>
              </div>

              <div>
                <q-radio
                  v-model="formData.settlementCycle"
                  val="datedtime"
                  :label="$t('settlement_cycle.sessionly')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>每01，04，07，10月</label>
                  <q-select v-model="formData.everyweek" :options="weekList" dense outlined />
                  <label>日</label>
                </div>
              </div>
              <div>
                <q-radio
                  v-model="formData.settlementCycle"
                  val="irregular"
                  :label="$t('settlement_cycle.half_year')"
                  class="q-radio-w q-mr-md"
                />
                <div class="d-flex">
                  <label>每01，07月</label>
                  <q-select v-model="formData.everyweek" :options="weekList" dense outlined />
                  <label>日</label>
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
                  <q-input v-model="formData.effect_time" outlined stack-label :label="$t('common.select_date')">
                    <template #prepend>
                      <q-icon name="event" color="main-color" />
                    </template>
                  </q-input>
                </div>
              </div>-->
              <div class="q-pt-md">
                <label>{{ $t("query_params.distribution_type") }}</label>
                <div class="d-flex">
                  <q-radio v-model="formData.reward_type" val="1" :label="$t('reward_type.auto')" />
                  <q-radio
                    v-model="formData.reward_type"
                    val="2"
                    :label="$t('reward_type.manual')"
                    style="width: 50%"
                  />
                </div>
              </div>
              <div class="q-pt-md">
                <label>{{ $t("edit_form.audit_multiple") }}</label>

                <div class="q-mt-xs row items-center no-wrap audit-multiple-container">
                  <q-btn size="md" square flat @click="formData.audit_multiple -= auditMultipleStep">-</q-btn>
                  <q-number
                    v-model="formData.audit_multiple"
                    :options="generalOptions"
                    dense
                    borderless
                    square
                    class="audit-multiple"
                  />
                  <q-btn size="md" square flat @click="formData.audit_multiple += auditMultipleStep">+</q-btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-card-actions class="row q-gutter-md item-center justify-center">
        <q-btn style="min-width: 12rem" outline :label="$t('btn.cancel')" color="primary" @click="onCancel" />
        <q-btn
          style="min-width: 12rem"
          :label="$t('btn.check')"
          color="primary"
          :loading="loading"
          class="q-ml-md"
          @click="onSubmit"
        />
      </q-card-actions>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import { getMemberLevelDetail } from "@/api/member"
  import type { GetAgentMemberCommissionSettingDetail } from "@/api/response.type"

  import {
    CURRENCY_TYPE,
    MEMBER_LEVEL,
    SETTLEMENT_CYCLE,
    SEND_TYPE,
    LEVEL_UP_CONDITION_SINCE,
    PROTECT_LEVEL,
    BLOCK_TAG
  } from "@/utils/constants"

  const { t } = useI18n()
  const { moneyFormat, genTimeFormat, roundTo } = useCommon()
  //const { search, tableData } = useSearch(getMemberLevelDetail)
  const $q = useQuasar()
  const router = useRouter()
  // 稽核倍數
  const auditMultipleStep = 0.01
  const form = reactive<GetAgentMemberCommissionSettingDetail>([
    {
      id: 1,
      type: "english",
      title: "",
      remark: "",
      settlementCycle: 1,
      everyweek: 1,
      everyMounth: 1,
      season: 1,
      halfyear: 1,
      effect_time: "",
      reward_type: 1,
      audit_multiple: 1
    }
  ])
  const [formData] = form
  onMounted(() => {})
  const settlementCycleList = computed(() =>
    Object.values(SETTLEMENT_CYCLE.Enums)
      .filter((v) => !isNaN(Number(v)))
      .map((item) => ({
        label: t(SETTLEMENT_CYCLE.I18nKeys[item as keyof typeof SETTLEMENT_CYCLE.I18nKeys]),
        value: item
      }))
  )
  const weekList = computed(() => [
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
</script>

<style lang="scss" scoped>
  ::v-deep(.q-tab) {
    width: 8%;
    flex: 0 0 auto;
  }

  .q-tab-panel {
    padding: 0 0 0 0;
  }

  :deep(.editLevelWrapper) {
    .label {
      line-height: 2.25rem;
    }

    .languageTabsWrapper {
      max-width: 30rem;

      .languageTab {
        flex: 0.5 1 auto;

        .languageTabItem {
          min-width: 1rem;
        }
      }
    }

    .avatarWrapper {
      flex: auto;

      .avatarImg {
        border-radius: 0.3125rem;
        font-size: 1.6875rem;
        width: 3.25rem;
        background: #eee;
        display: flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 1/1;
      }

      .avatarTips {
        font-size: 0.75rem;
      }
    }
  }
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
    width: 50%;
    border: 1px solid #999;
    .q-btn {
      height: 40px;
      background-color: #f3f4ff;
    }
    .audit-multiple {
      border-left: 1px solid #999;
      border-right: 1px solid #999;
      ::v-deep(input.q-field__input) {
        text-align: center;
      }
    }
  }
</style>
