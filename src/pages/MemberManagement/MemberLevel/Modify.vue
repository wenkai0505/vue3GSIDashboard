<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onBatchEdit">
            {{ $t("btn.batch_edit") }}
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
        >
          <template #body="props">
            <q-tr>
              <!-- 會員帳號 -->
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>

              <!-- 推薦人 -->
              <q-td key="recommender" :props="props">
                {{ props.row.recommender }}
              </q-td>

              <!-- 會員層級 -->
              <q-td key="member_level" :props="props"> VIP {{ props.row.member_level }} </q-td>

              <!-- 生日 -->
              <q-td key="birthday" :props="props">
                {{ props.row.birthday }}
              </q-td>

              <!-- 會員標籤 -->
              <q-td key="member_tag" :props="props">
                {{ props.row.member_tag }}
              </q-td>

              <!-- 啟/停用 -->
              <q-td key="member_status" :props="props">
                <q-toggle
                  v-model="props.row.member_status"
                  color="green"
                  disable
                  :false-value="0"
                  :true-value="1"
                  keep-color
                />
              </q-td>

              <!-- 調整層級 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit_level") }}</q-tooltip>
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

  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getMemberLevelModify } from "@/api/member"
  import type { GetMemberList } from "@/api/request.type"
  import type { MemberItem } from "@/api/response.type"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useStatus: true,
    useMemberTag: true,
    useMemberLevel: true,
    useRecommender: true,
    everyColumnsClass: "col-12 col-sm-6 col-md-6 col-lg-2"
  })

  let { search, tableData, totalSize } = useSearch(getMemberLevelModify)

  async function onSubmit(queryForm: GetMemberList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "recommender",
      label: t("table_header.recommender"),
      field: "recommender",
      sortable: false,
      align: "center"
    },
    {
      name: "member_level",
      label: t("table_header.member_level"),
      field: "member_level",
      sortable: false,
      align: "center"
    },
    {
      name: "birthday",
      label: t("table_header.birthday"),
      field: "birthday",
      sortable: false,
      align: "center"
    },
    {
      name: "member_tag",
      label: t("table_header.member_tag"),
      field: "member_tag",
      sortable: false,
      align: "center"
    },
    {
      name: "member_status",
      label: t("table_header.enable_or_disable"),
      field: "member_status",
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

  const { isOpen } = useDialog()
  const onAction = (row: MemberItem) => {
    console.log(row)
  }

  function onBatchEdit() {
    isOpen.value = true
  }
</script>
