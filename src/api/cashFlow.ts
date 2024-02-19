import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { CURRENCY_TYPE } from "@/utils/constants"
export const getCashFlowList = async (params: Request.GetCashFlowList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetCashFlowList = [
    {
      id: 10,
      name: "Bigpayz Internet Banking",
      method: 2,
      currency: CURRENCY_TYPE.Enums.TWD,
      service: 1,
      count: 0,
      status: 0,
      remark: "USDT站專用"
    },
    {
      id: 11,
      name: "A+pay",
      method: 1,
      currency: CURRENCY_TYPE.Enums.TWD,
      service: 2,
      count: 10,
      status: 1,
      remark: "USDT站專用"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetCashFlowList> = {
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

export const getSingleCashFlowList = async (params: Request.GetSingleCashFlowList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetSingleCashFlowList = [
    {
      id: 1,
      agent_id: "A168",
      agent_account: "a16888",
      agent_name: "一路發集團",
      contact_person: "Mike"
    },
    {
      id: 2,
      agent_id: "A168",
      agent_account: "a16888",
      agent_name: "一路發集團",
      contact_person: "Mike"
    },
    {
      id: 3,
      agent_id: "A168",
      agent_account: "a16888",
      agent_name: "一路發集團",
      contact_person: "Mike"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetSingleCashFlowList> = {
    code: 0,
    message: "",
    data: []
  }

  fakeRes.data = fakeList
  console.log(fakeRes.data, "daay")

  return await fakeRes
}

export const getCashFlowManagementList = async (params: Request.GetCashFlowList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetCashFlowManagementList = [
    {
      id: 10,
      name: "Bigpayz Internet Banking",
      method: 2,
      currency: CURRENCY_TYPE.Enums.USD,
      service: 1,
      count: 0,
      status: [1, 2],
      front_end_display: 1
    },
    {
      id: 11,
      name: "Bigpayz Internet Banking",
      method: 2,
      currency: CURRENCY_TYPE.Enums.USD,
      service: 1,
      count: 0,
      status: [1, 2],
      front_end_display: 1
    },
    {
      id: 12,
      name: "Bigpayz Internet Banking",
      method: 2,
      currency: CURRENCY_TYPE.Enums.USD,
      service: 1,
      count: 0,
      status: [1],
      front_end_display: 0
    },
    {
      id: 13,
      name: "Bigpayz Internet Banking",
      method: 2,
      currency: CURRENCY_TYPE.Enums.USD,
      service: 1,
      count: 0,
      status: [1, 2],
      front_end_display: 1
    },
    {
      id: 14,
      name: "Bigpayz Internet Banking",
      method: 2,
      currency: CURRENCY_TYPE.Enums.USD,
      service: 1,
      count: 0,
      status: [1, 2],
      front_end_display: 1
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetCashFlowList> = {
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
  console.log(fakeRes.data, "daay")

  return await fakeRes
}
