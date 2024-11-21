import { ref, computed } from "vue"
import { useI18n } from "vue-i18n"
import cloneDeep from "clone-deep"
import { storeToRefs } from "pinia"
import { useMemberStore } from "src/stores/memberStore"
import { useSearch } from "src/hook/useSearch"
import { getMemberColumn } from "src/api/member"
import type * as Request from "src/api/request.type"
import type * as Response from "src/api/response.type"
import { MEMBER_COLUMN_NAME, MEMBER_COLUMN_TYPE, INPUT_TYPE } from "src/utils/constants"

export function useMember() {
  const { t } = useI18n()
  const memberStore = useMemberStore()
  const { memberForm } = storeToRefs(memberStore)
  const { setMemberInfo } = memberStore

  const isLoading = ref(false)
  const memberColumn = ref<Response.MemberColumnList>([])
  const memberColumnList = computed(() => {
    const cloneMemberColumn = cloneDeep(memberColumn.value)
    return cloneMemberColumn.map((column) => {
      if (column.type === INPUT_TYPE.Enums.SELECT) {
        column.values = column.values.map((val) => {
          val.label = t(`member_customize_column.${val.label}`)
          return val
        })
      }
      return column
    })
  })
  const needCountryCodePhone = computed(
    () =>
      memberColumn.value.filter(
        (e) => e.column_name === MEMBER_COLUMN_NAME.Enums.COUNTRY || e.column_name === MEMBER_COLUMN_NAME.Enums.PHONE
      ).length === 2
  )
  const columnCountryCode = computed(() =>
    memberColumnList.value.find((e) => e.column_name === MEMBER_COLUMN_NAME.Enums.COUNTRY)
  )
  const memberColumnPlaceholderI18n: Response.BaseMemberColumn = {
    account: "member.register.username",
    ref_account: "member.profile.affiliate",
    fullname: "member.register.fullName",
    nickname: "member.profile.nickname",
    dob: "member.register.birthdate",
    gender: "member.register.gender",
    country: "member.profile.countryCode",
    phone: "member.register.phone",
    email: "member.register.email",
    sns_account_1: "member.register.contact1",
    sns_account_2: "member.register.contact2",
    nationality: "member.profile.nationality",
    place_of_birth: "member.profile.placeOfBirth",
    present_address: "member.profile.presentAddress",
    permanent_address: "member.profile.permanentAddress",
    nature_of_work: "member.profile.natureOfWork",
    source_of_income: "member.profile.sourceOfIncome",
    gaming_site: "member.profile.gamingSite",
    self_exclusion_at: "member.profile.disableAccountDate"
  }

  async function handleGetMemberColumn(type: MEMBER_COLUMN_TYPE.Enums) {
    const { search, status, tableData } = useSearch(getMemberColumn)
    isLoading.value = true
    await search(type)
    isLoading.value = false
    if (status.value) {
      memberColumn.value = tableData.value
    }
  }

  return {
    /** 會員資訊 */
    memberForm,

    /** 會員欄位 */
    memberColumnList,

    /** 同時開啟國碼、號碼 */
    needCountryCodePhone,

    /** 國碼欄位資料 */
    columnCountryCode,

    /** 會員欄位提示i18n */
    memberColumnPlaceholderI18n,

    /** 取得會員動態欄位 */
    handleGetMemberColumn
  }
}
