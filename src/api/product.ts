import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getProductSwitch = async (params: Request.GetProductSwitch) => {
  console.log("get member list payload:")
  console.log(params)

  const { id, page, perPage } = params

  let fakeList: Response.GetProductSwitch = [
    {
      id: 1,
      product_type: "SLOTS",
      product: "WOW",
      activated_quantity: 95,
      personnel_switch: 1,
      route_switch: 1
    },
    {
      id: 2,
      product_type: "SLOTS",
      product: "Habanero",
      activated_quantity: 15,
      personnel_switch: 1,
      route_switch: 1
    },
    {
      id: 3,
      product_type: "SLOTS",
      product: "Skywind",
      activated_quantity: 11,
      personnel_switch: 1,
      route_switch: 1
    },
    {
      id: 4,
      product_type: "Live Casino",
      product: "Live 22",
      activated_quantity: 18,
      personnel_switch: 0,
      route_switch: 0
    },
    {
      id: 5,
      product_type: "Live Casino",
      product: "JDB",
      activated_quantity: 62,
      personnel_switch: 1,
      route_switch: 1
    },
    {
      id: 6,
      product_type: "Live Casino",
      product: "EBet",
      activated_quantity: 45,
      personnel_switch: 1,
      route_switch: 1
    },
    {
      id: 7,
      product_type: "SLOTS",
      product: "Yggdrasil",
      activated_quantity: 37,
      personnel_switch: 1,
      route_switch: 1
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetProductSwitch> = {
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

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
export const getProductGameSetting = async (params: Request.GetProductGameSetting) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetProductGameSetting = [
    {
      id: 1,
      product_type: "SLOTS",
      product: "WOW",
      game_code: "wow_slots_001",
      chinese_simplified: "狂暴野牛",
      chinese_traditional: "狂暴野牛",
      english: "狂暴野牛",
      personnel_switch: 1
    },
    {
      id: 2,
      product_type: "SLOTS",
      product: "WOW",
      game_code: "wow_slots_002",
      chinese_simplified: "狂暴野牛II",
      chinese_traditional: "狂暴野牛II",
      english: "狂暴野牛II",
      personnel_switch: 1
    },
    {
      id: 3,
      product_type: "SLOTS",
      product: "WOW",
      game_code: "wow_slots_003",
      chinese_simplified: "野牛逆襲",
      chinese_traditional: "野牛逆襲",
      english: "野牛逆襲",
      personnel_switch: 1
    },
    {
      id: 4,
      product_type: "SLOTS",
      product: "WOW",
      game_code: "wow_slots_004",
      chinese_simplified: "急速賽車",
      chinese_traditional: "急速賽車",
      english: "急速賽車",
      personnel_switch: 0
    },
    {
      id: 5,
      product_type: "SLOTS",
      product: "WOW",
      game_code: "wow_slots_005",
      chinese_simplified: "三國志15",
      chinese_traditional: "三國志15",
      english: "三國志15",
      personnel_switch: 1
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetProductGameSetting> = {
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

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getProductMaintenSetting = async (params: Request.GetProductMaintenSetting) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetProductMaintenSetting = [
    {
      id: 1,
      product_type: "Slot",
      product: "game1",
      activated_quantity: 20,
      status: 1,
      maintainence_period: 1,
      actions: 1
    },
    {
      id: 2,
      product_type: "Slot",
      product: "game1",
      activated_quantity: 20,
      status: 2,
      maintainence_period: 1,
      actions: 1
    },
    {
      id: 3,
      product_type: "Slot",
      product: "game1",
      activated_quantity: 20,
      status: 2,
      maintainence_period: 1,
      actions: 1
    },
    {
      id: 4,
      product_type: "Slot",
      product: "game1",
      activated_quantity: 20,
      status: 1,
      maintainence_period: 1,
      actions: 1
    },
    {
      id: 5,
      product_type: "Slot",
      product: "game1",
      activated_quantity: 20,
      status: 1,
      maintainence_period: 1,
      actions: 1
    },
    {
      id: 6,
      product_type: "Slot",
      product: "game1",
      activated_quantity: 20,
      status: 1,
      maintainence_period: 1,
      actions: 1
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetProductMaintenSetting> = {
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

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
