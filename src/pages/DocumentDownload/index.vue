<!-- eslint-disable vue/multi-word-component-names -->
<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
  <div>
    <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData"
      :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize"
      :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event"
      @update:selected="handleSelectedRows" @open:dialog="openActionDialog">



      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <div class="q-gutter-sm transition-button">
            <q-btn color="green">
              編輯
            </q-btn>
          </div>
        </q-td>
      </template>

    </table-shared>


    <q-dialog v-model="show">

    </q-dialog>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';


export default defineComponent({
  components: {
    TableShared,
  },
  setup() {

    const show = ref(false)
    const openActionDialog = () => {
      show.value = true
    }

    const handleSelectedRows = (selectedRows: any) => {
      console.log(selectedRows);
    }


    interface HoverStates {
      [key: string]: boolean;
    }

    // Then use the interface to define hoverStates
    const hoverStates = ref<HoverStates>({});

    // Inside the init function or where you fetch the table data
    const initHoverStates = (rows: any[]) => {
      hoverStates.value = rows.reduce((acc: { [x: string]: boolean; }, row: { id: string | number; }) => {
        acc[row.id] = false;
        return acc;
      }, {});
    };

    const tableColumn: TableColumn[] = [
      { name: 'id', label: '排序', field: 'id', sortable: true, align: 'left' },
      { name: 'Type', label: '類型', field: 'Type', sortable: true, align: 'left' },
      { name: 'Object', label: '顯示對象', field: 'Object', sortable: true, align: 'left' },
      { name: 'Title', label: '標題', field: 'Title', sortable: false, align: 'center' },
      { name: 'CreatedTime', label: '建立時間', field: 'CreatedTime', sortable: false, align: 'center', dataType: 'date' },
      { name: 'Time', label: '顯示時間', field: 'Time', sortable: false, align: 'center', dataType: 'date' },
      { name: 'Enable_disable', label: '啟/停用', field: 'Enable_disable', sortable: false, align: 'center', dataType: 'switch' },
      { name: 'Action', label: '功能', field: 'Action', sortable: false, align: 'center', dataType: 'custom' },
    ];

    const searchColumn: SearchColumn[] = [
      {
        name: 'product_type',
        label: '類型',
        field: 'product_type',
        align: 'center',
        inputType: 'select',
        options: ['CNY', 'USD', 'TNY']
      },
      {
        name: 'product',
        label: '對象',
        field: 'product',
        align: 'center',
        inputType: 'text',
      },
      {
        name: 'contact',
        label: '關鍵字',
        field: 'contact',
        align: 'center',
        inputType: 'text',
      },
      {
        name: 'product',
        label: '停/啟用',
        field: 'product',
        align: 'center',
        inputType: 'select',
        options: ['Slot', 'Bbin', 'Cq9']
      },
      {
        name: 'date',
        label: '日期',
        field: 'date',
        align: 'center',
        inputType: 'range',
      }
    ];


    // Create a function that fetches data
    const fetchDataFunction = (params: { offset: number; limit: number }) => {
      const data = generateMockData(100, tableColumn);
      return Promise.resolve({
        results: data.slice(params.offset, params.offset + params.limit),
        total: data.length
      });
    };



    const {
      loading,
      tableData,
      currentPage,
      currentPageSize,
      totalSize,
      fetchTableData
    } = useTable(fetchDataFunction);

    fetchTableData().then(() => {
      initHoverStates(tableData.value);
    });

    return {
      loading,
      tableData,
      tableColumn,
      currentPage,
      currentPageSize,
      totalSize,
      show,
      searchColumn,
      hoverStates,
      fetchTableData,
      openActionDialog,
      handleSelectedRows,
      initHoverStates
    };
  },
});
</script>

<style>
.label {
  margin-right: 1vw;
}

.q-card.q-card--bordered.no-shadow {
  background: unset;
  border: unset;
}

.date-row {
  display: flex;
  align-items: center;
  justify-content: center;
}

.justify-end {
  justify-content: flex-end !important;
}

.btn {
  margin: 0px 4px !important;
}
</style>
