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
  member_tag: string
  enable_or_disable: number
  account_frozen: boolean
}

export type GetMemberList = MemberItem[]
