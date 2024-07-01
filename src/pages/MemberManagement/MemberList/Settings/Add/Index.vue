<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPage action-label-i18n-key="btn.add" />
  </div>

  <q-card class="q-pa-md no-shadow bg-transparent addWrapper">
    <q-card-section>
      <StepperComp :step-labels-i18n-key="stepLabelsI18nKey" :step-tips-i18n-key="stepTipsI18nKey">
        <template #step1>
          <Step1Comp @step1-submit="step1Submit" :formData="formData" />
        </template>

        <template #step2>
          <Step2Comp @step2-submit="step2Submit" :formData="formData" />
        </template>

        <template #step3>
          <DoneComp :success-func="SuccessFunc" :showPrev="false" />
        </template>
      </StepperComp>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useRouter } from "vue-router"
  import SubPage from "layouts/SubPage/Index.vue"
  import StepperComp from "@/components/stepper/Index.vue"
  import Step1Comp from "@/pages/MemberManagement/MemberList/Settings/Add/Step1.vue"
  import Step2Comp from "@/pages/MemberManagement/MemberList/Settings/Add/Step2.vue"
  import DoneComp from "@/components/stepper/Done.vue"
  import { addMemberAccount } from "@/api/member"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useStepper } from "@/hook/useStepper"
  import type { GetMemberDetail } from "@/api/request.type"
  import { reactive } from "vue"

  const router = useRouter()

  // 步驟標頭
  const stepLabelsI18nKey = ["step_label.add_new_member", "step_label.member_tag", "step_label.finish"]

  // 步驟概述
  const stepTipsI18nKey = [
    "step_tip.member_information_settings",
    "step_tip.check_the_membership_tab",
    "step_tip.added_successfully"
  ]
  const $q = useQuasar()
  const { t } = useI18n()
  const { nextPrevStep } = useStepper()

  let formData = reactive<GetMemberDetail>({
    account: "",
    password: "",
    ref_id: 0,
    member_level: 0,
    enabled: true,
    block: false,
    fullname: "",
    nickname: "",
    dob: "",
    gender: 0,
    phone: "",
    email: "",
    contacts: { contact1: "", contact2: "" },
    label: [],
    country: "",
    imgs: []
  })

  // 接收從 Step1Comp 提交的表單數據，並將其存儲到父組件的 formData 中
  const step1Submit = (data: GetMemberDetail) => {
    formData = data
  }
  const step2Submit = async (data: number[]) => {
    formData.label = data
    if (formData.dob === "") {
      delete formData.dob
    }

    //只傳base64給後端
    formData.imgs = formData.imgs.filter((entry) => entry.img.startsWith("data:image")).map((entry) => entry.img)

    const res = await addMemberAccount(formData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 300
      })
      nextPrevStep(true)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
  }
  function SuccessFunc() {
    router.push({
      name: "MemberList"
    })
  }
</script>

<style lang="scss" scoped>
  .add_card {
    width: 570px;
    margin: 0 auto;
  }
</style>
