<template>
  <q-markup-table square>
    <thead class="bg-success">
      <tr>
        <th v-for="item in tableColumn">{{ item.label }}</th>
      </tr>
    </thead>
    <!-- disabled => 讓整行不能拉取 -->
    <VueDraggableNext class="drag-container" :list="tableData" tag="tbody" :disabled="disabledDrag" @end="onDragEnd">
      <tr v-for="item in tableData">
        <td>
          {{ item.id }}
          <!-- 事件判斷drag status -->
          <q-icon
            name="menu"
            class="drag-icon"
            @mouseenter="disabledDrag = false"
            @mouseleave="disabledDrag = true"
            @touchstart="disabledDrag = false"
            @touchend="disabledDrag = true"
          />
        </td>
        <td>{{ item.name }}</td>
        <td>
          {{ $t(FUND_METHOD_TYPE.I18nKeys[item.type as FUND_METHOD_TYPE.Enums]) }}
        </td>
        <td>{{ $t(CURRENCY_TYPE.I18nKeys[item.currency as CURRENCY_TYPE.Enums]) }}</td>
        <td>
          {{ $t(transferServiceType(item)) }}
        </td>
        <td>
          <span v-if="item.operational_status">{{ $t("table_header.active") }}</span>
          <span v-else>{{ $t("table_header.inactive") }}</span>
        </td>
        <td>
          <q-toggle v-model="item.display" color="green" @update:model-value="updateGatewayStatus($event, item.id)" />
        </td>
        <td>
          <div class="row">
            <q-btn flat fab-mini color="blue cursor-pointer" @click="onEdit(item)">
              {{ $t("btn.edit") }}
            </q-btn>
            <q-btn
              v-if="item.type === FUND_METHOD_TYPE.Enums.MoneyTransfer"
              flat
              fab-mini
              color="red"
              @click="onDelete(item)"
            >
              {{ $t("common.delete") }}
            </q-btn>
          </div>
        </td>
      </tr>
    </VueDraggableNext>
  </q-markup-table>
</template>

<script lang="ts" setup>
  import { ref, computed, defineEmits } from "vue"
  import { QTableProps } from "quasar"
  import { useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { VueDraggableNext } from "vue-draggable-next"
  import type * as Response from "@/api/response.type"
  import { FUND_METHOD_TYPE, SERVICE_TYPE, CURRENCY_TYPE } from "@/utils/constants"

  const props = defineProps({
    tableData: {
      type: Array<Response.GatewayItem>,
      required: true,
      default: () => []
    }
  })
  const emit = defineEmits(["update:gatewayStatue", "openDialog"])

  const router = useRouter()
  const { t } = useI18n()

  const disabledDrag = ref(true)
  const tableColumn = computed<QTableProps["columns"]>(() => {
    const column: QTableProps["columns"] = [
      {
        name: "id",
        label: "NO.",
        field: "id",
        sortable: false,
        align: "center"
      },
      {
        name: "name",
        label: t("table_header.payer_name"),
        field: "name",
        sortable: false,
        align: "center"
      },
      {
        name: "type",
        label: t("table_header.fund_method"),
        field: "type",
        sortable: false,
        align: "center"
      },
      {
        name: "currency",
        label: t("common.supported_currencies"),
        field: "currency",
        sortable: false,
        align: "center"
      },
      {
        name: "service",
        label: t("table_header.services"),
        field: "service",
        sortable: false,
        align: "center"
      },
      {
        name: "operational_status",
        label: t("table_header.operating_status"),
        field: "operational_status",
        sortable: false,
        align: "center"
      },
      {
        name: "display",
        label: t("edit_form.front_end_display"),
        field: "display",
        sortable: false,
        align: "center"
      },
      {
        name: "actions",
        label: t("table_header.action"),
        field: "actions",
        sortable: false,
        align: "center"
      }
    ]
    return column
  })

  const transferServiceType = (item: Response.GatewayItem) => {
    const { deposit, withdraw } = item
    if (deposit && withdraw) {
      return SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.DepositAndWithdrawalFlow]
    }
    if (deposit) {
      return SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.DepositFlow]
    }
    if (withdraw) {
      return SERVICE_TYPE.I18nKeys[SERVICE_TYPE.Enums.WithdrawalFlow]
    }
    return ""
  }

  const updateGatewayStatus = async (enable: boolean, id: number) => {
    emit("update:gatewayStatue", enable, id)
  }

  const onEdit = (row: Response.GatewayItem) => {
    router.push({
      name: "CashFlowListEdit",
      params: {
        id: row.id
      }
    })
  }

  const onDelete = (row: Response.GatewayItem) => {
    console.log("onDelete call api", row)
  }

  const onDragEnd = () => {
    console.log("onDragEnd call api", props.tableData)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/dragTable.scss";
</style>
