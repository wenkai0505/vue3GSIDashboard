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

export type GetMemberList = MemberItem[]
export type GetDepositAndWithdrawalList = DepositAndWithdrawalItem[]
