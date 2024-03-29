import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { STATUS } from "@/utils/constants"
import { get, deleteData, put, post } from "@/utils/request"

// export const getIpWhiteList = async (params: Request.GetIpWhiteList) => {
//   const { id, offset, size } = params

//   let fakeList: Response.GetIpWhiteList = [
//     {
//       id: 1,
//       group_name: "客服人員IP",
//       creation_date: 1692417720000,
//       enable_or_disable: STATUS.Enums.Disable,
//       remark: "",
//       ip_list: ""
//     },
//     {
//       id: 2,
//       group_name: "總代IP",
//       creation_date: 1692417720000,
//       enable_or_disable: STATUS.Enums.Disable,
//       remark: "",
//       ip_list: ""
//     }
//   ]

//   const fakeRes: Response.BaseResponse<Response.GetIpWhiteList> = {
//     code: 0,
//     msg: "",
//     data: []
//   }

//   fakeRes.data = fakeList
//   return await fakeRes
// }

export const addIpWhiteList = (params: Request.GetIpWhiteList) => {
  const payload = {
    ip_address: params.ip,
    remark: params.remark
  }
  return post<Response.GetIpWhiteList>("/ipwhitelist", payload, {
    name: "addIpWhiteList"
  })
}

export const getIpWhiteList = (params: Request.GetIpWhiteList) => {
  const payload = {
    ip_address: params.ip
  }
  return get<Response.GetIpWhiteList>("/ipwhitelist/list", payload, {
    name: "getIpWhiteList"
  })
}

export const getIpWhiteListDetail = (params: Request.GetIpWhiteList) =>
  get<Response.IpWhiteListItem>(
    "/ipwhitelist/" + params.id + "/info",
    {},
    {
      name: "getIpWhiteListDetail"
    }
  )

export const updateIpWhiteListDetail = (params: Request.GetIpWhiteList) =>
  put<Response.GetIpWhiteList>(
    "/ipwhitelist/" + params.id,
    { ip_address: params.ip, remark: params.remark },
    {
      name: "updateIpWhiteListDetail",
      needToken: true
    }
  )

export const deleteIpWhiteList = (params: Request.GetIpWhiteList) => {
  deleteData<Response.GetIpWhiteList>(
    `/ipwhitelist/${params.id}`,
    {},
    {
      name: "deleteIpWhiteListItem"
    }
  )
}

export const getNoteSettingList = async (params: Request.GetNoteSettingList) => {
  const { id, offset, size } = params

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
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}
