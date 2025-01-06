import { ref } from "vue"
import type * as Response from "src/api/response.type"
import { getSettings } from "src/api/common"
import { useSearch } from "@/hook/useSearch"

export function useWalletBouns() {
  const walletSwitch = ref<Response.GetSettings>({} as Response.GetSettings)
  const { search, tableData, status } = useSearch(getSettings)

  const fetchSettings = async () => {
    await search()
    if (status) {
      walletSwitch.value = tableData.value.wallet_type_bonus_flag
    }
  }

  fetchSettings()
  return { walletSwitch }
}
