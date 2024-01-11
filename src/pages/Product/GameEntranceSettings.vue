<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start" style="height: 30px"></div>
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!--產品類型-->
              <q-td key="product_type" :props="props">
                {{ props.row.product_type }}
              </q-td>
              <!--產品 -->
              <q-td key="product" :props="props">
                {{ props.row.product }}
              </q-td>
              <!--遊戲代碼 -->
              <q-td key="game_code" :props="props">
                {{ props.row.game_code }}
              </q-td>
              <!--簡體-->
              <q-td key="chinese_simplified" :props="props">
                {{ props.row.chinese_simplified }}
              </q-td>
              <!--繁體-->
              <q-td key="chinese_traditional" :props="props">
                {{ props.row.chinese_traditional }}
              </q-td>
              <!--英語-->
              <q-td key="english" :props="props">
                {{ props.row.english }}
              </q-td>
              <!--入口開關 -->
              <q-td key="personnel_switch" :props="props">
                <q-toggle
                  v-model="props.row.personnel_switch"
                  color="green"
                  disable
                  :false-value="0"
                  :true-value="1"
                  keep-color
                />
              </q-td>
            </q-tr>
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
  import { reactive } from "vue"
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

  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    usekeyWord: true,
    useProductType: true,
    useProduct: true,
    useGameName: true
  })

  let { search, tableData, totalSize } = useSearch(getProductGameSetting)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetProductGameSetting) {
    await search(queryForm)
  }

  let tableColumn: QTableProps["columns"] = [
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
  ]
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

  function onDownload(row: GetAdminAccount) {
    console.log(row)
  }
  function onAction(item: GetAdminAccount) {
    console.log(item)
  }
  function onAdd() {
    isOpen.value = true
  }
</script>
