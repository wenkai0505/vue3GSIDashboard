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
      product_type: "Slot",
      product: "game1",
      activated_quantity: 25,
      personnel_switch: 1,
      route_switch: 1
    },
    {
      id: 2,
      product_type: "Casino",
      product: "Live1",
      activated_quantity: 25,
      personnel_switch: 1,
      route_switch: 1
    },
    {
      id: 3,
      product_type: "Sport",
      product: "Sport Game",
      activated_quantity: 25,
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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
export const getProductGameSetting = async (params: Request.GetProductGameSetting) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetProductGameSetting = [
    {
      id: 1,
      product_type: "Slot",
      product: "game1",
      game_code: "code1",
      chinese_simplified: "遊戲1",
      chinese_traditional: "遊戲1",
      english: "Game1",
      personnel_switch: 1
    },
    {
      id: 2,
      product_type: "Slot",
      product: "game2",
      game_code: "code2",
      chinese_simplified: "遊戲2",
      chinese_traditional: "遊戲2",
      english: "Game2",
      personnel_switch: 1
    },
    {
      id: 3,
      product_type: "Slot",
      product: "game3",
      game_code: "code3",
      chinese_simplified: "遊戲3",
      chinese_traditional: "遊戲3",
      english: "Game3",
      personnel_switch: 1
    },
    {
      id: 4,
      product_type: "Slot",
      product: "game4",
      game_code: "code4",
      chinese_simplified: "遊戲4",
      chinese_traditional: "遊戲4",
      english: "Game4",
      personnel_switch: 1
    },
    {
      id: 5,
      product_type: "Slot",
      product: "game5",
      game_code: "code5",
      chinese_simplified: "遊戲5",
      chinese_traditional: "遊戲5",
      english: "Game5",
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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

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
      status: 1,
      maintainence_period: 1,
      actions: 1
    },
    {
      id: 3,
      product_type: "Slot",
      product: "game1",
      activated_quantity: 20,
      status: 1,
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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
