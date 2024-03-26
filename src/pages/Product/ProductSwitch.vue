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
                {{ $t(GAME_TYPE.I18nKeys[props.row.game_type as GAME_TYPE.Enums]) }}
              </q-td>
              <!--產品 -->
              <q-td key="game_type" :props="props">
                {{ $t(GAME_CODE.I18nKeys[props.row.code as GAME_CODE.Enums]) }}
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
                  :false-value="0"
                  :true-value="1"
                  keep-color
                  @update:model-value="updateProductStatus($event, props.row.id)"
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
  import { QTableProps, useQuasar } from "quasar"
  import { useSearch } from "@/hook/useSearch"
  import { useEnv, ENV_MODE_ENUM } from "src/hook/useEnv"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getProductList, setProductStstus } from "@/api/product"
  import type * as Request from "@/api/request.type"
  import { GAME_TYPE } from "@/utils/constants"
  import { GAME_CODE } from "@/utils/constants"

  const { t } = useI18n()
  const $q = useQuasar()

  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useGameType: true,
    useGameCode: true,
    useKeyword: true
  })

  const { search, tableData, totalSize } = useSearch(getProductList)

  let catchQueryForm: Request.GetProductList
  async function onSubmit(queryForm: Request.GetProductList) {
    catchQueryForm = queryForm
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
        }
        // TODO: api沒有先隱藏
        // {
        //   name: "route_switch",
        //   label: t("table_header.route_switch"),
        //   field: "route_switch",
        //   sortable: false,
        //   align: "center"
        // }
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

  const updateProductStatus = async (value: number, product_id: number) => {
    const payload: Request.SetProductStatus = {
      product_id,
      status: value === 1 ? true : false
    }
    $q.loading.show()
    try {
      const { code, msg } = await setProductStstus(payload)
      if (code === 0) {
        $q.notify({
          color: "green",
          message: t("message.edit_success"),
          position: "top",
          timeout: 1000
        })
      } else {
        onSubmit(catchQueryForm)
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
      }
    } catch (error) {
      $q.loading.hide()
    }

    $q.loading.hide()
  }
</script>
