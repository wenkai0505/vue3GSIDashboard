<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section align="center" class="add-account">
      <div class="row q-col-gutter-md">
        <div class="col-6">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.account") }}</div>
          <q-input v-model="form.member_account" outlined square :placeholder="$t('common.please_enter_account')" />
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
        <div class="col-6 column items-start">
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
        <div class="col-6 column items-start">
          <div class="text-left q-pl-sm q-pb-sm">{{ $t("table_header.second_verification") }}</div>
          <q-btn-toggle
            v-model="form.verify_binding"
            toggle-color="main-color"
            :options="[
              { label: $t('common.binding'), value: 0 },
              { label: $t('common.unbind'), value: 1 }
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
  import { onMounted, reactive } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import type { adminAccountItem } from "@/api/response.type"

  const { nextPrevStep } = useStepper()

  const form = reactive<adminAccountItem>({
    id: 0,
    member_account: "",
    name: "",
    update_time: 0,
    permission_level: "",
    permission_content: 0,
    enable_or_disable: 0,
    status: 0,
    actions: 0,
    phone: "",
    email: "",
    password: "",
    remark: "",
    verify_binding: 0
  })

  onMounted(() => {
    console.log("step1")
  })

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
  .add-account {
    width: 600px;
    margin: 0 auto;
  }
</style>
