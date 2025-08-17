<template>
  <table class="apartment-table">
    <colgroup class="apartment-table__colgroup">
      <col
        v-for="(column, index) in tableColumnList"
        :key="index"
        :width="column.width || 'auto'"
      />
    </colgroup>

    <thead>
      <tr>
        <th
          v-for="(column, index) in tableColumnList"
          :key="index"
          class="apartment-table__heading"
        >
          <sort-button
            v-if="column.sortKey"
            :title="column.title"
            :sort-key="column.sortKey"
          />
          <span v-else>
            {{ column.title }}
          </span>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-if="!apartmentList.length">
        <td
          :colspan="tableColumnList.length"
          class="apartment-table__empty"
        >
          Нет квартир, соответствующих фильтрам
        </td>
      </tr>
      <ApartmentRow
        v-for="apartment in apartmentList"
        :key="apartment.id"
        v-bind="apartment"
      />
    </tbody>
  </table>
</template>

<script setup lang="ts">
// Modules
import { computed } from "vue";
import { useCommonStore } from "@/store";
// Components
import ApartmentRow from "@/components/ApartmentRow.vue";
import SortButton from "@/components/SortButton.vue";
// Types
import { IApartment } from "@/types";
// Constants
import { tableColumnList } from "@/constants";

// Data
const store = useCommonStore();

// Computed
const apartmentList = computed((): IApartment[] => store.slicedApartmentList);
</script>

<style lang="scss">
.apartment-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;

  &__empty {
    font-size: 16px;
    line-height: 24px;
    padding: 20px;
    text-align: center;
  }

  &__heading {
    text-align: left;
    font-weight: 400;
    white-space: nowrap;
    background-color: #ffffff;
    padding: 0 20px 16px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  }
}
</style>
