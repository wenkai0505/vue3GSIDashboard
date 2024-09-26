<template>
  <div class="q-pa-md">
    <query :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableList"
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
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"
  import { useRoute, useRouter } from "vue-router"
  import { useQueryStore } from "src/stores/queryStore"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import type * as Request from "@/api/request.type"
  import { GAME_TYPE } from "@/utils/constants"

  const { t } = useI18n()
  const router = useRouter()
  const route = useRoute()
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

  const tableList = computed(() => {
    if (route.query.game_type) {
      const gameType = parseInt(route.query.game_type as string)
      return queryStore.gameTypeList.filter((e) => e.value === gameType)
    }
    return queryStore.gameTypeList
  })

  const queryConfigs = reactive<IQueryConfig>({
    allowSameSubmit: true,
    useGameType: true,
    useGameProductAll: true,
    useKeyword: true
  })

  async function onSubmit(queryForm: Request.ProductManage) {
    const { game_type, product_code, keyword } = queryForm
    if (queryForm.keyword) {
      router.push({
        name: "ProductManageGameSetting",
        query: {
          game_type,
          product_code,
          name: keyword
        }
      })
      return
    }

    if (queryForm.product_code) {
      router.push({
        name: "ProductManageSetting",
        query: {
          game_type,
          code: product_code
        }
      })
      return
    }
  }
</script>

<style style="scss" scoped></style>
