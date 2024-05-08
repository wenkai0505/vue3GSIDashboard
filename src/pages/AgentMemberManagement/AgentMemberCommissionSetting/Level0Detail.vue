<template>
  <div class="q-pa-md">
    <SubPage :action-label-i18n-key="message" :custom-back-func="onBackTo" class="q-mb-md" />
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div v-if="false" class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="archive" />
          </q-btn>
        </div>

        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          table-header-class="bg-success"
          row-key="id"
          hide-no-data
        >
          <template #body="props">
            <q-tr v-if="tableData.length">
              <q-td key="account" :props="props">
                <span v-if="props.row.member_count > 0" class="text-blue cursor-pointer" @click="onAction(props.row)">{{
                  props.row.account
                }}</span>
                <span v-else>{{ props.row.account }}</span>
              </q-td>

              <q-td key="member_count" :props="props">
                {{ props.row.member_count }}
              </q-td>
              <q-td key="php" :props="props">
                {{ props.row.php }}
              </q-td>
              <q-td key="vnd" :props="props">
                {{ props.row.vnd }}
              </q-td>
              <q-td key="sgd" :props="props">
                {{ props.row.sgd }}
              </q-td>
            </q-tr>

            <!-- 查無資料 -->
            <q-tr v-else>
              <q-td colspan="99">
                <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
              </q-td>
            </q-tr>
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"
  import { getAgentMemberCommissionSettingListDetailFake } from "@/api/agentMemberManagements"
  import type { GetBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useCommon } from "@/hook/useCommon"
  import SubPage from "layouts/SubPage/Index.vue"

  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: false
  })

  const message = computed(() => {
    const { commission_name } = route.query
    return `${commission_name}`
  })

  const { moneyFormat } = useCommon()

  const { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(
    getAgentMemberCommissionSettingListDetailFake
  )

  async function onSubmit(queryForm: GetBetReportList) {
    queryForm.id = route.params.account_level0
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "account",
      label: t("table_header.account"),
      field: "account",
      sortable: false,
      align: "center"
    },
    {
      name: "member_count",
      label: t("table_header.number_of_subordinate_members"),
      field: "member_count",
      sortable: false,
      align: "center"
    },
    {
      name: "php",
      label: "PHP",
      field: "php",
      sortable: false,
      align: "center"
    },
    {
      name: "vnd",
      label: "VND",
      field: "vnd",
      sortable: false,
      align: "center"
    },
    {
      name: "sgd",
      label: "SGD",
      field: "sgd",
      sortable: false,
      align: "center"
    }
  ])

  function onExport() {
    console.log("onExport")
  }

  function onAction(row: any) {
    const { commission_name } = route.query
    router.push({
      name: "AgentMemberCommissionSettingSubordinateDetail",
      params: {
        account_level0: route.params.account_level0,
        id: row.id
      },
      query: {
        commission_name: commission_name,
        account: row.account
      }
    })
  }

  function onBackTo() {
    router.push({
      name: "AgentMemberCommissionSettingList"
    })
  }
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
  ::v-deep(.q-table__sort-icon) {
    opacity: 1;
  }
  ::v-deep(.custom-hide) {
    display: none;
  }
</style>
