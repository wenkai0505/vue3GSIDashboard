import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put, post, deleteData } from "@/utils/request"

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
  image_json: Record<string, string>
  created_at: string
  created_by: number
  updated_at: string
  updated_by: number
}
type BannerSettingResponse = {
  data: BannerSetting[]
  code: number
  msg: string
}
export const getBannerSettingList = async (position: number) => {
  return get<BannerSettingResponse>(`/banners/list/${position}`, null, {
    name: "getBannerSettingList"
  })
}

export const deleteBannerSettingList = async (id: number) => {
  return deleteData(`banners/${id}`, null, { name: "deleteBannerSettingList" })
}

export const updateBannerSetting = async (params: BannerSetting) => {
  return put(`/banners/${params.id}`, params, {
    name: "updateBannerSetting"
  })
}

export const updateBannerSettingSort = async (params: { ids: number[]; sorts: number[] }) => {
  return put("/banners/sorts", params, {
    name: "updateBannerSettingSort"
  })
}
