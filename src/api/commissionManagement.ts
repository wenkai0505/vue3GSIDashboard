import { REWARD_TYPE } from "@/utils/constants"
import AdminRequest from "../utils/adminRequest"

export const getCommssionList = async (params: any) => {
    console.log("get commission list payload:")
    console.log(params)

    const { member_account, page, perPage } = params

    let fakeList: any = [
        {
            id: 10,
            settle_cycle_start: 1685548800000,
            settle_cycle_end: 0,
            commission_group: "黃金VIP",
            reward_count: 1036,
            birthday_count: 132,
            block_count: 7,
            distribute_type: REWARD_TYPE.Enums.Auto
        },
        {
            id: 10,
            settle_cycle_start: 1685548800000,
            settle_cycle_end: 0,
            commission_group: "黃金VIP",
            reward_count: 1036,
            birthday_count: 132,
            block_count: 7,
            distribute_type: REWARD_TYPE.Enums.Auto
        },
        {
            id: 10,
            settle_cycle_start: 1685548800000,
            settle_cycle_end: 0,
            commission_group: "黃金VIP",
            reward_count: 1036,
            birthday_count: 132,
            block_count: 7,
            distribute_type: REWARD_TYPE.Enums.Auto
        },

    ]

    const fakeRes: any = {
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
        fakeList = fakeList.filter((item: any) => item.account.includes(member_account))
    }

    fakeRes.pagination!.total = fakeList.length

    fakeRes.data = fakeList.slice(startCount, endCount)
    return await fakeRes

}
