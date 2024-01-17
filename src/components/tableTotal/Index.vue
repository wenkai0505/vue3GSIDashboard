<template>
  <!-- 本頁總計 -->
  <q-tr v-if="showSubTotal" class="bg-main-light-color-2 text-bold table-total">
    <q-td>{{ $t("common.total_for_this_page") }}</q-td>
    <q-td v-for="(column, key) in genColumns" :key="key">
      <span v-if="column.useSubTotalColumn">
        {{ moneyFormat(column.subTotal) }}
      </span>
      <span v-else>-</span>
    </q-td>
  </q-tr>

  <!-- 搜尋結果總計 -->
  <q-tr v-if="showTotal" class="bg-main-light-color-2 text-bold table-total">
    <q-td>{{ $t("common.total_for_search_results") }}</q-td>
    <q-td v-for="(column, key) in genColumns" :key="key">
      <span v-if="column.totalColumn && totalData[column.totalColumn]">
        {{ moneyFormat(totalData[column.totalColumn]) }}
      </span>
      <span v-else>-</span>
    </q-td>
  </q-tr>
</template>

<script lang="ts" setup>
  import { CustomQTableProps, CustomColumn } from "quasar"
  import { PropType, defineProps, computed } from "vue"
  import { useCommon } from "@/hook/useCommon"

  const props = defineProps({
    columns: {
      type: Object as PropType<CustomQTableProps["columns"]>,
      required: true,
      default: () => {}
    },

    /** 表格資料 */
    tableData: {
      type: Array,
      required: false,
      default: () => []
    },

    /** 總計資料 */
    totalData: {
      type: Object as PropType<{
        [key: string]: number
      }>,
      required: false,
      default: () => {}
    }
  })

  const { moneyFormat } = useCommon()

  const genColumns = computed<(CustomColumn & Partial<{ subTotal: number }>)[]>(() => {
    if (!props.columns || !props.columns.length) {
      return []
    }

    const columnData: (CustomColumn & Partial<{ subTotal: number }>)[] = props.columns.slice(1)
    columnData.forEach((item) => {
      if (item.useSubTotalColumn && props.tableData && props.tableData.length) {
        const countValue = props.tableData.reduce((sum: number, obj: any) => {
          if (!obj[item.field]) {
            return 0
          }

          if (typeof obj[item.field] !== "number") {
            try {
              return NaN
            } catch (e: any) {
              console.warn(`${item.field} is not a number`)
            }
          }

          return sum + obj[item.field]
        }, 0)
        item.subTotal = parseFloat(countValue.toFixed(2))
      }
    })

    return columnData
  })

  const showSubTotal = computed(
    () =>
      genColumns.value.length &&
      genColumns.value.some((item) => item.useSubTotalColumn) &&
      props.tableData &&
      props.tableData.length
  )
  const showTotal = computed(() => genColumns.value.length && genColumns.value.some((item) => item.totalColumn))
</script>
