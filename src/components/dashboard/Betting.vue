<template>
  <!-- 今日投注排行 -->
  <q-card>
    <q-card-section class="q-pb-none">
      <div class="text-h5 text-grey-8 text-bold row">
        {{ datas && datas.label ? $t(datas.label) : $t("common.unknow") }}
        <q-space />
        <q-btn outline color="success" @click="onDetails()">
          {{ $t("btn.view_details") }}
          <q-icon class="q-ml-sm" size="xs" name="add" />
        </q-btn>
      </div>
    </q-card-section>

    <q-card-section class="q-pa-md">
      <q-table
        flat
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="datas.list"
        :columns="tableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <!-- 站點 -->
            <q-td key="agent_title" :props="props">
              {{ props.row.agent_title }}
            </q-td>

            <!-- 投注金額 -->
            <q-td key="valid_bet_amount" :props="props">
              {{ moneyFormat(props.row.valid_bet_amount) }}
            </q-td>

            <!-- 盈虧 -->
            <q-td key="profit" :props="props">
              {{ moneyFormat(props.row.profit) }}
            </q-td>
          </q-tr>
        </template>

        <!-- 查無資料 -->
        <template #no-data>
          <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { PropType, defineProps, reactive, computed, onMounted } from "vue"
  import { CustomQTableProps, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRouter } from "vue-router"
  import { useCommon } from "@/hook/useCommon"
  import { useEnv, ENV_MODE_ENUM } from "src/hook/useEnv"
  import * as Response from "@/api/response.type"

  interface IDatas {
    label: string
    list: Response.BetRankItem[]
  }

  const { moneyFormat } = useCommon()
  const { t } = useI18n()

  const props = defineProps({
    datas: {
      type: Object as PropType<IDatas>,
      required: false,
      default: () => {
        return {
          label: "",
          list: []
        }
      }
    }
  })

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "agent_title",
      label: t("table_header.site"),
      field: "agent_title",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bet_amount",
      label: t("table_header.bet_amount"),
      field: "valid_bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "profit",
      label: t("table_header.winlose"),
      field: "profit",
      sortable: false,
      align: "center"
    }
  ])

  onMounted(() => {})

  const { envData } = useEnv()
  const envMode = computed(() => envData().VITE_APP_MODE)

  const router = useRouter()
  function onDetails() {
    let currentRouterName = "MasterAgentBetReport"

    switch (envMode.value) {
      case ENV_MODE_ENUM.ADMIN:
        currentRouterName = "MasterAgentBetReport"
        break
      case ENV_MODE_ENUM.GENERAL_AGENT:
        currentRouterName = "AgentBetReport"
        break
    }

    router.push({
      name: currentRouterName
    })
  }
</script>
