<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-6">
          <q-input
            v-model="form.account"
            outlined
            stack-label
            :label="$t('table_header.account')"
            :placeholder="$t('step_input_tip.account')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.password"
            outlined
            stack-label
            :label="$t('table_header.password')"
            :placeholder="$t('step_input_tip.password')"
          />
        </div>
        <div class="col-6">
          <q-select
            v-model="form.member_level"
            outlined
            :options="dropdownData.memberLevelList"
            map-options
            :label="$t('table_header.member_level')"
          />
        </div>

        <div class="col-6">
          <q-select
            v-model="form.recommender"
            outlined
            :options="[
              { label: 'Eric', value: '0' },
              { label: 'Tom', value: '1' }
            ]"
            map-options
            :label="$t('table_header.recommender')"
          />
        </div>
        <div class="col-6">
          <span>{{ $t("table_header.enable_or_disable") }}</span>
          <div class="enable">
            <q-toggle
              v-model="form.enable_or_disable"
              :color="form.enable_or_disable ? 'positive' : 'negative'"
              :false-value="0"
              :true-value="1"
              stack-label
              map-options
              :loading="spinShow"
              :label="form.enable_or_disable ? $t('common.enable') : $t('common.disable')"
            />
          </div>
        </div>
        <div class="col-6">
          <span style="display: block">{{ $t("table_header.status") }}</span>
          <q-btn-toggle
            v-model="form.account_frozen"
            toggle-color="main-color"
            map-options
            :options="[
              { label: t('common.un_frozen'), value: false },
              { label: t('common.frozen'), value: true }
            ]"
          />
        </div>

        <div class="col-6">
          <q-input
            v-model="form.real_name"
            outlined
            stack-label
            :label="$t('table_header.real_name')"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.nick_name"
            outlined
            stack-label
            :label="$t('table_header.nick_name')"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>

        <div class="col-6">
          <q-input
            v-model="form.birthDay"
            outlined
            stack-label
            :label="$t('table_header.birthday')"
            :placeholder="$t('common.please_enter_content')"
          >
            <template #prepend>
              <q-icon name="event" class="cursor-pointer">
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
          <q-select
            v-model="form.gender"
            outlined
            :options="genderList"
            map-options
            :label="$t('table_header.gender')"
          />
        </div>

        <div class="col-6">
          <div class="q-flex">
            <q-select
              v-model="form.countryCode"
              :label="$t('common.country_code')"
              outlined
              stack-label
              :options="countryCode"
              class="q-mr-xs"
            />

            <q-input
              v-model="form.phone"
              outlined
              stack-label
              :label="$t('table_header.phone_number')"
              class="q-mr-xs"
              :placeholder="$t('common.please_enter_content')"
            >
            </q-input>
          </div>
        </div>

        <div class="col-6">
          <q-input
            v-model="form.email"
            outlined
            stack-label
            :label="$t('table_header.email')"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.communication_software1"
            outlined
            stack-label
            :label="$t('table_header.communication_software') + 1"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.communication_software2"
            outlined
            stack-label
            :label="$t('table_header.communication_software') + 2"
            :placeholder="$t('common.please_enter_content')"
          />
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
  import { useQueryStore } from "@/stores"

  const { nextPrevStep } = useStepper()
  const { t } = useI18n()
  const store = useQueryStore()

  let dropdownData = reactive({
    memberLevelList: [] as IDropdownItem<number>[]
  })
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
  onMounted(() => {
    store.getMemberLevel()
    store.memberLevel.forEach((level) => {
      dropdownData.memberLevelList.push({
        label: level,
        value: level
      })
    })
  })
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

<style scoped>
  .enable {
    width: 47%;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
  .q-btn-group {
    box-shadow: none;
    border: 1px solid #6e39cb;
  }
</style>
