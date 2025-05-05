import type * as Request from "@/api/request.type"
import * as Response from "@/api/response.type"
import { MEMBER_LEVEL } from "@/utils/constants"

import * as fakeData from "@/api/fakeData/member"
import { ERROR_CODE } from "@/utils/constants"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"
import { useCommon } from "@/hook/useCommon"

export const getKolAccount = () => {
  return get<Response.AiKolAccount>(
    "/ai/kol/accounts",
    {},
    {
      name: "getKolAccount",
      usePlatform: true
    }
  )
}
export const getKolSystemInfo = () => {
  return get<Response.AiKolSystemInfo>(
    "/ai/kol/system-info",
    {},
    {
      name: "getKolSystemInfo",
      usePlatform: true
    }
  )
}

export const getKolDetail = (account: string) => {
  return get<Response.AiKolAnalysisInfo>(
    `ai/kol/${account}/detail`,
    {},
    {
      name: "getKolSystemInfo",
      usePlatform: true
    }
  )
}

export const getKolMessage = (id: number) => {
  return get<Response.AiKolAnalysisInfo>(
    `ai/kol/chat-detail/${id}`,
    {},
    {
      name: "getKolMessage",
      usePlatform: true
    }
  )
}
//會員列表-啟/停用
export const updateMemberState = (params: { ids: number[]; enabled: boolean }) =>
  put<Response.GetMemberList>(`/member/enabled`, params, {
    name: "updateMemberState"
  })
