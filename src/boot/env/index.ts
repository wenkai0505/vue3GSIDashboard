import { boot } from "quasar/wrappers"
import axios from "axios"
import { useEnvInfoStore } from "src/stores/envStore"

import {} from "@/boot/env/types"

declare module "@vue/runtime-core" {
  interface ComponentCustomProperties {}
}

export default boot(async ({ app, store }) => {
  const { updatedEnvInfo } = useEnvInfoStore()

  const getEnvFile = async () => {
    // 根據環境變數設定不同的 JSON 檔案路徑
    if (process.env.NODE_ENV === "development") {
      await import("src/assets/env/environment.json").then((module: any) => {
        updatedEnvInfo(module, "mode")
      })
      return
    }

    // 生產環境
    const res = await axios.get("environment.json")
    updatedEnvInfo(res.data, "mode")
  }

  await getEnvFile()
})
