import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { ANNOUNCEMENT_TYPE, ANNOUNCEMENT_OBJECT, ERROR_CODE } from "@/utils/constants"

export const getAnnouncementList = async (params: Request.GetAnnouncementList) => {
  const { id, offset, size } = params

  let fakeList: Response.GetAnnouncementList = [
    {
      id: 10,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.DesignatedAgent,
      title: "08/22 WOW Gaming上線[OOOO]",
      content: "08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: ""
    },
    {
      id: 11,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.FullAgent,
      title: "WOW Gaming活動通知",
      content: "WOW Gaming活動通知WOW Gaming活動Gaming活動通知Gaming活動通知Ga通知",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: ""
    },
    {
      id: 12,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.FullAgent,
      title: "站點[OOOO]網址即將過期",
      content: "站點[OOOO]網址即將過期站點[OOOO]網址站點[OOOO]網址即將站點[OOO即將過期",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: ""
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetAnnouncementList> = {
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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAnnouncementDetail = async (params: Request.GetAnnouncementList) => {
  const { id } = params

  let fakeList: Response.GetAnnouncementList = [
    {
      id: 10,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.DesignatedAgent,
      title: "08/22 WOW Gaming上線[OOOO]",
      content: "08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: ""
    },
    {
      id: 11,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.FullAgent,
      title: "WOW Gaming活動通知",
      content: "WOW Gaming活動通知WOW Gaming活動Gaming活動通知Gaming活動通知Ga通知",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: ""
    },
    {
      id: 12,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.FullAgent,
      title: "站點[OOOO]網址即將過期",
      content: "站點[OOOO]網址即將過期站點[OOOO]網址站點[OOOO]網址即將站點[OOO即將過期",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: ""
    }
  ]
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetAnnouncementList> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem[0] : undefined
  }

  return await fakeRes
}
