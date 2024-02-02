<template>
  <!-- 今日存款排行 -->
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

            <!-- 存款 -->
            <q-td key="deposit" :props="props">
              {{ moneyFormat(props.row.deposit) }}
            </q-td>

            <!-- 淨出入 -->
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

  interface IDatas {
    label: string
    list: {
      siteName: string
      deposit: number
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
      name: "deposit",
      label: t("table_header.deposit"),
      field: "deposit",
      sortable: false,
      align: "center"
    },
    {
      name: "winlose",
      label: t("table_header.net_deposit"),
      field: "winlose",
      sortable: false,
      align: "center"
    }
  ])

  onMounted(() => {})

  const router = useRouter()
  function onDetails() {
    router.push({
      name: "CashReport"
    })
  }
</script>
