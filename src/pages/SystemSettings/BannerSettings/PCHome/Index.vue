<template>
  <div class="q-pa-md">
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :columns="tableColumn"
      :rows="tableData"
      row-key="id"
      class="q-mt-md"
    >
      <template #top>
        <q-btn outline color="main-color">
          {{ $t("btn.add_banner") }}
          <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
        </q-btn>
        <q-btn outline color="main-color q-ml-sm">
          {{ $t("btn.placement_indication") }}
        </q-btn>
      </template>

      <template #body="props">
        <q-tr>
          <q-td key="id" :props="props">
            {{ props.row.id }}
            <q-icon name="menu" style="font-size: 1.5em" @click="props.expand = !props.expand"></q-icon>
          </q-td>
          <q-td key="title">
            <q-input v-model="props.row.title" outlined :label="$t('common.home_page_new_banner_title')" />
          </q-td>
          <q-td key="time">
            <q-input v-model="props.row.date" outlined :label="$t('table_header.display_time')" range>
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="props.row.date" range>
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div class="row">
              <span class="uploader-language-code">EN</span>
              <q-uploader></q-uploader>
            </div>
          </q-td>
          <q-td key="actions"> </q-td>
        </q-tr>
        <q-tr v-show="props.expand" :props="props">
          <q-td key="id"></q-td>
          <q-td key="title"></q-td>
          <q-td key="time"></q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div class="row">
              <span class="uploader-language-code">EN</span>
              <q-uploader></q-uploader>
            </div>
            <div class="row">
              <span class="uploader-language-code">CN</span>
              <q-uploader></q-uploader>
            </div>
            <div class="row">
              <span class="uploader-language-code">TW</span>
              <q-uploader></q-uploader>
            </div>
            <div class="row">
              <span class="uploader-language-code">VN</span>
              <q-uploader></q-uploader>
            </div>
            <div class="row">
              <span class="uploader-language-code">IN</span>
              <q-uploader></q-uploader>
            </div>
            <div class="row">
              <span class="uploader-language-code">TH</span>
              <q-uploader></q-uploader>
            </div>
          </q-td>
          <q-td key="actions"></q-td>
        </q-tr>
      </template>

      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref, reactive } from "vue"
  import { QTableProps } from "quasar"
  import { useI18n } from "vue-i18n"

  const { t } = useI18n()

  const tableColumn = computed<QTableProps["columns"]>(() => [
    { name: "id", label: t("table_header.sequence"), field: "id", sortable: true, align: "left" },
    { name: "title", label: t("table_header.title"), field: "title", sortable: false, align: "center" },
    {
      name: "time",
      label: t("table_header.display_time"),
      field: "time",
      sortable: false,
      align: "center",
      dataType: "date"
    },
    {
      name: "image_preview",
      label: t("table_header.picture_preview"),
      field: "image_preview",
      sortable: false,
      align: "center",
      dataType: "date"
    },
    {
      name: "actions",
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const tableData = ref([
    {
      id: 1,
      title: "Home Banner",
      date: { from: undefined, to: undefined }
    }
  ])

  const updateDateRange = (row, newValue) => {
    if (newValue.from !== undefined && newValue.to !== undefined) {
      row.from == newValue.from
      row.to == newValue.to
      // You can perform any additional actions here, such as updating the data or making API calls
    }
    console.log(row, newValue)
  }
</script>

<style>
  .uploader-language-code {
    margin: auto 10px;
  }

  .image-preview_expanded_row > :not(:first-child) {
    margin-top: 10px;
  }

  .q-uploader__list {
    min-height: 30px;
  }

  .image-preview_expanded_row > .row > .uploader-language-code {
    width: 20px;
  }
</style>
