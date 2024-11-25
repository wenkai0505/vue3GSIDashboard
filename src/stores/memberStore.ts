import { defineStore } from "pinia"
import { reactive } from "vue"
import type * as Request from "src/api/request.type"

export const useMemberStore = defineStore("memberStore", () => {
  const memberAddForm = reactive<Request.AddMemberAccount>({
    account: "",
    password: "",
    ref_account: "",
    fullname: "",
    nickname: "",
    dob: "",
    gender: 0,
    country: "",
    phone: "",
    email: "",
    sns_account_1: "",
    sns_account_2: "",
    nationality: "",
    place_of_birth: "",
    present_address: "",
    permanent_address: "",
    nature_of_work: "",
    source_of_income: "",
    gaming_site: 0,
    member_level: 0,
    enabled: true,
    block: false,
    label: []
  })

  function initMemberAddForm() {
    memberAddForm.account = ""
    memberAddForm.password = ""
    memberAddForm.ref_account = ""
    memberAddForm.fullname = ""
    memberAddForm.nickname = ""
    memberAddForm.dob = ""
    memberAddForm.gender = 0
    memberAddForm.country = ""
    memberAddForm.phone = ""
    memberAddForm.email = ""
    memberAddForm.sns_account_1 = ""
    memberAddForm.sns_account_2 = ""
    memberAddForm.nationality = ""
    memberAddForm.place_of_birth = ""
    memberAddForm.present_address = ""
    memberAddForm.permanent_address = ""
    memberAddForm.nature_of_work = ""
    memberAddForm.source_of_income = ""
    memberAddForm.gaming_site = 0
    memberAddForm.member_level = 0
    memberAddForm.enabled = true
    memberAddForm.block = false
    memberAddForm.label = []
  }

  // edit用
  function setMemberInfo(data: Request.AddMemberAccount) {
    for (const key in data) {
      const userInfoKey = key as keyof Request.AddMemberAccount
      ;(memberAddForm[userInfoKey] as string | number | boolean | number[]) = data[userInfoKey]
    }
  }

  return {
    memberAddForm,
    setMemberInfo,
    initMemberAddForm
  }
})
