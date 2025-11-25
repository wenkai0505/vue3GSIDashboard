import { ref, computed, watch, onMounted } from "vue"
import { useAIKol } from "@/composables/useAIKol"
import type * as Response from "src/api/response.type"

export function useAiKolPostListLogic() {
  // 1. 引入底層 API Composable
  const { isLoading, kols, posts, getKolsList, getlistPosts } = useAIKol()

  // 2. 定義頁面狀態
  const currentKol = ref<Response.Kol | null>(null)
  const currentPage = ref(1)
  const pageSize = 10

  // 3. 計算屬性：分頁邏輯 (前端分頁)
  const totalPages = computed(() => {
    if (!posts.value || posts.value.length === 0) return 0
    return Math.ceil(posts.value.length / pageSize)
  })

  const paginatedPosts = computed(() => {
    if (!posts.value || posts.value.length === 0) return []

    const start = (currentPage.value - 1) * pageSize
    const end = start + pageSize
    return posts.value.slice(start, end)
  })

  const hasData = computed(() => posts.value && posts.value.length > 0)

  // 4. 監聽篩選器變更
  watch(currentKol, async (newKol) => {
    // A. 重置頁碼
    currentPage.value = 1

    // B. 根據選擇重新撈取資料
    // 如果有選 KOL -> 撈該 KOL 的貼文
    // 如果清空 (null) -> 撈全部貼文
    const kolId = newKol?.id
    await getlistPosts(kolId)
  })

  // 5. 初始化邏輯
  const initPage = async () => {
    // 平行請求：同時載入 KOL 選單 & 所有貼文
    await Promise.all([
      getKolsList(),
      getlistPosts() // 不帶參數 = 載入全部
    ])
  }

  onMounted(() => {
    initPage()
  })

  return {
    // State
    isLoading,
    kols, // 給 Select 用
    currentKol, // 給 Select v-model 用
    currentPage, // 給 Pagination v-model 用

    // Computed Data
    paginatedPosts, // 給 PostList 顯示當前頁面資料
    totalPages, // 給 Pagination 顯示總頁數
    hasData, // 判斷是否顯示 No Data 插圖

    // Actions (如果需要手動觸發重新整理可導出)
    refresh: initPage
  }
}
