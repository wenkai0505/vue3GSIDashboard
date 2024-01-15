<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.edit_member_account") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.member_info") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input
                v-model="form.account"
                outlined
                readonly
                stack-label
                :label="$t('table_header.member_account')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.password"
                outlined
                type="password"
                stack-label
                :loading="spinShow"
                :label="$t('table_header.password')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.member_level"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.member_level')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.recommender"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.recommender')"
              />
            </div>
            <div class="col-6 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.enable_or_disable"
                :color="form.enable_or_disable ? 'positive' : 'negative'"
                :false-value="0"
                :true-value="1"
                keep-color
                stack-label
                :loading="spinShow"
                :label="form.enable_or_disable ? $t('common.enable') : $t('common.disable')"
              />
            </div>
            <div class="col-6 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.account_frozen"
                :color="form.account_frozen ? 'negative' : 'positive'"
                :false-value="0"
                :true-value="1"
                keep-color
                stack-label
                :loading="spinShow"
                :label="form.account_frozen ? $t('common.frozen') : $t('common.un_frozen')"
              />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.account_info") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-3">
              <q-input v-model="form.realName" outlined stack-label :label="$t('table_header.real_name')" />
            </div>
            <div class="col-3">
              <q-input
                v-model="form.nickName"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.nick_name')"
              />
            </div>
            <div class="col-3">
              <q-input
                v-model="form.birthDay"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.birthday')"
              />
            </div>
            <div class="col-3">
              <q-input
                v-model="form.gender"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.gender')"
              />
            </div>
            <div class="col-3">
              <q-input v-model="form.phone" outlined stack-label :label="$t('table_header.phone_number')" />
            </div>
            <div class="col-3">
              <q-input
                v-model="form.email"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.email')"
              />
            </div>
            <div class="col-3">
              <q-input
                v-model="form.communicationSoftware1"
                outlined
                stack-label
                :loading="spinShow"
                :label="`${$t('table_header.communication_software')}1`"
              />
            </div>
            <div class="col-3">
              <q-input
                v-model="form.communicationSoftware2"
                outlined
                stack-label
                :loading="spinShow"
                :label="`${$t('table_header.communication_software')}2`"
              />
            </div>
          </div>
        </q-card-section>
        <q-card-actions class="q-py-md" align="center">
          <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"

  import { useSearch } from "@/hook/useSearch"
  import { getMemberDetail } from "@/api/member"
  import { GENDER } from "@/utils/constants"

  import type { MemberItem } from "@/api/response.type"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  const form = reactive<
    MemberItem & {
      password?: string
      realName?: string
      nickName?: string
      birthDay?: number
      gender?: GENDER.Enums
      phone?: string
      email?: string
      communicationSoftware1?: string
      communicationSoftware2?: string
    }
  >({
    id: 0,
    account: "",
    recommender: "",
    last_login_time: 0,
    registration_time: 0,
    member_level: 0,
    member_tag: 0,
    enable_or_disable: 0,
    account_frozen: false,
    password: "",
    realName: "",
    nickName: "",
    birthDay: undefined,
    gender: GENDER.Enums.Unknow,
    phone: "",
    email: "",
    communicationSoftware1: "",
    communicationSoftware2: ""
  })

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberDetail)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }

        form.account = tableData.value.account
        form.recommender = tableData.value.recommender
        form.last_login_time = tableData.value.last_login_time
        form.registration_time = tableData.value.registration_time
        form.member_level = tableData.value.member_level
        form.member_tag = tableData.value.member_tag
        form.enable_or_disable = tableData.value.enable_or_disable
        form.account_frozen = tableData.value.account_frozen
        form.realName = tableData.value.realName
        form.nickName = tableData.value.nickName
        form.birthDay = tableData.value.birthDay
        form.gender = tableData.value.gender
        form.phone = tableData.value.phone
        form.email = tableData.value.email
        form.communicationSoftware1 = tableData.value.communicationSoftware1
        form.communicationSoftware2 = tableData.value.communicationSoftware2
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  function onCancel() {
    router.push({ name: "MemberList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  function onSubmit() {
    isLoading.value = true
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    setTimeout(() => {
      router.push({ name: "MemberList" })
      isLoading.value = false
    }, 500)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/edit.scss";
</style>
