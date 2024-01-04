import { defineStore } from "pinia"
import { reactive } from "vue"

export const useQueryStore = defineStore("queryStore", () => {
  const memberTag = reactive<{ list: number[] }>({
    list: []
  })

  const memberLevel = reactive<{ list: number[] }>({
    list: []
  })

  const getMemberTag = () => {
    // 之後改成撈api取得標籤列表
    ;[1, 2, 3, 4, 5, 6].forEach((i) => {
      memberTag.list.push(i)
    })
  }

  const getMemberLevel = () => {
    // 之後改成撈api取得會員層級列表
    ;[1, 2, 3, 4, 5, 6].forEach((i) => {
      memberLevel.list.push(i)
    })
  }

  return { memberTag, getMemberTag, memberLevel, getMemberLevel }
})
