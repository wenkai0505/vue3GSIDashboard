import * as Response from "@/api/response.type"

export const promotionList: Response.GetPromotionList = [
  {
    id: 10,
    event_name: "入款超優惠",
    event_type: 1,
    distribution_type: 1,
    event_start: 1693295184381,
    event_end: 1693295284381,
    currency: ["USD", "CNY"],
    active: true
  },
  {
    id: 11,
    event_name: "幸運救援金",
    event_type: 4,
    distribution_type: 2,
    event_start: 1693295184381,
    event_end: 1693295284381,
    currency: ["CNY"],
    active: true
  },
  {
    id: 12,
    event_name: "幸運注單",
    event_type: 3,
    distribution_type: 2,
    event_start: 1693295184381,
    event_end: 1693295284381,
    currency: ["USD"],
    active: true
  },
  {
    id: 13,
    event_name: "幸運救援金",
    event_type: 3,
    distribution_type: 2,
    event_start: 1693295184381,
    event_end: 1693295284381,
    currency: ["USD", "CNY"],
    active: false
  }
]

export const promotionReviewList: Response.GetPromotionReviewList = [
  {
    id: 1,
    settle_start: 1693295184381,
    settle_end: 1693295284381,
    event_type: 1,
    event_name: "存款大優惠",
    member_account: "aaa01",
    currency: "USD",
    reward_amount: 500,
    distribution_type: 1,
    tag: 0,
    remark: "--",
    status: "已派發"
  },
  {
    id: 2,
    settle_start: 1693295184381,
    settle_end: 1693295284381,
    event_type: 4,
    event_name: "我來救援，不怕輸錢",
    member_account: "bbb01",
    currency: "MYR",
    reward_amount: 10,
    distribution_type: 2,
    tag: 3,
    remark: "標籤阻擋",
    status: "未派發"
  },
  {
    id: 3,
    settle_start: 1693295184381,
    settle_end: 1693295284381,
    event_type: 4,
    event_name: "我來救援，不怕輸錢",
    member_account: "bbb01",
    currency: "MYR",
    reward_amount: 5,
    distribution_type: 2,
    tag: 1,
    remark: "標籤阻擋",
    status: "未派發"
  },
  {
    id: 4,
    settle_start: 1693295184381,
    settle_end: 1693295284381,
    event_type: 4,
    event_name: "我來救援，不怕輸錢",
    member_account: "bbb01",
    currency: "MYR",
    reward_amount: 5,
    distribution_type: 2,
    tag: 0,
    remark: "--",
    status: "未派發"
  },
  {
    id: 5,
    settle_start: 1693295184381,
    settle_end: 1693295284381,
    event_type: 2,
    event_name: "註冊就送幸運禮金",
    member_account: "bbb01",
    currency: "MYR",
    reward_amount: 5,
    distribution_type: 2,
    tag: 0,
    remark: "同IP重複註冊",
    status: "未派發"
  },
  {
    id: 6,
    settle_start: 1693295184381,
    settle_end: 1693295284381,
    event_type: 2,
    event_name: "註冊就送幸運禮金",
    member_account: "bbb01",
    currency: "MYR",
    reward_amount: 5,
    distribution_type: 1,
    tag: 0,
    remark: "同IP重複註冊",
    status: "未派發"
  }
]
