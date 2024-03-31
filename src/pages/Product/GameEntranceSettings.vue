<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start q-gutter-xs top_control_bar">
          <q-btn class="btn-purple q-ml-sm q-mt-sm" outline @click="batchSwitchSelected(true)">{{
            $t("btn.batch_open")
          }}</q-btn>
          <q-btn class="btn-purple q-ml-sm q-mt-sm" outline @click="batchSwitchSelected(false)">{{
            $t("btn.batch_close")
          }}</q-btn>
        </div>
        <q-table
          v-model:selected="selected"
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
          selection="multiple"
        >
          <template #body-cell-personnel_switch="props">
            <q-td :props="props">
              <q-toggle
                v-model="props.row.status"
                color="green"
                :false-value="0"
                :true-value="1"
                @update:model-value="updateGameStatus($event, props.row.id)"
              />
            </q-td>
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
  import { ref, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { CustomQTableProps, useQuasar } from "quasar"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getGameList, setGameStstus } from "@/api/game"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { useEnv } from "src/hook/useEnv"

  const $q = useQuasar()
  const { t } = useI18n()
  const selected = ref<Response.GetProductGameSetting>([])
  let { isAgentMode } = useEnv()

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true
    }
    if (isAgentMode) {
      baseConfig.useGameType = true
    }
    baseConfig.useGameCode = true
    baseConfig.useGameName = true
    baseConfig.useKeyword = true

    return baseConfig
  })

  const { search, tableData, totalSize } = useSearch(getGameList)

  let catchQueryForm: Request.GetGameList
  async function onSubmit(queryForm: Request.GetGameList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    // {
    //   name: "product_type",
    //   label: t("table_header.product_type"),
    //   field: "product_type",
    //   sortable: false,
    //   align: "center"
    // },
    {
      name: "name",
      label: t("table_header.product"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "code",
      label: t("table_header.game_code"),
      field: "code",
      sortable: false,
      align: "center"
    },
    // TODO: 找pm、後端
    // {
    //   name: "chinese_simplified",
    //   label: t("table_header.chinese_simplified"),
    //   field: "chinese_simplified",
    //   sortable: false,
    //   align: "center"
    // },
    // {
    //   name: "chinese_traditional",
    //   label: t("table_header.chinese_traditional"),
    //   field: "chinese_traditional",
    //   sortable: false,
    //   align: "center"
    // },
    // {
    //   name: "english",
    //   label: t("table_header.english"),
    //   field: "english",
    //   sortable: false,
    //   align: "center"
    // },
    {
      name: "personnel_switch",
      label: t("table_header.personnel_switch"),
      field: "personnel_switch",
      sortable: false,
      align: "center"
    }
  ])

  const updateGameStatus = async (value: number, id: number) => {
    const payload: Request.SetGameStatus = {
      id,
      status: value === 1 ? true : false
    }
    $q.loading.show()
    try {
      const { code, msg } = await setGameStstus(payload)
      if (code === 0) {
        $q.notify({
          color: "green",
          message: t("message.edit_success"),
          position: "top",
          timeout: 1000
        })
      } else {
        onSubmit(catchQueryForm)
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
      }
    } catch (error) {
      $q.loading.hide()
    }

    $q.loading.hide()
  }

  function batchSwitchSelected(status: boolean) {
    const tasks: Promise<any>[] = []

    $q.loading.show()
    selected.value.forEach((e) => {
      const payload: Request.SetGameStatus = {
        id: e.id,
        status
      }
      tasks.push(setGameStstus(payload))
    })
    Promise.all(tasks)
      .then(async (result) => {
        console.log("result", result)
        const allApiSuccess = result.filter((e) => e.code !== 0)
        if (allApiSuccess.length) {
          $q.notify({
            color: "green",
            message: t("message.edit_success"),
            position: "top",
            timeout: 1000
          })
        } else {
          allApiSuccess.forEach((e) => {
            $q.notify({
              type: "negative",
              message: e.msg,
              position: "top",
              timeout: 1000
            })
          })
          onSubmit(catchQueryForm)
        }
        $q.loading.hide()
      })
      .catch((e: any) => {
        console.log("err", e)
        $q.loading.hide()
      })
  }
</script>
<style>
  .top_control_bar .q-checkbox__inner--truthy {
    color: #6e39cb;
  }
</style>
