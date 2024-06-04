<template>
  <q-card class="no-shadow bg-transparent add_card">
    <EventInfo></EventInfo>
    <q-card-section align="center">
      <q-btn color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, ref } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useI18n } from "vue-i18n"
  import { useAgentCommissionStore } from "@/stores/agentCommissionStore"
  import { storeToRefs } from "pinia"
  import { useQuasar } from "quasar"
  import { LANGUAGE_TYPE } from "@/utils/constants"
  import EventInfo from "@/pages/AgentMemberManagement/AgentMemberCommissionSetting/component/EventInfo.vue"
  import type * as Request from "@/api/request.type"

  const store = useAgentCommissionStore()
  const { commissionItem: form } = storeToRefs(store)

  const { nextPrevStep } = useStepper()
  const { t } = useI18n()
  const $q = useQuasar()
  function checkInfoValidity(info: any): boolean {
    if (info.name === "" || (info.member_ids && !info.member_ids.length)) {
      $q.notify({
        type: "negative",
        message: `${t("error_msg.form_validate_error_tip")} (${t(LANGUAGE_TYPE.I18nKeys[obj.name])})`,
        position: "top",
        timeout: 1000
      })
      return false
    }
    return true
  }

  function canSendApi(): boolean {
    /*if (!form.value.start_date || !form.value.end_date) {
      $q.notify({
        type: "negative",
        message: `${t("table_header.please_select")}${t("edit_form.event_date")}`,
        position: "top",
        timeout: 1000
      })
      return false
    }*/
    console.log(form.value)
    if (!checkInfoValidity(form.value as any)) {
      return false
    }
    return true
  }

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉
    if (!canSendApi()) {
      return
    }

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
