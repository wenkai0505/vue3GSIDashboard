import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/agentMemberCommissionSetting"

export const getAgentMemberCommissionSetting = async (params: Request.GetAgentMemberCommissionSetting) => {
  console.log("get member list payload:")
  console.log(params)

  const { commission_name, page, perPage } = params

  let fakeList = fakeData.AdminAccountList

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionSetting> = {
    code: ERROR_CODE.Enums.Success,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  if (commission_name) {
    fakeList = fakeList.filter((item) => item.commission_name.includes(commission_name))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
