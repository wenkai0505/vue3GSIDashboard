import { useMeta } from "quasar"
import { getSiteLogo } from "@/api/common"

export function useMetaData() {
  const getMetaData = async () => {
    const res = await getSiteLogo()
    if (res.code === 0) {
      const { title } = res.data
      const metaData = {
        title: title,
        meta: {
          description: { name: "description", content: title }
        }
      }
      useMeta(metaData)
    }
    return res
  }

  return {
    getMetaData
  }
}
