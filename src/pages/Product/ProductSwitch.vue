<template>
  <div class="q-pa-md">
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
              <!--id-->
              <q-td key="id" :props="props">
                {{ props.row.id }}
              </q-td>
              <!--產品類型-->
              <q-td key="provider_id" :props="props">
                {{ props.row.provider_id }}
              </q-td>
              <!--產品 -->
              <q-td key="game_type" :props="props">
                {{ props.row.game_type }}
              </q-td>
              <!--啟用代理-->
              <q-td key="quote_count" :props="props">
                {{ props.row.quote_count }}
              </q-td>
              <!--入口開關 -->
              <q-td key="status" :props="props">
                <q-toggle
                  v-model="props.row.status"
                  color="green"
                  disable
                  :false-value="0"
                  :true-value="1"
                  keep-color
                />
              </q-td>
              <!-- 集成開關 -->
              <q-td key="route_switch" :props="props">
                <q-toggle
                  v-model="props.row.route_switch"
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
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getProductSwitch } from "@/api/product"
  import type { GetProductSwitch } from "@/api/request.type"
  import { useEnv, ENV_MODE_ENUM } from "src/hook/useEnv"

  const { t } = useI18n()

  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useKeyword: true,
    useProductType: true,
    useProduct: true
  })

  const { search, tableData, totalSize } = useSearch(getProductSwitch)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetProductSwitch) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => {
    let result: QTableProps["columns"] = [
      {
        name: "id",
        label: t("table_header.id"),
        field: "id",
        sortable: false,
        align: "center"
      },
      {
        name: "provider_id",
        label: t("table_header.product_type"),
        field: "provider_id",
        sortable: false,
        align: "center"
      },
      {
        name: "game_type",
        label: t("table_header.product"),
        field: "game_type",
        sortable: false,
        align: "center"
      }
    ]
    let dynamicColumn: QTableProps["columns"] = []
    if (appMode === ENV_MODE_ENUM.ADMIN) {
      dynamicColumn = [
        {
          name: "quote_count",
          label: t("table_header.activated_quantity"),
          field: "quote_count",
          sortable: false,
          align: "center"
        },
        {
          name: "status",
          label: t("table_header.personnel_switch"),
          field: "status",
          sortable: false,
          align: "center"
        },
        {
          name: "route_switch",
          label: t("table_header.route_switch"),
          field: "route_switch",
          sortable: false,
          align: "center"
        }
      ]
    }
    if (appMode === ENV_MODE_ENUM.GENERAL_AGENT) {
      dynamicColumn = [
        {
          name: "activated_quantity",
          label: t("table_header.activated_quantity"),
          field: "activated_quantity",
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
    }
    if (appMode === ENV_MODE_ENUM.AGENT) {
      dynamicColumn = [
        {
          name: "personnel_switch",
          label: t("table_header.personnel_switch"),
          field: "personnel_switch",
          sortable: false,
          align: "center"
        }
      ]
    }

    result = result.concat(dynamicColumn)
    return result
  })
  // let tableColumn: QTableProps["columns"] = [
  //   {
  //     name: "id",
  //     label: t("table_header.id"),
  //     field: "id",
  //     sortable: false,
  //     align: "center"
  //   },
  //   {
  //     name: "product_type",
  //     label: t("table_header.product_type"),
  //     field: "product_type",
  //     sortable: false,
  //     align: "center"
  //   },
  //   {
  //     name: "product",
  //     label: t("table_header.product"),
  //     field: "product",
  //     sortable: false,
  //     align: "center"
  //   },
  //   {
  //     name: "activated_quantity",
  //     label: t("table_header.activated_quantity"),
  //     field: "activated_quantity",
  //     sortable: false,
  //     align: "center"
  //   },
  //   {
  //     name: "personnel_switch",
  //     label: t("table_header.personnel_switch"),
  //     field: "personnel_switch",
  //     sortable: false,
  //     align: "center"
  //   }
  //   // {
  //   //   name: "route_switch",
  //   //   label: t("table_header.route_switch"),
  //   //   field: "route_switch",
  //   //   sortable: false,
  //   //   align: "center"
  //   // }
  // ]
  //判斷不同appMode哪些欄位顯示跟隱藏
  /*if (appMode != "admin") {
    queryConfigs.useStatus = false
    queryConfigs.useDatePicker = false
    tableColumn = tableColumn.filter((item) => item.name !== "enable_or_disable" && item.name !== "display_target")
  }*/
</script>
