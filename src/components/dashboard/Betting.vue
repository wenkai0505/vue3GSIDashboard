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
            <q-td key="siteName" :props="props">
              {{ props.row.siteName }}
            </q-td>

            <!-- 投注金額 -->
            <q-td key="betting" :props="props">
              {{ moneyFormat(props.row.betting) }}
            </q-td>

            <!-- 盈虧 -->
            <q-td key="winlose" :props="props">
              {{ moneyFormat(props.row.winlose) }}
            </q-td>
          </q-tr>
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

  interface IDatas {
    label: string
    list: {
      siteName: string
      betting: number
      winlose: number
    }[]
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
      name: "siteName",
      label: t("table_header.site"),
      field: "siteName",
      sortable: false,
      align: "center"
    },
    {
      name: "betting",
      label: t("table_header.bet_amount"),
      field: "betting",
      sortable: false,
      align: "center"
    },
    {
      name: "winlose",
      label: t("table_header.winlose"),
      field: "winlose",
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
