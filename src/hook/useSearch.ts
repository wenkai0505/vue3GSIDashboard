import { ref } from "vue"
import { useRouter } from "vue-router"
import { getCurrentInstance } from "vue"
import { ERROR_CODE } from "@/utils/constants"

export function useSearch(searchFunction?: any) {
  // const router = useRouter()
  // 使用Vue.config.globalProperties實例上的方法在proxy裡面可以找到
  // 因此可以解決this.$Message 諸如此類問題
  const { proxy }: any = getCurrentInstance()
  const spinShow = ref(false)
  const tableData: any = ref([])
  const tableTotal: any = ref({})
  const tableSubTotal: any = ref({})
  const totalSize = ref(0)
  const pageSize = ref(0)
  const clearListData = () => (tableData.value = [])
  const isSuccess = ref<boolean>()
  const message = ref("")

  // const params = ref(condition)
  const search = async (params: any = {}) => {
    if (!searchFunction) {
      console.warn("search function not available")
      return
    }

    spinShow.value = true

    await searchFunction(params).then((res: any) => {
      const resInfo = res.data ? res.data : res // 暫時
      if (res.code !== 0) {
        spinShow.value = false
        isSuccess.value = false
        // proxy.$Message['error']({
        //   background: true,
        //   content: `${resInfo.message}`,
        // });
        return
      }
      isSuccess.value = true
      // 這部分需要協商一下是否要統一叫做list, 不要每個api 陣列名稱都不同, 很難統一
      tableData.value = resInfo.credit_requisitions ? resInfo.credit_requisitions : resInfo
      totalSize.value = res.pagination?.total ?? undefined
      pageSize.value = res.pagination?.size ?? undefined
      spinShow.value = false
      tableTotal.value = res.total
      tableSubTotal.value = res.sub_total
      message.value = res.message
    })
  }
  // 提供不打search 時  仍然能改變 list loading 狀態的窗口
  const changeLoading = (status: boolean) => {
    spinShow.value = status
  }

  return {
    spinShow,
    isSuccess,
    totalSize,
    tableData,
    clearListData,
    changeLoading,
    search,
    tableTotal,
    tableSubTotal,
    message
  }
}
