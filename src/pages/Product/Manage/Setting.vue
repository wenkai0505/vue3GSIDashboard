<template>
  <OnlyTitle backLabelI18nKey="btn.settings" />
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
              <!-- NO. -->
              <q-td key="id" :props="props">
                <span v-if="props.row.is_sub !== false" class="q-mr-xs" style="cursor: pointer">{{
                  props.row.id
                }}</span>
                <span v-else>{{ props.row.id }}</span>
              </q-td>
              <!--產品-->
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini color="blue" @click="handleSetting">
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
  import { reactive, ref, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter, useRoute } from "vue-router"

  import { useSearch } from "@/hook/useSearch"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAdminAccount } from "@/api/adminAccount"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { useEnv } from "src/hook/useEnv"
  import OnlyTitle from "src/layouts/SubPage/OnlyTitle.vue"

  const { t } = useI18n()
  const $q = useQuasar()

  let { envData } = useEnv()
  const router = useRouter()
  const route = useRoute()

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
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useGameType: true,
    useGameProductAll: true,
    useKeyword: true
  })

  let { search, tableData, totalSize } = useSearch(getAdminAccount)

  let catchQueryForm: Request.GetAdminAccount

  async function onSubmit(queryForm: Request.GetAdminAccount) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  function handleSetting() {
    router.push({
      name: "ProductManageGameSetting",
      query: {
        game_type: 2
      }
    })
  }
</script>

<style style="scss" scoped></style>
