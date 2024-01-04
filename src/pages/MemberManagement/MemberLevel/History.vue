<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template v-slot:mainContent>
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
              <!-- 異動日期 -->
              <q-td key="modify_date" :props="props">
                {{ genTimeFormat(props.row.modify_date, "yyyy-MM-dd HH:mm") }}
              </q-td>

              <!-- 操作人 -->
              <q-td key="operator" :props="props">
                {{ props.row.operator }}
              </q-td>

              <!-- 會員層級 -->
              <q-td key="member_level" :props="props">
                {{ props.row.member_level }}
              </q-td>

              <!-- 異動方式 -->
              <q-td key="modify_type" :props="props">
                {{ $t(MEMBER_LEVEL_MODIFY_TYPE.I18nKeys[props.row.member_level] || "common.unknow") }}
              </q-td>

              <!-- 生日 -->
              <q-td key="modify_reason" :props="props">
                {{ props.row.modify_reason }}
              </q-td>

              <!-- 異動明細 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="report" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.modify_detail") }}</q-tooltip>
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
  import { reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { useCommon } from "@/hook/useCommon"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { MEMBER_LEVEL_MODIFY_TYPE } from "@/utils/constants"
  import { getMemberLevelHistory } from "@/api/member"
  import type { GetMemberLevelHistory } from "@/api/request.type"
  import type { MemberLevelModifyItem } from "@/api/response.type"

  const { t } = useI18n()
  const { genTimeFormat } = useCommon()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useMemberLevel: true,
    useDatePicker: true,
    everyColumnsClass: "col-12 col-sm-6 col-md-6 col-lg-2",
    customDateTimeLabelI18nKey: "common.modify_date"
  })

  let { search, tableData, totalSize } = useSearch(getMemberLevelHistory)

  async function onSubmit(queryForm: GetMemberLevelHistory) {
    await search(queryForm)
  }

  const tableColumn: QTableProps["columns"] = [
    {
      name: "modify_date",
      label: t("table_header.modify_date"),
      field: "modify_date",
      sortable: false,
      align: "center"
    },
    {
      name: "operator",
      label: t("table_header.operator"),
      field: "operator",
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
      name: "modify_type",
      label: t("table_header.modify_type"),
      field: "modify_type",
      sortable: false,
      align: "center"
    },
    {
      name: "modify_reason",
      label: t("table_header.modify_reason"),
      field: "modify_reason",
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
  ]

  const { isOpen } = useDialog()
  const onAction = (row: MemberLevelModifyItem) => {
    console.log(row)
  }
</script>
