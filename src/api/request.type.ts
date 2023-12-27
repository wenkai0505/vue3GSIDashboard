import { SORTBY_ENUM } from "@/utils/enums"

export type BaseRequest = {
  sort: string
  sort_by: SORTBY_ENUM
}

export type GetMemberList = BaseRequest & {
  member_account?: string
  page: number
  perPage: number
}
