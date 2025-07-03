import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put, patch } from "@/utils/request"

// 產品列表
export const getGameList = async (params?: Request.GetGameListV2) => {
  console.log(params)
  const payload: Request.GetGameListV2 = {
    integration_id: params?.integration_id,
    product_code: params?.product_code,
    product_name: params?.product_name,
    game_type: params?.game_type,
    currency_id: params?.currency,
    integration_status: params?.integration_status,
    status: params?.status,
    offset: params?.offset,
    size: params?.size
  }
  return get<Response.BaseList<Response.GameList>>("/product", payload, {
    usePlatform: true
  })
}

//會員列表-啟/停用
export const updateProductState = (params: { ids: number[]; status: boolean }) =>
  patch<Response.GetMemberList>(`/product/status`, params, {
    name: "updateProductState"
  })

// 遊戲設定列表
export const getProductGameList = async (params?: Request.GetProductGameList) => {
  console.log(params)
  const payload: Request.GetProductGameList = {
    code: params?.code,
    name: params?.name,
    status: params?.status,
    game_type: params?.game_type,
    offset: params?.offset,
    size: params?.size
  }
  return get<Response.BaseList<Response.GameList>>("/product/game", payload, {
    usePlatform: true
  })
}

//產品入口列表
export const getEntranceTypeList = async () => {
  return get<Response.BaseList<Response.GameList>>(
    "/product/entrance_type",
    {},
    {
      usePlatform: true
    }
  )
}
//取得已簽署的集成i18n下拉選單
export const getIntegrationList = async () => {
  return get<Response.BaseList<Response.GameList>>(
    "/product/integration/signed/i18n/dropdown",
    {},
    {
      usePlatform: true
    }
  )
}
//取得代理所有遊戲類型
export const getAgentGameTypeList = async (integration_id: number) => {
  const payload = {
    integration_id: integration_id
  }
  return get<Response.BaseList<Response.GameList>>("/agent_game_type/all/list", payload, {
    usePlatform: true
  })
}

//取得產品列表
export const getProductList = async (integration_id: number, game_type: number, entrance_type: number) => {
  const payload = {
    integration_id: integration_id,
    game_type: game_type,
    entrance_type: entrance_type
  }
  return get<Response.BaseList<Response.GameList>>("/platform/v1/agent/product", payload, {
    usePlatform: true
  })
}
