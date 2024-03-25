import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import {
  STATUS,
  MEMBER_LEVEL,
  MEMBER_LEVEL_MODIFY_TYPE,
  REWARD_TYPE,
  QUOTA_TYPE,
  QUOTA_MODIFY_REASON,
  MEMBER_TAG_TYPE,
  CURRENCY_TYPE,
  GIFT_TYPE,
  REWARD_STATUS,
  COMMISSION_GROUP,
  SITE_MESSAGE_TYPE
} from "@/utils/constants"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/member"
import { format } from "date-fns"
import { get, post, put, deleteData } from "@/utils/request"

export const getMemberLevelSettings = async () => {
  return get<Response.GetMemberLevelList>("member/levels", null, {
    name: "getMemberLevelSettings"
  })
}

export const getMemberLevelDetail = async (levelID: number) => {
  return get<Response.MemberLevelItem>(`member/level/${levelID}`, null, {
    name: "getMemberLevelDetail"
  })
}

export const addMemberLevelSettings = async (params: Request.AddMemberLevel) => {
  return post("member/level", params, {
    name: "addMemberLevelSettings"
  })
}

export const updateMemberLevelSettings = async (params: Request.updateMemberLevel) => {
  return put(`member/level/${params.id}`, params, {
    name: "updateMemberLevelSettings"
  })
}
