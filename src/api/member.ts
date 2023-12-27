import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getMemberList = async (params: Request.GetMemberList) => {
  console.log("get member list payload:")
  console.log(params)

  const { member_account, page, perPage } = params

  let fakeList: Response.GetMemberList = [
    {
      id: 10,
      account: "s0293",
      recommender: "efnf",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1693295184381,
      registration_time: 1693295184381,
      account_frozen: false
    },
    {
      id: 12,
      account: "s0293",
      recommender: "jhow",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1694431921753,
      registration_time: 1694431921753,
      account_frozen: false
    },
    {
      id: 13,
      account: "s0350",
      recommender: "efnf",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1694664563769,
      registration_time: 1694664563769,
      account_frozen: false
    },
    {
      id: 14,
      account: "CMS",
      recommender: "test",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1694877581363,
      registration_time: 1694877581363,
      account_frozen: false
    },
    {
      id: 15,
      account: "CMS1",
      recommender: "test",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1694877821327,
      registration_time: 1694877821327,
      account_frozen: false
    },
    {
      id: 16,
      account: "CMS2",
      recommender: "test",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1694877889263,
      registration_time: 1694877889263,
      account_frozen: false
    },
    {
      id: 17,
      account: "CMS3",
      recommender: "test",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1694878037101,
      registration_time: 1694878037101,
      account_frozen: false
    },
    {
      id: 18,
      account: "s0351",
      recommender: "efnf",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1695042264655,
      registration_time: 1695042264655,
      account_frozen: false
    },
    {
      id: 19,
      account: "s0352",
      recommender: "efnf",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1695043219136,
      registration_time: 1695043219136,
      account_frozen: false
    },
    {
      id: 20,
      account: "s0355",
      recommender: "efnf",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1695043325175,
      registration_time: 1695043325175,
      account_frozen: false
    },
    {
      id: 21,
      account: "s0250",
      recommender: "efnf",
      member_level: 1,
      member_tag: "",
      enable_or_disable: 1,
      last_login_time: 1695107290236,
      registration_time: 1695107290236,
      account_frozen: false
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberList> = {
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

  if (member_account) {
    fakeList = fakeList.filter((item) => item.account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes

  // return AdminRequest({
  //   url: "/v1/credit-requisitions",
  //   method: "get",
  //   params: filterParams
  // })
}
