import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put } from "@/utils/request"

// 遊戲名稱下拉
export const getGameNameDropdown = async (params?: Request.GetGameNameDropdown) => {
  return get<Response.GameNameList>("/game/dropdown", params)
}

// 遊戲入口設置
export const getGameList = async (params?: Request.GetGameList) => {
  console.log(params)
  const payload: Request.GetGameList = {
    offset: params?.offset,
    size: params?.size,
    ids: params?.gameName?.join(","),
    product_code: params?.code,
    name: params?.keyword,
    game_type: params?.game_type
  }
  return get<Response.BaseList<Response.GameList>>("/game/list", payload)
}

export const setGameStstus = async (params: Request.SetGameStatus) => {
  return put("/game/status", params)
}
