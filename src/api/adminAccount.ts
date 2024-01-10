import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getAdminAccount = async (params: Request.GetAdminAccount) => {
  console.log("get member list payload:")
  console.log(params)

  const { id, page, perPage } = params

  let fakeList: Response.GetAdminAccount = [
    {
      id: 1,
      account: "test1",
      name: "測試員",
      update_time: 1685548800000,
      permission_level: "Admin",
      permission_content: 1,
      enable_or_disable: 1,
      status: 1,
      actions: 1
    },
    {
      id: 2,
      account: "test2",
      name: "sam",
      update_time: 1685548800000,
      permission_level: "Admin",
      permission_content: 1,
      enable_or_disable: 1,
      status: 1,
      actions: 1
    },
    {
      id: 3,
      account: "test3",
      name: "Eric",
      update_time: 1685548800000,
      permission_level: "Admin",
      permission_content: 3,
      enable_or_disable: 1,
      status: 1,
      actions: 1
    },
    {
      id: 4,
      account: "test4",
      name: "mary",
      update_time: 1685548800000,
      permission_level: "Admin",
      permission_content: 5,
      enable_or_disable: 1,
      status: 1,
      actions: 1
    },
    {
      id: 5,
      account: "test5",
      name: "tom",
      update_time: 1685548800000,
      permission_level: "Admin",
      permission_content: 3,
      enable_or_disable: 1,
      status: 1,
      actions: 1
    },
    {
      id: 6,
      account: "test6",
      name: "brian",
      update_time: 1685548800000,
      permission_level: "Admin",
      permission_content: 5,
      enable_or_disable: 1,
      status: 1,
      actions: 1
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetAdminAccount> = {
    code: 0,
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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
export const getAdminAccountPermission = async (params: Request.GetAdminAccountPermission) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetAdminAccountPermission = [
    {
      id: 1,
      name: "admin",
      permission_content: 1,
      enable_or_disable: 1,
      actions: 1,
      remark: ""
    },
    {
      id: 2,
      name: "admin",
      permission_content: 1,
      enable_or_disable: 1,
      actions: 1,
      remark: ""
    },
    {
      id: 3,
      name: "admin",
      permission_content: 1,
      enable_or_disable: 1,
      actions: 1,
      remark: ""
    },
    {
      id: 4,
      name: "admin",
      permission_content: 1,
      enable_or_disable: 1,
      actions: 1,
      remark: ""
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetAdminAccountPermission> = {
    code: 0,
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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getUserActionLog = async (params: Request.GetUserActionLog) => {
  const { id, page, perPage } = params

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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
