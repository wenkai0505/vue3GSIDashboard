<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onAdd">
            {{ $t("btn.add") }}
            <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
          </q-btn>
        </div>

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
                {{ props.row.id }}
              </q-td>

              <!-- 標籤類型 -->
              <q-td key="member_tag_type" :props="props">
                {{ $t(MEMBER_TAG_TYPE.I18nKeys[props.row.member_tag_type] || "common.unknow") }}
              </q-td>

              <!-- 標籤名稱 -->
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>

              <!-- 啟/停用 -->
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

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="delete" color="grey" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
                </q-btn>
              </q-td>

              <!-- 備註 -->
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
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
  import { useRouter } from "vue-router"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { MEMBER_TAG_TYPE } from "@/utils/constants"
  import { getMemberTagList } from "@/api/member"
  import type { GetMemberTagList } from "@/api/request.type"
  import type { MemberTagItem } from "@/api/response.type"

  const { t } = useI18n()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberTagType: true,
    useEnableStatus: true,
    useName: true
  })

  const { search, tableData, totalSize } = useSearch(getMemberTagList)
  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberTagList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "member_tag_type",
      label: t("table_header.tag_type"),
      field: "member_tag_type",
      sortable: false,
      align: "center"
    },
    {
      name: "name",
      label: t("table_header.tag_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.status"),
      field: "status",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.function"),
      field: "actions",
      sortable: false,
      align: "center"
    },
    {
      name: "remark",
      label: t("table_header.remark"),
      field: "remark",
      sortable: false,
      align: "center"
    }
  ])

  function onAdd() {
    router.push({
      name: "MemberTagListAdd"
    })
  }

  function onAction(row: MemberTagItem) {
    router.push({
      name: "MemberTagListEdit",
      params: {
        id: row.id
      }
    })
  }
</script>
