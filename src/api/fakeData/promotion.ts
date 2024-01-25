import * as Response from "@/api/response.type"

export const promotionList: Response.GetPromotionList = [
  {
    id: 1,
    event_info: {
      english: {
        event_name: "入款超優惠e",
        img_url: "",
        description: ""
      },
      thai: {
        event_name: "入款超優惠t",
        img_url: "",
        description: ""
      },
      india: {
        event_name: "入款超優惠i",
        img_url: "",
        description: ""
      },
      vietnam: {
        event_name: "入款超優惠v",
        img_url: "",
        description: ""
      },
      simple: {
        event_name: "入款超優惠s",
        img_url: "",
        description: ""
      },
      traditional: {
        event_name: "入款超優惠t",
        img_url: "",
        description: ""
      }
    },
    event_type: 1,
    distribution_type: 1,
    event_start: "2024/01/24",
    event_end: "2024/01/31",
    currency: ["USD", "CNY"],
    active: true,
    rewardType: 1,
    frentEndDisplay: true,
    promoTime: 1,
    blockDepositTags: [0],
    blockWithdrawalTags: [0, 1],
    blockPromotionTags: [0, 1, 2],
    memberLevelTags: [0, 1, 2, 3],
    bankCardTags: [0, 1, 2, 3, 4, 5],
    electronicWallet: [0, 1, 2, 3, 4],
    thirdPayment: [0],
    singleDepositThreshold: {
      PHP: { money: 1 },
      KVND: { money: 1 },
      SGD: { money: 1 },
      MYR: { money: 1 },
      CNY: { money: 1 },
      THB: { money: 1 },
      USD: { money: 1 },
      KRW: { money: 1 },
      HKD: { money: 1 },
      IDR: { money: 1 }
    },
    promotionAmount: {
      PHP: { money: 1, multiple: 10, max: "" },
      KVND: { money: 1, multiple: 10, max: "" },
      SGD: { money: 1, multiple: 10, max: "" },
      MYR: { money: 1, multiple: 10, max: "" },
      CNY: { money: 1, multiple: 10, max: "" },
      THB: { money: 1, multiple: 10, max: "" },
      USD: { money: 1, multiple: 10, max: "" },
      KRW: { money: 1, multiple: 10, max: "" },
      HKD: { money: 1, multiple: 10, max: "" },
      IDR: { money: 1, multiple: 10, max: "" }
    },
    auditMultiple: 1
  },
  {
    id: 2,
    event_info: {
      english: {
        event_name: "幸運救援金e",
        img_url: "",
        description: ""
      },
      thai: {
        event_name: "幸運救援金t",
        img_url: "",
        description: ""
      },
      india: {
        event_name: "幸運救援金i",
        img_url: "",
        description: ""
      },
      vietnam: {
        event_name: "幸運救援金v",
        img_url: "",
        description: ""
      },
      simple: {
        event_name: "幸運救援金s",
        img_url: "",
        description: ""
      },
      traditional: {
        event_name: "幸運救援金t",
        img_url: "",
        description: ""
      }
    },
    event_type: 2,
    distribution_type: 2,
    event_start: "2024/01/24",
    event_end: "2024/01/31",
    currency: ["CNY"],
    active: true,
    rewardType: 1,
    frentEndDisplay: true,
    promoTime: 1,
    blockDepositTags: [0],
    blockWithdrawalTags: [0, 1],
    blockPromotionTags: [0, 1, 2],
    memberLevelTags: [0, 1, 2, 3],
    bankCardTags: [0, 1, 2, 3, 4, 5],
    electronicWallet: [0, 1, 2, 3, 4],
    thirdPayment: [0],
    singleDepositThreshold: {
      PHP: { money: 1 },
      KVND: { money: 1 },
      SGD: { money: 1 },
      MYR: { money: 1 },
      CNY: { money: 1 },
      THB: { money: 1 },
      USD: { money: 1 },
      KRW: { money: 1 },
      HKD: { money: 1 },
      IDR: { money: 1 }
    },
    promotionAmount: {
      PHP: { money: 1, multiple: 10, max: "" },
      KVND: { money: 1, multiple: 10, max: "" },
      SGD: { money: 1, multiple: 10, max: "" },
      MYR: { money: 1, multiple: 10, max: "" },
      CNY: { money: 1, multiple: 10, max: "" },
      THB: { money: 1, multiple: 10, max: "" },
      USD: { money: 1, multiple: 10, max: "" },
      KRW: { money: 1, multiple: 10, max: "" },
      HKD: { money: 1, multiple: 10, max: "" },
      IDR: { money: 1, multiple: 10, max: "" }
    },
    auditMultiple: 1
  },
  {
    id: 3,
    event_info: {
      english: {
        event_name: "幸運注單e",
        img_url: "",
        description: ""
      },
      thai: {
        event_name: "幸運注單t",
        img_url: "",
        description: ""
      },
      india: {
        event_name: "幸運注單i",
        img_url: "",
        description: ""
      },
      vietnam: {
        event_name: "幸運注單v",
        img_url: "",
        description: ""
      },
      simple: {
        event_name: "幸運注單s",
        img_url: "",
        description: ""
      },
      traditional: {
        event_name: "幸運注單t",
        img_url: "",
        description: ""
      }
    },
    event_type: 2,
    distribution_type: 2,
    event_start: "2024/01/24",
    event_end: "2024/01/31",
    currency: ["USD"],
    active: true,
    rewardType: 1,
    frentEndDisplay: true,
    promoTime: 1,
    blockDepositTags: [0],
    blockWithdrawalTags: [0, 1],
    blockPromotionTags: [0, 1, 2],
    memberLevelTags: [0, 1, 2, 3],
    bankCardTags: [0, 1, 2, 3, 4, 5],
    electronicWallet: [0, 1, 2, 3, 4],
    thirdPayment: [0],
    singleDepositThreshold: {
      PHP: { money: 1 },
      KVND: { money: 1 },
      SGD: { money: 1 },
      MYR: { money: 1 },
      CNY: { money: 1 },
      THB: { money: 1 },
      USD: { money: 1 },
      KRW: { money: 1 },
      HKD: { money: 1 },
      IDR: { money: 1 }
    },
    promotionAmount: {
      PHP: { money: 1, multiple: 10, max: "" },
      KVND: { money: 1, multiple: 10, max: "" },
      SGD: { money: 1, multiple: 10, max: "" },
      MYR: { money: 1, multiple: 10, max: "" },
      CNY: { money: 1, multiple: 10, max: "" },
      THB: { money: 1, multiple: 10, max: "" },
      USD: { money: 1, multiple: 10, max: "" },
      KRW: { money: 1, multiple: 10, max: "" },
      HKD: { money: 1, multiple: 10, max: "" },
      IDR: { money: 1, multiple: 10, max: "" }
    },
    auditMultiple: 1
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
    event_type: 2,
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
    event_type: 2,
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
    event_type: 2,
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
