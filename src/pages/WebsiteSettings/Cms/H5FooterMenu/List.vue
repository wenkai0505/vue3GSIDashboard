<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start">
      <q-btn outline color="main-color" :to="{ name: 'CmsH5FooterMenuAdd' }">
        {{ $t("btn.add") }}
        <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
      </q-btn>
    </div>
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="cmsList"
      :columns="tableColumn"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #body="props">
        <q-tr>
          <!-- 排序 -->
          <q-td key="sort" :props="props" width="100px">
            <q-number
              v-model="props.row.sort"
              :options="optionsSort"
              dense
              outlined
              class="sort-input"
              @blur="handleSortInput(props.row)"
              placeholder=""
              :disable="isLoading"
            />
          </q-td>
          <!-- 標題 -->
          <q-td key="title" :props="props">
            {{ props.row.title }}
          </q-td>
          <!-- 登入前/後 -->
          <q-td key="displayLogin" :props="props">
            {{ $t(CMS_DISPLAY_LOGIN.I18nKeys[props.row.display_login as CMS_DISPLAY_LOGIN.Enums]) }}
          </q-td>
          <!-- icon 確認api 資料 -->
          <q-td key="icon" :props="props">
            <img
              v-if="props.row.icon_path"
              :src="formatImg({ path: props.row.icon_path, updatedTime: props.row.updated_time })"
              alt=""
              class="icon-img"
            />
            <img v-else :src="cmsIconDefault()" alt="" class="icon-img" />
          </q-td>
          <!-- 啟停用 -->
          <q-td key="enabled" :props="props">
            <q-toggle
              v-model="props.row.enabled"
              color="green"
              :false-value="false"
              :true-value="true"
              keep-color
              @click="updateStatus(props.row)"
              :disable="isLoading"
            />
          </q-td>
          <!-- 功能 -->
          <q-td key="actions" :props="props">
            <q-btn flat fab-mini color="blue" :to="{ name: 'CmsH5FooterMenuEdit', params: { id: props.row.id } }">
              {{ $t("btn.edit") }}
            </q-btn>
          </q-td>
        </q-tr>
      </template>

      <!-- 查無資料 -->
      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
  </div>
</template>

<script lang="ts" setup>
  import { onMounted } from "vue"
  import { useCms } from "src/composables/useCms"
  import { useImage } from "src/hook/useImage"
  import { CMS_TYPE, CMS_DISPLAY_LOGIN } from "src/utils/constants"
  import type * as Request from "src/api/request.type"
  import type * as Response from "src/api/response.type"

  const {
    isLoading,
    optionsSort,
    tableColumn,
    cmsList,
    handleGetCmsList,
    handleCmsItemSort,
    handleCmsItemStatus,
    formatImg
  } = useCms()
  const { cmsIconDefault } = useImage()

  function handleSortInput(row: Response.CmsItem) {
    const params: Request.UpdateCmsItemSort = {
      id: row.id,
      sort: Number(row.sort),
      title: row.title,
      type: CMS_TYPE.Enums.H5_BOTTOM_MENU
    }
    handleCmsItemSort(params)
  }

  function updateStatus(row: Response.CmsItem) {
    const params: Request.UpdateCmsItemStatus = {
      id: row.id,
      enabled: row.enabled,
      type: CMS_TYPE.Enums.H5_BOTTOM_MENU
    }
    handleCmsItemStatus(params)
  }

  onMounted(() => {
    handleGetCmsList(CMS_TYPE.Enums.H5_BOTTOM_MENU)
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
</style>
