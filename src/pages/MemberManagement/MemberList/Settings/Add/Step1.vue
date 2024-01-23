<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-6">
          <span class="label">{{ $t("table_header.account") }}</span>
          <q-input v-model="form.account" outlined :placeholder="$t('step_input_tip.account')" />
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.password") }}</span>
          <q-input v-model="form.password" outlined :placeholder="$t('step_input_tip.password')" />
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.member_level") }}</span>
          <q-input v-model="form.member_level" outlined :placeholder="$t('common.please_enter_content')" />
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.recommender") }}</span>
          <q-select
            v-model="form.recommender"
            outlined
            :options="[
              { label: 'Eric', value: '0' },
              { label: 'Tom', value: '1' }
            ]"
            map-options
          />
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.real_name") }}</span>
          <q-input v-model="form.realName" outlined :placeholder="$t('common.please_enter_content')" />
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.nick_name") }}</span>
          <q-input v-model="form.nickName" outlined :placeholder="$t('common.please_enter_content')" />
        </div>

        <div class="col-6">
          <span class="label">{{ $t("table_header.birthday") }}</span>
          <q-input v-model="form.birthDay" outlined>
            <template #prepend>
              <q-icon name="event" class="cursor-pointer" color="main-color">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="form.birthDay" mask="YYYY-MM-DD">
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
          <span class="label">{{ $t("table_header.gender") }}</span>
          <q-select v-model="form.gender" outlined :options="genderList" map-options />
        </div>

        <div class="col-6">
          <span class="label">{{ $t("table_header.phone_number") }}</span>
          <div class="q-flex">
            <q-select v-model="form.countryCode" outlined :options="countryCode" style="width: 30%" class="q-mr-xs" />
            <q-input
              v-model="form.phone"
              outlined
              style="width: 70%"
              :placeholder="$t('common.please_enter_content')"
              class="q-mr-xs"
            >
            </q-input>
          </div>
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.email") }}</span>
          <q-input v-model="form.email" outlined :placeholder="$t('common.please_enter_content')" />
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.communication_software") }}1</span>
          <q-input v-model="form.communicationSoftware1" outlined :placeholder="$t('common.please_enter_content')" />
        </div>
        <div class="col-6">
          <span class="label">{{ $t("table_header.communication_software") }}2</span>
          <q-input v-model="form.communicationSoftware2" outlined :placeholder="$t('common.please_enter_content')" />
        </div>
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
    account: "",
    password: "",
    recommender: "0",
    last_login_time: 0,
    registration_time: 0,
    member_level: "",
    member_tag: 0,
    enable_or_disable: 0,
    account_frozen: false,
    countryCode: "+86",
    realName: "",
    nickName: "",
    birthDay: undefined,
    gender: 1,
    phone: "",
    email: "",
    communicationSoftware1: "",
    communicationSoftware2: ""
  })
  onMounted(() => {})
  const genderList = ref([
    {
      label: t("common.man"),
      value: 1
    },
    {
      label: t("common.woman"),
      value: 2
    }
  ])
  const countryCode = ref(["+886", "+86"])

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>
