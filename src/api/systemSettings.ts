import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { STATUS } from "@/utils/constants"
export const getIpWhiteList = async (params: Request.GetIpWhiteList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetIpWhiteList = [
    {
      id: 1,
      group_name: "客服人員IP",
      creation_date: 1692417720000,
      enable_or_disable: STATUS.Enums.Disable,
      remark: "",
      ip_list: ""
    },
    {
      id: 2,
      group_name: "總代IP",
      creation_date: 1692417720000,
      enable_or_disable: STATUS.Enums.Disable,
      remark: "",
      ip_list: ""
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetIpWhiteList> = {
    code: 0,
    message: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getNoteSettingList = async (params: Request.GetNoteSettingList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetNoteSettingList = [
    {
      id: 1,
      title: "出款異常",
      remark: ""
    },
    {
      id: 2,
      title: "入款異常",
      remark: ""
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetNoteSettingList> = {
    code: 0,
    message: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}
