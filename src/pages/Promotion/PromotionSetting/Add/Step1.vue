<template>
  <q-card class="no-shadow bg-transparent promotion-add">
    <EventInfo></EventInfo>
    <q-card-section align="center" class="q-mt-xl">
      <q-btn class="q-px-xl" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { storeToRefs } from "pinia"
  import { format } from "date-fns"
  import { usePromotionStore } from "@/stores"
  import { EVENT_TYPE, LANGUAGE_TYPE } from "@/utils/constants"
  import { useStepper } from "@/hook/useStepper"
  import type * as Request from "@/api/request.type"
  import { AddPromotionItem } from "@/api/promotion"
  import EventInfo from "@/pages/Promotion/PromotionSetting/component/EventInfo.vue"

  const $q = useQuasar()
  const { t } = useI18n()
  const promotionStore = usePromotionStore()
  const { promotionItem: form } = storeToRefs(promotionStore)
  const { nextPrevStep } = useStepper()

  function checkInfoValidity(info: Request.PromotionInfo[]): boolean {
    for (let obj of info) {
      if (obj.title === "" || obj.content === "" || obj.image === "") {
        $q.notify({
          type: "negative",
          message: `${t("error_msg.form_validate_error_tip")} (${t(LANGUAGE_TYPE.I18nKeys[obj.lang])})`,
          position: "top",
          timeout: 1000
        })
        return false
      }
    }
    return true
  }
  function canSendApi(): boolean {
    if (!form.value.start_date || !form.value.end_date) {
      $q.notify({
        type: "negative",
        message: `${t("table_header.please_select")}${t("edit_form.event_date")}`,
        position: "top",
        timeout: 1000
      })
      return false
    }
    if (!checkInfoValidity(form.value.info)) {
      return false
    }
    return true
  }
  async function onSubmit() {
    // 檢查欄位規則，不符合則return掉
    if (!canSendApi()) {
      return
    }
    if (form.value.type === EVENT_TYPE.Enums.RegisterBonus) {
      // call add api
      const startDate = format(new Date(form.value.start_date), "yyyy-MM-dd")
      const endDate = format(new Date(form.value.end_date), "yyyy-MM-dd")
      const payload: Request.AddPromotionItem = {
        type: form.value.type,
        category: form.value.category,
        offer_type: form.value.offer_type,
        show: form.value.show,
        start_date: startDate,
        end_date: endDate,
        allow_same_ip: form.value.allow_same_ip,
        auto_payout: form.value.auto_payout,
        audit_rate: parseFloat(form.value.audit_rate as any as string),
        info: form.value.info,
        block_label_ids: form.value.block_label_ids,
        member_levels: form.value.member_levels,
        reward: form.value.reward
      }
      const { code, msg } = await AddPromotionItem(payload)
      if (code !== 0) {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
        return
      } else {
        $q.notify({
          color: "green",
          message: t("message.add_success"),
          position: "top",
          timeout: 1000
        })
      }
    }
    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
  .promotion-add {
  }
</style>
