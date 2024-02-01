<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start">
      <q-btn outline color="main-color" @click="onAdd">
        {{ $t("btn.add") }}
        <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
      </q-btn>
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
              <q-td key="master_agent_ID" :props="props">
                {{ props.row.master_agent_ID }}
              </q-td>
              <q-td key="master_agent_account" :props="props" @click="onAction(props.row)">
                <q-btn flat fab-mini color="blue">
                  {{ props.row.master_agent_account }}
                </q-btn>
              </q-td>
              <q-td key="master_agent_name" :props="props">
                {{ props.row.master_agent_name }}
              </q-td>
              <q-td key="contact" :props="props">
                {{ props.row.contact }}
              </q-td>
              <q-td key="created_on" :props="props">
                {{ genTimeFormat(props.row.created_on) }}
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
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="delete" color="grey">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
                </q-btn>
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

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useRouter } from "vue-router"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getGeneralAgencyManagementList } from "@/api/generalAgencyManagement"
  import type { GetGeneralAgencyManagementList } from "@/api/request.type"
  import type { generalAgencyManagementListItem } from "@/api/response.type"

  const { t } = useI18n()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useGeneralAgentAccount: true,
    useStatus: true,
    useAccountStatus: true,
    usePhone: true,
    useEmail: true,
    useMasterAgentName: true
  })

  let { search, tableData, totalSize } = useSearch(getGeneralAgencyManagementList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetGeneralAgencyManagementList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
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
  ])

  function onExport() {
    console.log("onExport")
  }
  const onAction = (row: generalAgencyManagementListItem) => {
    console.log(row)
    router.push({
      name: "GeneralAgencyManagementListEdit",
      params: {
        id: row.id
      }
    })
  }
  const onAdd = () => {
    router.push({
      name: "GeneralAgencyManagementListAdd"
    })
  }
</script>
