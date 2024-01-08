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

export type GetMemberLevelSettings = BaseRequest & {}

export type GetDepositAndWithdrawalList = BaseRequest & {
  member_account?: string
  page: number
  perPage: number
}

export type GetMemberLevelModify = BaseRequest & {
  member_account?: string
  recommender?: string
  member_level?: number
  member_tag?: number
  member_status?: number
  page: number
  perPage: number
}

export type GetMemberLevelHistory = BaseRequest & {
  member_account?: string
  member_level?: number
  start?: number
  end?: number
  page: number
  perPage: number
}

export type GetMemberLevelRewardDetail = BaseRequest & {
  member_account?: string
  currency?: string
  start?: number
  end?: number
  page: number
  perPage: number
}

export type GetMemberQuota = BaseRequest & {
  member_account?: string
  start?: number
  end?: number
  modify_type?: number
  modify_reason?: number
  currency?: string
  order_number?: string
  page: number
  perPage: number
}

export type GetMemberTagList = BaseRequest & {
  member_tag_type?: number
  status?: number
  name?: string
  page: number
  perPage: number
}

export type GetdocumentDownloadList = BaseRequest & {
  id?: number
  type?: number
  title?: string
  announcement_time: number
  actions: number
  page: number
  perPage: number
}

