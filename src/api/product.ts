import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put } from "@/utils/request"

// 產品開關列表
export const getProductList = async (params: Request.GetProductList) => {
  return get<Response.GetProductGameSetting>("/product/list", params)
}

export const setProductStstus = async (params: Request.SetProductStatus) => {
  return put("/product/status", params)
}

export const getProductGameSetting = async (params: Request.GetProductList) => {
  const { id, offset, size } = params

  // let fakeList: Response.GetProductGameSetting = [
  //   {
  //     id: 1,
  //     product_type: "SLOTS",
  //     product: "WOW",
  //     game_code: "wow_slots_001",
  //     chinese_simplified: "狂暴野牛",
  //     chinese_traditional: "狂暴野牛",
  //     english: "狂暴野牛",
  //     personnel_switch: 1
  //   },
  //   {
  //     id: 2,
  //     product_type: "SLOTS",
  //     product: "WOW",
  //     game_code: "wow_slots_002",
  //     chinese_simplified: "狂暴野牛II",
  //     chinese_traditional: "狂暴野牛II",
  //     english: "狂暴野牛II",
  //     personnel_switch: 1
  //   },
  //   {
  //     id: 3,
  //     product_type: "SLOTS",
  //     product: "WOW",
  //     game_code: "wow_slots_003",
  //     chinese_simplified: "野牛逆襲",
  //     chinese_traditional: "野牛逆襲",
  //     english: "野牛逆襲",
  //     personnel_switch: 1
  //   },
  //   {
  //     id: 4,
  //     product_type: "SLOTS",
  //     product: "WOW",
  //     game_code: "wow_slots_004",
  //     chinese_simplified: "急速賽車",
  //     chinese_traditional: "急速賽車",
  //     english: "急速賽車",
  //     personnel_switch: 0
  //   },
  //   {
  //     id: 5,
  //     product_type: "SLOTS",
  //     product: "WOW",
  //     game_code: "wow_slots_005",
  //     chinese_simplified: "三國志15",
  //     chinese_traditional: "三國志15",
  //     english: "三國志15",
  //     personnel_switch: 1
  //   }
  // ]

  const fakeRes: Response.BaseResponse<Response.GetProductGameSetting> = {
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

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getProductMaintenSetting = async (params: Request.GetProductMaintenSetting) => {
  const { id, offset, size } = params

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

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
