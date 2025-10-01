import { ref, watch } from "vue"
import { useSiteStore } from "src/stores/siteStore"

export function useWalletBouns() {
  const siteStore = useSiteStore()

  const walletSwitch = ref(siteStore.wallet_type_bonus_flag)

  watch(
    () => siteStore.wallet_type_bonus_flag,
    (newVal) => {
      walletSwitch.value = newVal
    },
    { immediate: true }
  )

  return { walletSwitch }
}
