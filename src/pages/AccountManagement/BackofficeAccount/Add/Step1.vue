<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section align="center" class="add-account">
      <div class="row q-col-gutter-md">
        <div class="col-6">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.account") }}</div>
          <q-input v-model="form.account" outlined square :placeholder="$t('common.please_enter_account')" />
        </div>
        <div class="col-6">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.password") }}</div>
          <q-input
            v-model="form.password"
            outlined
            square
            type="password"
            :placeholder="$t('common.please_enter_password')"
          />
        </div>
        <div class="col-6">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.name") }}</div>
          <q-input v-model="form.name" outlined square :placeholder="$t('common.please_enter_name')" />
        </div>
        <div class="col-6">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.phone_number") }}</div>
          <q-input v-model="form.phone" outlined square :placeholder="$t('common.please_enter_phone')" />
        </div>
        <div class="col-6">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.email") }}</div>
          <q-input v-model="form.email" outlined square :placeholder="$t('common.please_enter_email')" />
        </div>
        <div class="col-12">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.remark") }}</div>
          <q-input
            v-model="form.remark"
            outlined
            square
            type="textarea"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
        <div class="col-4 column items-start">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.enable_or_disable") }}</div>
          <q-btn-toggle
            v-model="form.enabled"
            toggle-color="main-color"
            :options="[
              { label: $t('common.enable'), value: true },
              { label: $t('common.disable'), value: false }
            ]"
          />
        </div>
        <div class="col-4 column items-start">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("query_params.account_status") }}</div>
          <q-btn-toggle
            v-model="form.status"
            toggle-color="main-color"
            :options="[
              { label: $t('common.un_frozen'), value: 0 },
              { label: $t('common.frozen'), value: 1 }
            ]"
          />
        </div>
        <div class="col-4 column items-start">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.second_verification") }}</div>
          <q-btn-toggle
            v-model="form.verify_binding"
            toggle-color="main-color"
            :options="[
              { label: $t('common.binding'), value: 1 },
              { label: $t('common.unbind'), value: 0 }
            ]"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section align="center" class="q-mt-xl">
      <q-btn color="main-color q-px-xl" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, defineEmits } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import type { AddAdminAccount } from "@/api/request.type"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"

  const { nextPrevStep } = useStepper()
  const emits = defineEmits(["step1Submit"])
  const $q = useQuasar()
  const { t } = useI18n()

  const form = reactive<AddAdminAccount>({
    account: "xx",
    password: "xx",
    enabled: true,
    status: 0,
    name: "",
    phone: "",
    email: "",
    remark: "",
    verify_binding: 0,
    role_id: 0
  })
  function errorMsg(msg: string) {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 1000
    })
  }
  onMounted(() => {
    console.log("step1")
  })

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉
    if (form.account === "") {
      errorMsg("common.please_enter_account")
      return
    } else if (form.password === "") {
      errorMsg("common.please_enter_password")
      return
    }

    emits("step1Submit", form)

    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
  .add-account {
    width: 600px;
    margin: 0 auto;
  }
</style>
