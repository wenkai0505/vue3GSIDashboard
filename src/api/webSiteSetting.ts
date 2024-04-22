import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put, post } from "@/utils/request"

type TypeNewBannerForm = {
  title: string
  start_date: string
  end_date: string
  position: number
  images: {
    lang: string
    image: string
  }
}
export const addBannerSetting = (params: TypeNewBannerForm) =>
  post("/banners", params, {
    name: "addBannerSetting"
  })
type BannerSetting = {
  id: number
  sorts: number
  title: string
  start_date: string
  end_date: string
  enabled: boolean
  position: number
  game_type: number
  product_code: number
  image_json: Record<string, string> // 使用 Record 類型表示語言到圖像 URL 的映射
  created_at: string
  created_by: number
  updated_at: string
  updated_by: number
}
export const getBannerSettingList = async (params: { position: number }) => {
  return get<BannerSetting>(`/banners/list/${params.position}`, null, {
    name: "getBannerSettingList"
  })
}
