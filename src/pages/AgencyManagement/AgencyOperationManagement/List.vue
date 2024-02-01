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
              <q-td key="agent_ID" :props="props"> {{ props.row.agent_ID }}</q-td>
              <q-td key="agent_account" :props="props">
                <q-btn flat fab-mini color="blue" @click="onAction(props.row)">
                  {{ props.row.agent_account }}
                </q-btn>
              </q-td>
              <q-td key="agent_name" :props="props">
                {{ props.row.agent_name }}
              </q-td>
              <q-td key="contact_person" :props="props">
                {{ props.row.contact_person }}
              </q-td>
              <q-td key="created_on" :props="props">
                {{ props.row.created_on }}
              </q-td>
              <!-- <q-td key="frontend_URL" :props="props">
                <q-btn flat fab-mini color="blue">
                  {{ props.row.frontend_URL }}
                </q-btn>
              </q-td> -->
              <q-td key="site_operation" :props="props">
                <q-toggle v-model="props.row.site_operation" color="green" />
              </q-td>
              <q-td key="status" :props="props">
                <q-toggle v-model="props.row.status" color="green" />
              </q-td>
              <q-td key="enable_or_disable" :props="props">
                <q-toggle v-model="props.row.enable_or_disable" color="green" />
              </q-td>
              <q-td key="account_status" :props="props">
                <q-btn
                  v-if="props.row.account_status == 0"
                  color="primary"
                  :label="$t('common.un_frozen')"
                  size="12px"
                />
                <q-btn v-else size="12px" color="grey" glossy :label="$t('common.un_frozen')" />
              </q-td>
              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn v-if="props.row.verify_binding" flat fab-mini color="red">
                  {{ $t("common.unbind") }}
                </q-btn>
                <q-btn v-else flat fab-mini color="blue">
                  {{ $t("common.verify_binding") }}
                </q-btn>
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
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

  import { SORT_BY } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { useRouter } from "vue-router"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAgencyManagementList } from "@/api/agencyManagement"
  import type { GetAgencyManagementList } from "@/api/request.type"
  import type { agencyManagementListItem } from "@/api/response.type"

  const { t } = useI18n()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useStatus: true,
    useAccountStatus: true,
    usePhone: true,
    useEmail: true,
    useSiteOperation: true,
    useAgent: true,
    useAgentName: true
  })

  let { search, tableData, totalSize } = useSearch(getAgencyManagementList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetAgencyManagementList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "agent_ID",
      label: t("table_header.agent_ID"),
      field: "agent_ID",
      sortable: false,
      align: "center"
    },
    {
      name: "agent_account",
      label: t("table_header.agent_account"),
      field: "agent_account",
      sortable: false,
      align: "center"
    },
    {
      name: "agent_name",
      label: t("table_header.agent_name"),
      field: "agent_name",
      sortable: false,
      align: "center"
    },
    {
      name: "contact_person",
      label: t("common.contact_person"),
      field: "contact_person",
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
    // {
    //   name: "frontend_URL",
    //   label: t("table_header.frontend_URL"),
    //   field: "frontend_URL",
    //   sortable: false,
    //   align: "center"
    // },
    {
      name: "site_operation",
      label: t("table_header.site_operation"),
      field: "site_operation",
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
      name: "account_status",
      label: t("table_header.account_status"),
      field: "account_status",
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

  function onAdd() {
    router.push({
      name: "AgencyOperationManagementListAdd"
    })
  }

  const onAction = (row) => {
    router.push({
      name: "AgencyOperationManagementListEdit",
      params: {
        id: row.id
      }
    })
  }
</script>
