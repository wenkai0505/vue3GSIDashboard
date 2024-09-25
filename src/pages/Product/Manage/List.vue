<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="queryStore.gameTypeList"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!-- NO. -->
              <q-td key="id" :props="props">
                {{ props.row.value }}
              </q-td>
              <!--產品-->
              <q-td key="name" :props="props">
                {{ $t(GAME_TYPE.I18nKeys[props.row.value as GAME_TYPE.Enums]) }}
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn
                  flat
                  fab-mini
                  color="blue"
                  :to="{ name: 'ProductManageSetting', query: { game_type: props.row.value } }"
                >
                  {{ $t("btn.settings") }}
                </q-btn>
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
  import { reactive, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"
  import { useRouter } from "vue-router"
  import { useSearch } from "@/hook/useSearch"
  import { useQueryStore } from "src/stores/queryStore"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAdminAccount } from "@/api/adminAccount"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { GAME_TYPE } from "@/utils/constants"
  const { t } = useI18n()
  const router = useRouter()
  const queryStore = useQueryStore()
  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "name",
      label: t("table_header.name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.function"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const queryConfigs = reactive<IQueryConfig>({
    allowSameSubmit: true,
    usePagination: true,
    useGameType: true,
    useGameProductAll: true,
    useKeyword: true
  })

  // TODO: 可能要換API需要分頁
  let { search, tableData, totalSize } = useSearch(getAdminAccount)

  let catchQueryForm: Request.ProductManage

  async function onSubmit(queryForm: Request.ProductManage) {
    // TODO: handle各種參數查詢情況
    const { game_type, product_code, keyword } = queryForm
    if (queryForm.keyword) {
      // go game setting
      console.log("去第三層")
      router.push({
        name: "ProductManageGameSetting",
        query: {
          game_type,
          product_code,
          keyword
        }
      })
      return
    }

    if (queryForm.product_code) {
      // go setting
      console.log("去第二層")
      router.push({
        name: "ProductManageSetting",
        query: {
          game_type,
          code: product_code
        }
      })
      return
    }

    if (queryForm.game_type) {
      console.log("第一層查詢")
      // await search(queryForm)
    }
  }

  onMounted(() => {
    // await search(queryForm)
  })
</script>

<style style="scss" scoped></style>
