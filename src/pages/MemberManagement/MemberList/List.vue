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
              <!-- 會員帳號 -->
              <q-td key="account" :props="props">
                {{ props.row.account }}
              </q-td>

              <!-- 推薦人 -->
              <q-td key="recommender" :props="props">
                {{ props.row.recommender }}
              </q-td>

              <!-- 最後登入 -->
              <q-td key="last_login_time" :props="props">
                {{ genTimeFormat(props.row.last_login_time) }}
              </q-td>

              <!-- 註冊時間 -->
              <q-td key="registration_time" :props="props">
                {{ genTimeFormat(props.row.registration_time) }}
              </q-td>

              <!-- 會員層級 -->
              <q-td key="member_level" :props="props"> VIP {{ props.row.member_level }} </q-td>

              <!-- 會員標籤 -->
              <q-td key="member_tag" :props="props">
                {{ props.row.member_tag }}
              </q-td>

              <!-- 啟/停用 -->
              <q-td key="enable_or_disable" :props="props">
                <q-toggle
                  v-model="props.row.enable_or_disable"
                  color="green"
                  disable
                  :false-value="0"
                  :true-value="1"
                  keep-color
                />
              </q-td>

              <!-- 帳號凍結 -->
              <q-td key="account_frozen" :props="props">
                <template v-if="props.row.account_frozen">
                  <q-btn flat text :ripple="false" color="red" :label="$t('common.frozen')" />
                </template>
                <template v-else>
                  <q-btn flat text :ripple="false" color="green" :label="$t('common.un_frozen')" />
                </template>
              </q-td>

              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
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
  import { useRouter } from "vue-router"

  import { SORT_BY } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getMemberList } from "@/api/member"
  import type { GetMemberList } from "@/api/request.type"
  import type { MemberItem } from "@/api/response.type"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useStatus: true,
    useMemberFrozenStatus: true,
    useMemberTag: true,
    useRecommender: true,
    useEmail: true,
    useReset: true
  })

  const { search, tableData, totalSize } = useSearch(getMemberList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "account",
      label: t("table_header.member_account"),
      field: "account",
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
      name: "last_login_time",
      label: t("table_header.last_login_time"),
      field: "last_login_time",
      sortable: false,
      align: "center"
    },
    {
      name: "registration_time",
      label: t("table_header.registration_time"),
      field: "registration_time",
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
      name: "member_tag",
      label: t("table_header.member_tag"),
      field: "member_tag",
      sortable: false,
      align: "center"
    },
    {
      name: "enable_or_disable",
      label: t("table_header.enable_or_disable"),
      field: "enable_or_disable",
      sortable: false,
      align: "center"
    },
    {
      name: "account_frozen",
      label: t("table_header.account_frozen"),
      field: "account_frozen",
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
  const router = useRouter()
  const onAction = (row: MemberItem) => {
    router.push({
      name: "MemberListEdit",
      params: {
        id: row.id
      }
    })
  }

  function onAdd() {
    router.push({
      name: "AddMemberSetting"
    })
  }
</script>
