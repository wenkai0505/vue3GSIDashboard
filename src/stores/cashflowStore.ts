import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"

export const useCashFlowStore = defineStore("cashFlowStore", {
  state: () => {
    return {
      gatewayItem: {} as Request.GatewayItemDetail
    }
  },
  actions: {
    initGatewayItem() {
      this.gatewayItem = {
        name: "",
        type: 1,
        display: false,
        deposit: false,
        withdraw: false,
        currency: 0,
        remark: "",
        deposit_min: "0.00",
        deposit_max: "0.00",
        withdraw_min: "0.00",
        withdraw_max: "0.00",
        audit_rate: "1.00",
        fee_type: 1,
        fee_amount: "0.00",
        fee_rate: "0.00",
        usdt_rate: "0.00",
        bank_name: "",
        bank_account: "",
        qrcode_image_id: 0,
        qrcodeImgUrl: "",
        qrcodeImgFile: undefined,
        logo_image_id: 0,
        logoImgUrl: "",
        logoImgFile: undefined
      }
    }
  },
  persist: true
})
