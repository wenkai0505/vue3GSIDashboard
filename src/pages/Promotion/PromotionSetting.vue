<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start q-gutter-xs">
      <q-btn color="secondary" @click="onExport">{{ $t("btn.add") }}</q-btn>
    </div>
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          table-header-class="bg-success"
          row-key="id"
        >
          <template #body="props">
            <q-tr>
              <!-- TODO:調整 -->
              <q-td key="master_agent_account" :props="props">
                {{ props.row.event_name }}
              </q-td>
              <q-td key="master_agent_name" :props="props">
                {{ props.row.event_type }}
              </q-td>
              <q-td key="contact" :props="props">
                {{ props.row.distribution_type }}
              </q-td>
              <q-td key="created_on" :props="props">
                {{ genTimeFormat(props.row.event_start, "yyyy-MM-dd") }} -
                {{ genTimeFormat(props.row.event_end, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="master_agent_ID" :props="props">
                {{ props.row.currency.join("、") }}
              </q-td>
              <q-td key="active" :props="props">
                <q-toggle v-model="props.row.active" color="green" />
              </q-td>
              <q-td key="status" :props="props">
                <q-btn v-if="props.row.active == 1" color="primary" :label="t('common.un_frozen')" size="12px" />
                <q-btn v-else size="12px" color="grey" glossy :label="t('common.un_frozen')" />
              </q-td>
              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("btn.edit") }}</q-btn>
                <q-btn color="red" @click="onTagSetting">{{ $t("common.delete") }}</q-btn>
              </q-td>
            </q-tr>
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

  import { SORT_BY } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getPromotionList } from "@/api/generalPromotion"
  import type { GetPromotionList } from "@/api/request.type"
  import type { generalPromotionListItem } from "@/api/response.type"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useCurrency: true,
    useStatus: true,
    useEventName: true,
    useEventType: true,
    useDistributionType: true,
    customDateTimeLabelI18nKey: "query_params.event_time"
  })

  let { search, tableData, totalSize } = useSearch(getPromotionList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetPromotionList) {
    await search(queryForm)
  }

  // TODO: 調整顯示名稱、參數
  const tableColumn: QTableProps["columns"] = [
    {
      name: "master_agent_ID",
      label: t("table_header.master_agent_ID"),
      field: "master_agent_ID",
      sortable: false,
      align: "center"
    },
    {
      name: "master_agent_account",
      label: t("table_header.master_agent_account"),
      field: "master_agent_account",
      sortable: false,
      align: "center"
    },
    {
      name: "master_agent_name",
      label: t("table_header.master_agent_name"),
      field: "master_agent_name",
      sortable: false,
      align: "center"
    },
    {
      name: "contact",
      label: t("table_header.contact"),
      field: "contact",
      sortable: false,
      align: "center"
    },
    {
      name: "created_on",
      label: t("table_header.created_on"),
      field: "created_on",
      sortable: false,
      align: "center"
    },
    {
      name: "active",
      label: t("table_header.active"),
      field: "active",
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
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ]

  const { isOpen } = useDialog()
  const onAction = (row: generalPromotionListItem) => {
    console.log(row)
  }

  function onExport() {
    console.log("onExport")
  }
  function onTagSetting() {
    isOpen.value = true
  }
</script>
