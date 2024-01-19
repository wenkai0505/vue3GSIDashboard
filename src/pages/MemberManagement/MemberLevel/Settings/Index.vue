<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start">
      <q-btn outline color="main-color" @click="onAdd">
        {{ $t("btn.add_level") }}
        <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
      </q-btn>
    </div>
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="tableData"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #header="props">
        <q-tr :props="props">
          <q-th rowspan="2">{{ $t("table_header.level_name") }}</q-th>
          <q-th colspan="2">晉級條件</q-th>
          <q-th colspan="2">晉級優惠</q-th>
          <q-th colspan="2">每日取款限制</q-th>
          <q-th rowspan="2">備註</q-th>
          <q-th rowspan="2">功能</q-th>
        </q-tr>
        <q-tr>
          <q-th>有效投注</q-th>
          <q-th>存款金額</q-th>
          <q-th>晉級禮金</q-th>
          <q-th>生日禮金</q-th>
          <q-th>取款限額</q-th>
          <q-th>取款次數</q-th>
        </q-tr>
      </template>
      <template #body="props">
        <q-tr :props="props">
          <!-- 層級名稱 -->
          <q-td>{{ props.row.level_name }}</q-td>

          <!-- 有效投注 -->
          <q-td>{{
            checkForbiddenType(props.row, [MEMBER_LEVEL.Enums.Initial, MEMBER_LEVEL.Enums.Black])
              ? moneyFormat(props.row.validate_bet)
              : "-"
          }}</q-td>

          <!-- 存款金額 -->
          <q-td>{{
            checkForbiddenType(props.row, [MEMBER_LEVEL.Enums.Initial, MEMBER_LEVEL.Enums.Black])
              ? moneyFormat(props.row.deposit_amount)
              : "-"
          }}</q-td>

          <!-- 晉級禮金 -->
          <q-td>{{ moneyFormat(props.row.level_up_reward) }}</q-td>

          <!-- 生日禮金 -->
          <q-td>{{ moneyFormat(props.row.birthday_reward) }}</q-td>

          <!-- 取款限額 -->
          <q-td>{{
            checkForbiddenType(props.row, [MEMBER_LEVEL.Enums.Black])
              ? `${moneyFormat(props.row.withdraw_limit_min)} - ${moneyFormat(props.row.withdraw_limit_max)}`
              : 0
          }}</q-td>

          <!-- 取款次數 -->
          <q-td>{{ moneyFormat(props.row.withdraw_count) }}</q-td>

          <!-- 備註 -->
          <q-td>{{ props.row.remark }}</q-td>

          <!-- 功能 -->
          <q-td>
            <!-- 允許編輯 -->
            <template v-if="checkForbiddenType(props.row, [MEMBER_LEVEL.Enums.Initial])">
              <q-btn flat fab-mini icon="settings" color="secondary" @click="onEdit(props.row)">
                <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
              </q-btn>
            </template>

            <!-- 不允許編輯 -->
            <template v-else>
              <q-btn flat fab-mini icon="settings" color="secondary" disabled />
            </template>

            <!-- 刪除 -->
            <q-btn flat fab-mini icon="delete" color="grey" @click="onDelete(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
            </q-btn>
          </q-td>
        </q-tr>
      </template>
      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
  </div>
</template>

<script lang="ts" setup>
  import { onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRouter } from "vue-router"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { MEMBER_LEVEL } from "@/utils/constants"
  import { getMemberLevelSettings } from "@/api/member"

  import { MemberLevelSettings } from "@/api/response.type"

  const { t } = useI18n()
  const { moneyFormat } = useCommon()
  const router = useRouter()

  const { search, tableData, totalSize } = useSearch(getMemberLevelSettings)

  onMounted(async () => {
    console.log("on settings")
    await search()
  })

  /**
   * 檢查該層級的類型
   * @param item 個別 item
   * @param forbiddenTypeLits 欲禁用的層級類型
   */
  function checkForbiddenType(item: MemberLevelSettings, forbiddenTypeLits: MEMBER_LEVEL.Enums[]) {
    return forbiddenTypeLits.length && !~forbiddenTypeLits.indexOf(item.type)
  }

  function onAdd() {
    router.push({
      name: "AddMemberLevelSetting"
    })
  }

  function onEdit(item: MemberLevelSettings) {
    console.log(item)
  }

  function onDelete(item: MemberLevelSettings) {
    console.log(item)
  }
</script>
