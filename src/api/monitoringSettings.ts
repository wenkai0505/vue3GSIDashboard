import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getMonitoringSettingList = async (params: Request.GetMonitoringSettingList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetMonitoringSettingList = [
    {
        id: 1,
        monitoring_type: '會員盈利異常',
        monitoring_cycle: '即時偵測',
        time: '2023-01-01 21:45:25',
        enable_disable: 1,
    },
    {
        id: 2,
        monitoring_type: '會員歷史盈利異常',
        monitoring_cycle: '每日偵測',
        time: '2023-01-01 21:45:25',
        enable_disable: 1,
    },
    {
        id: 3,
        monitoring_type: '產品虧損異常',
        monitoring_cycle: '每週偵測',
        time: '2023-01-01 21:45:25',
        enable_disable: 1,
    },
    {
        id: 4,
        monitoring_type: '產品歷史虧損異常',
        monitoring_cycle: '每月偵測',
        time: '2023-01-01 21:45:25',
        enable_disable: 0,
    },
    {
        id: 5,
        monitoring_type: '產品額度不足',
        monitoring_cycle: '即時偵測',
        time: '2023-01-01 21:45:25',
        enable_disable: 1,
    },
    {
        id: 6,
        monitoring_type: '出款警示',
        monitoring_cycle: '即時偵測',
        time: '2023-01-01 21:45:25',
        enable_disable: 1,
    },
  ]

  const fakeRes: Response.BaseResponse<Response.GetMonitoringSettingList> = {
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
