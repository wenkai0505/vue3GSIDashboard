export type BaseResponse<T> = {
  code: number
  message: string
  data: T
  pagination?: {
    size: number
    offset: number
    total: number
  }
}

export type MemberItem = {
  id: number
  account: string
  recommender: string
  last_login_time: number
  registration_time: number
  member_level: number
  member_tag: number
  enable_or_disable: number
  account_frozen: boolean
}

export type GetMemberList = MemberItem[]

export type DepositAndWithdrawalItem = {
  id: number
  account: string
  number: number
  name: string
  tier_when_depositing: string
  fund_method: number
  payment_provider: string
  currency: string
  deposit_currency: string
  expense_deductions: string
  discount: string
  audit: string
  actual_deposit: string
  first_deposit: boolean
  save_status: number
  member_tag: number
  actions: number
  review_date: string
  date_of_application: string
  operator: string
}

export type GetDepositAndWithdrawalList = DepositAndWithdrawalItem[]

export type MemberLevelSettings = {
  type: number
  level_name: string
  validate_bet: number
  deposit_amount: number
  level_up_reward: number
  birthday_reward: number
  withdraw_limit_min: number
  withdraw_limit_max: number
  withdraw_count: number
  remark: string
}
export type GetMemberLevelSetings = MemberLevelSettings[]

export type MemberLevelModifyItem = {
  id: number
  member_account: string
  recommender: string
  member_level: number
  birthday: string
  member_tag: number
  member_status: number
}

export type GetMemberLevelModify = MemberLevelModifyItem[]

export type MemberLevelHistoryItem = {
  id: number
  modify_date: number
  operator: string
  member_level: number
  modify_type: number
  modify_reason: string
}

export type GetMemberLevelHistory = MemberLevelHistoryItem[]

export type MemberLevelRewardDetailItem = {
  id: number
  settle_cycle_start: number
  settle_cycle_end: number
  level_name: string
  level_up_count: number
  birthday_count: number
  block_count: number
  distribute_type: number
}

export type GetMemberLevelRewardDetail = MemberLevelRewardDetailItem[]

export type MemberQuotaItem = {
  id: number
  order_number: string
  update_time: number
  member_account: string
  modify_type: number
  currency: string
  modify_reason: number
  modify_amount: number
  check_amount: number
  operator: string
  remark: string
}

export type GetMemberQuota = MemberQuotaItem[]

export type MemberTagItem = {
  id: number
  member_tag_type: number
  name: string
  status: number
  remark: string
}

export type GetMemberTagList = MemberTagItem[]

export type documentDownloadItem = {
  id: number
  type: number
  display_target: string
  title: string
  announcement_time: number
  enable_or_disable: number
  actions: number
}

export type GetdocumentDownloadList = documentDownloadItem[]
