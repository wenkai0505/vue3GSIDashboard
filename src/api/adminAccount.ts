import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/adminAccount"
import { get, post, put, deleteData } from "@/utils/request"

export const getAdminAccount = async (params: Request.GetAdminAccount) => {
  console.log("get member list payload:")
  console.log(params)

  const { member_account, offset, size } = params

  let fakeList = fakeData.AdminAccountList

  const fakeRes: Response.BaseResponse<Response.GetAdminAccount> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (member_account) {
    fakeList = fakeList.filter((item) => item.member_account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAdminAccountPermission = (params: Request.GetAdminAccountPermission) =>
  get<Response.GetAdminAccountPermission>("/permission/role/list", params, {
    name: "getAdminAccountPermission",
    needToken: true
  })

export const getUserActionLog = async (params: Request.GetUserActionLog) => {
  const { id, offset, size } = params

  let fakeList: Response.GetUserActionLog = [
    {
      id: 1,
      account: "admin",
      name: "test1",
      pageLog: "總代帳號管理",
      operation: "新增總代帳號",
      update_time: 1685548800000,
      actions: 1
    },
    {
      id: 2,
      account: "admin",
      name: "test1",
      pageLog: "代理帳號管理",
      operation: "新增代理帳號[帳號  202301020001]",
      update_time: 1685548800000,
      actions: 1
    },
    {
      id: 3,
      account: "admin",
      name: "test1",
      pageLog: "會員管理",
      operation: "新增會員帳號",
      update_time: 1685548800000,
      actions: 1
    },
    {
      id: 4,
      account: "admin",
      name: "test1",
      pageLog: "產品開關",
      operation: "新增遊戲",
      update_time: 1685548800000,
      actions: 1
    },
    {
      id: 5,
      account: "admin",
      name: "test1",
      pageLog: "總代帳號管理",
      operation: "新增總代帳號",
      update_time: 1685548800000,
      actions: 1
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetUserActionLog> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAccountDetail = async (params: Request.GetAdminAccountDetail) => {
  const { id } = params

  const fakeList = fakeData.AdminAccountList
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetAdminAccountDetail> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem[0] : undefined
  }

  return await fakeRes
}

export const GetAdminAccountPermission = async (params: Request.GetAdminAccountPermissionDetail) => {
  return get<Response.GetAdminAccountPermission>("/permission/user", {})
}

export type permissionData = {
  id?: number
}
export const GetAdminAccountPermissionDetail = async (params: permissionData) => {
  return get<Response.GetAdminAccountPermission>("/permission/role/" + params.id + "/permission", params)
}

export const UpdateAdminAccountPermissionDetail = (params: permissionData) =>
  put<Response.GetAdminAccountPermission>("/permission/role/" + params.id, params)

export type permissionStatueData = {
  id: number
  mode: string
}
export const UpdateAdminAccountPermissionStatue = (params: permissionStatueData) =>
  put<Response.GetAdminAccountPermission>("/permission/role/" + params.id + "/" + params.mode, {})

export type permissionAddData = {
  name: string
  remark: string
  permission: any
}
export const AddAdminAccountPermission = (params: permissionAddData) =>
  post<Response.GetAdminAccountPermission>("/permission/role", params)

export const DeleteAdminAccountPermission = (params: permissionData) =>
  deleteData<Response.GetAdminAccountPermission>("/permission/role/" + params.id, {})
