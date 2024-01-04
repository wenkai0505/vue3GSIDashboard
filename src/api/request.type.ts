import { SORT_BY } from "@/utils/constants"

export type BaseRequest = {
  sort: string
  sort_by: SORT_BY.Enums
}

export type GetMemberList = BaseRequest & {
  member_account?: string
  page: number
  perPage: number
}

export type GetDepositAndWithdrawalList = BaseRequest & {
  member_account?: string
  page: number
  perPage: number
}