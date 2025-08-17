<template>
  <button-component
    :aria-label="`Сортировать столбец '${title}'`"
    theme="transparent"
    :disabled="isFilterProcess"
    class="sort-button"
    @click="changeSort(sortKey)"
  >
    <span
      :class="[
        'sort-button__title',
        {'sort-button__title--active': checkSortKeyActive(sortKey)}
      ]"
    >
      {{ title }}
    </span>
    <div
      v-if="sortKey"
      class="sort-button__icons"
    >
      <arrow-mini-icon
        :class="[
          'sort-button__icon',
          {'sort-button__icon--active': checkSortOrderActive(sortKey, 'asc')}
        ]"
      />
      <arrow-mini-icon
        :class="[
          'sort-button__icon',
          'sort-button__icon--reversed',
          {'sort-button__icon--active': checkSortOrderActive(sortKey, 'desc')}
        ]"
      />
    </div>
  </button-component>
</template>

<script setup lang="ts">
// Modules
import { useCommonStore } from "@/store";
// Components
import ButtonComponent from "@/components/common/ButtonComponent.vue";
import ArrowMiniIcon from "@/components/common/icons/ArrowMiniIcon.vue";
// Types
import { ITableColumn, ISort, SortKey, SortOrder } from "@/types";

// Props
const props = defineProps<ITableColumn>();

const {
  title,
  sortKey
} = toRefs(props);

// Data
const store = useCommonStore();

// Computed
const isFilterProcess = computed((): boolean => store.isFilterProcess);
const sort = computed((): ISort => store.sort);

// Methods
const changeSort = (sortKey: SortKey) => {
  const sortOrder: SortOrder =
    !checkSortKeyActive(sortKey) ||
    (checkSortKeyActive(sortKey) && sort.value.sortOrder === 'desc')
      ? 'asc'
      : 'desc';

  store.setSort({
    sortKey,
    sortOrder,
  });
};

const checkSortKeyActive = (columnSortKey: SortKey) => (
  sort.value.sortKey === columnSortKey
);

const checkSortOrderActive = (
  columnSortKey: SortKey,
  columnSortOrder: SortOrder
) => (
  checkSortKeyActive(columnSortKey) && sort.value.sortOrder === columnSortOrder
);
</script>

<style lang="scss">
.sort-button {

  &__icons {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    &__icon {
      opacity: 0.4;
      transition: opacity 0.3s;
      &--reversed {
        transform: rotate(180deg);
      }
    }

    &__title--active,
    &__icon--active {
      opacity: 1;
      color: #3EB57C;
    }
}
</style>