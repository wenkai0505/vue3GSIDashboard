import { ref, computed } from "vue"
import { defineStore } from "pinia"
import { useSearch } from "src/hook/useSearch"
import { getWebSiteRegSetting } from "src/api/webSiteSetting"
import type * as Response from "src/api/response.type"

export const useMemberColumnStore = defineStore("memberColumnStore", () => {
  const memberColumnList = ref<Response.GetRegSettings[]>([])

  const memberColumnMap = computed(() => {
    if (!memberColumnList.value.length) return {}

    const result = memberColumnList.value.reduce<Record<string, Response.GetRegSettings>>((acc, item) => {
      acc[item.column_name] = item
      return acc
    }, {})
    console.log("memberColumnList", result)

    return result
  })

  async function getMemberColumn() {
    if (memberColumnList.value.length) return

    const { status, tableData, search } = useSearch(getWebSiteRegSetting)
    await search()

    if (status.value) {
      memberColumnList.value = tableData.value
    }
  }

  return { memberColumnList, memberColumnMap, getMemberColumn }
})
