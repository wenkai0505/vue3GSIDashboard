<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start" style="height: 30px"></div>
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-end q-gutter-xs top_control_bar">
          <q-checkbox v-model="selectAll" :label="$t('btn.select_all')" />
          <q-btn class="btn-purple q-ml-sm q-mt-sm" outline>{{ $t("btn.batch_open") }}</q-btn>
          <q-btn class="btn-purple q-ml-sm q-mt-sm" outline>{{ $t("btn.batch_close") }}</q-btn>
        </div>
        <q-table
          v-model:selected="selected"
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
          selection="multiple"
        >
          <template #body-cell-personnel_switch="props">
            <q-td :props="props">
              <q-toggle
                v-model="props.row.personnel_switch"
                color="green"
                :false-value="0"
                :true-value="1"
                keep-color
              />
            </q-td>
          </template>

          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getProductGameSetting } from "@/api/product"
  import type { GetProductGameSetting } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"

  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()
  const selectAll = ref(false)
  const selected = ref([])
  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useKeyword: true,
    useProductType: true,
    useProduct: true,
    useGameName: true
  })

  const { search, tableData, totalSize } = useSearch(getProductGameSetting)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetProductGameSetting) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "product_type",
      label: t("table_header.product_type"),
      field: "product_type",
      sortable: false,
      align: "center"
    },
    {
      name: "product",
      label: t("table_header.product"),
      field: "product",
      sortable: false,
      align: "center"
    },
    {
      name: "game_code",
      label: t("table_header.game_code"),
      field: "game_code",
      sortable: false,
      align: "center"
    },
    {
      name: "chinese_simplified",
      label: t("table_header.chinese_simplified"),
      field: "chinese_simplified",
      sortable: false,
      align: "center"
    },
    {
      name: "chinese_traditional",
      label: t("table_header.chinese_traditional"),
      field: "chinese_traditional",
      sortable: false,
      align: "center"
    },
    {
      name: "english",
      label: t("table_header.english"),
      field: "english",
      sortable: false,
      align: "center"
    },
    {
      name: "personnel_switch",
      label: t("table_header.personnel_switch"),
      field: "personnel_switch",
      sortable: false,
      align: "center"
    }
  ])

  //判斷不同appMode哪些欄位顯示跟隱藏
  /*if (appMode != "admin") {
    queryConfigs.useStatus = false
    queryConfigs.useDatePicker = false
    tableColumn = tableColumn.filter((item) => item.name !== "enable_or_disable" && item.name !== "display_target")
  }*/
  function handleOpenDialog() {
    console.log("handleOpenDialog")
    isOpen.value = true
  }
</script>
<style>
  .top_control_bar .q-checkbox__inner--truthy {
    color: #6e39cb;
  }
</style>
