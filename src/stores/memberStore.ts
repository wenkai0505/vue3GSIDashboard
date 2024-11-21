import { defineStore } from "pinia"
import { reactive } from "vue"
import type * as Request from "src/api/request.type"

export const useMemberStore = defineStore("memberStore", () => {
  const memberForm = reactive<Request.AddMemberAccount>({
    account: "",
    password: "",
    ref_account: "",
    member_level: 0,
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
    gaming_site: ""
  })

  function setMemberInfo(data: Request.AddMemberAccount) {
    for (const key in data) {
      const userInfoKey = key as keyof Request.AddMemberAccount
      ;(memberForm[userInfoKey] as string | number) = data[userInfoKey]
    }
  }

  return {
    memberForm,
    setMemberInfo
  }
})
