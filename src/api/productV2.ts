import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put, patch } from "@/utils/request"
import { useLanguage } from "src/composables/useLanguage"
import { useLanguageStore } from "src/stores/languageStore"
// 產品列表
export const getGameList = async (params?: Request.GetGameListV2) => {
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
    usePlatform: true,
    useLanguage: params?.lan
  })
}
// 產品類型下拉
export const getProductGameTypeV2 = async () => {
  return get<Response.ProductGameTypeList>(
    "/agent_game_type/all/list",
    {},
    {
      usePlatform: true
    }
  )
}

//第一層產品開關
export const updateProductState = (params: { ids: number[]; status: boolean }) =>
  patch<Response.GetMemberList>(`/product/status`, params, {
    usePlatform: true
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
    usePlatform: true,
    useLanguage: params?.lan
  })
}
//遊戲開關
export const updateProductGameState = (params: { ids: number[]; status: boolean }) =>
  patch<Response.GetMemberList>(`/product/game/status`, params, {
    usePlatform: true
  })

//遊戲hot
export const updateProductHot = (params: { ids: number[]; status: boolean }) =>
  patch<Response.GetMemberList>(`/product/game/hot`, params, {
    usePlatform: true
  })
//遊戲new
export const updateProductNewly = (params: { ids: number[]; status: boolean }) =>
  patch<Response.GetMemberList>(`/product/game/newly`, params, {
    usePlatform: true
  })

//產品管理入口圖
export const getEntranceMapList = async (params?: Request.GetEntranceMapList) => {
  const payload: Request.GetEntranceMapList = {
    integration_id: params?.integration_id,
    product_code: params?.product_code,
    product_name: params?.product_name,
    game_type: params?.game_type,
    offset: params?.offset,
    size: params?.size
  }
  return get<Response.BaseList<Response.GameList>>("/product/customize/list", payload, {
    usePlatform: true,
    useLanguage: params?.lan
  })
}

//CMS
//產品入口列表
export const getEntranceTypeList = async () => {
  return get<{ name: string; type: number }[]>(
    "/product/cms_dropdown/entrance_type",
    {},
    {
      usePlatform: true
    }
  )
}
//取得已簽署的集成i18n下拉選單
export const getIntegrationList = async () => {
  const languageStore = useLanguageStore()
  return get<{ name: string; id: number }[]>(
    "/product/cms_dropdown/integration",
    {},
    {
      usePlatform: true,
      useLanguage: languageStore.currentLanguage
    }
  )
}
//取得代理所有遊戲類型
export const getAgentGameTypeList = async (integration_id: number | string) => {
  const payload = {
    integration_id: integration_id
  }
  return get<{ game_type: number }[]>("/agent_game_type/all/list", payload, {
    usePlatform: true
  })
}

//取得產品列表
export const getProductList = async (
  integration_id: number | string,
  game_type: number | string,
  entrance_type: number | string
) => {
  const payload = {
    integration_id: integration_id,
    game_type: game_type,
    entrance_type: entrance_type
  }
  return get<{ product_code: number; product_name: string; product_name_i18n: {} }[]>(
    "/product/cms_dropdown/agent_product",
    payload,
    {
      usePlatform: true
    }
  )
}
