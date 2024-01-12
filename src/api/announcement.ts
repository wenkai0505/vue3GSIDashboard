import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getAnnouncementList = async (params: Request.GetAnnouncementList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetAnnouncementList = [
    {
      id: 10,
      type: 0,
      object: '前端曝光',
      title: '08/22 WOW Gaming上線[OOOO]',
      content: '08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW',
      time: 1693295184381,
      enable_disable: 0
    },
    {
      id: 11,
      type: 1,
      object: '全代理',
      title: 'WOW Gaming活動通知',
      content: 'WOW Gaming活動通知WOW Gaming活動Gaming活動通知Gaming活動通知Ga通知',
      time: 1693295184381,
      enable_disable: 0
    },
    {
      id: 12,
      type: 1,
      object: '指定總代',
      title: '站點[OOOO]網址即將過期',
      content: '站點[OOOO]網址即將過期站點[OOOO]網址站點[OOOO]網址即將站點[OOO即將過期',
      time: 1693295184381,
      enable_disable: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetAnnouncementList> = {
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
