<template>
  <div class="filter-panel" role="region" aria-label="Фильтр квартир">
    <template v-if="isFilters">
      <radio-button-group
        v-model="roomCount"
        :options="roomCountAvailableList"
        :disabled="isFilterProcess"
      />
      <range-input
        title="Стоимость квартиры, ₽"
        :range-values="priceRangeValue"
        :min="filterAvailableValues.minPrice"
        :max="filterAvailableValues.maxPrice"
        :disabled="isFilterProcess"
        @change="handleUpdateRangeFilter('price', $event)"
      />
      <range-input
        title="Площадь, м²"
        :range-values="areaRangeValue"
        :min="filterAvailableValues.minArea"
        :max="filterAvailableValues.maxArea"
        :disabled="isFilterProcess"
        is-decimal
        @change="handleUpdateRangeFilter('area', $event)"
      />
    </template>

    <button-component
      aria-label="Сбросить параметры"
      theme="transparent"
      :disabled="isFilterProcess"
      @click="store.resetFilter"
    >
      <span>
        Сбросить параметры
      </span>
      <clear-icon/>
    </button-component>
  </div>
</template>

<script setup lang="ts">
// Modules
import { computed } from "vue";
import { useCommonStore } from "@/store";
// Components
import RadioButtonGroup from "@/components/common/RadioButtonGroup.vue";
import RangeInput from "@/components/common/RangeInput.vue";
import ButtonComponent from "@/components/common/ButtonComponent.vue";
import ClearIcon from "@/components/common/icons/ClearIcon.vue";
// Types
import { IFilterAvailableValues, IFilter, IRadioButtonGroupOption, RangeInputKey } from "@/types";

// Data
const store = useCommonStore();
const roomCountAvailableList = computed((): IRadioButtonGroupOption[] =>
  [1, 2, 3, 4].map(currentNumber => ({
    label: currentNumber + 'к',
    value: currentNumber,
    disabled: !filterAvailableValues.value.roomCountAvailable.includes(currentNumber)
  }))
);

// Computed
const isFilters = computed((): boolean => !store.isLoading);
const isFilterProcess = computed((): boolean => store.isFilterProcess);
const filterAvailableValues = computed((): IFilterAvailableValues => store.filterAvailableValues);
const filter = computed((): IFilter => store.filter);
const roomCount = computed({
  get(): number {
    return filter.value.roomCount;
  },
  set(newRoomCount: number) {
    const newFilter: IFilter = {
      ...filter.value,
      roomCount: newRoomCount,
    }

    store.setFilter(newFilter);
  }
});
const priceRangeValue = computed((): number[] => ([
  filter.value.minPrice,
  filter.value.maxPrice,
]));
const areaRangeValue = computed((): number[] => ([
  filter.value.minArea,
  filter.value.maxArea,
]));

// Methods
const handleUpdateRangeFilter = (key: RangeInputKey, newValue: number[]) => {
  const formattedKey: string = key.charAt(0).toUpperCase() + key.slice(1);
  const firstFieldKey: keyof IFilter = `min${formattedKey}` as keyof IFilter;
  const secondFieldKey: keyof IFilter = `max${formattedKey}` as keyof IFilter;

  const newFilter: IFilter = {
    ...filter.value,
    [firstFieldKey]: newValue[0],
    [secondFieldKey]: newValue[1],
  }

  store.setFilter(newFilter);
};
</script>

<style lang="scss">
.filter-panel {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 399px;
  margin-left: auto;
  padding: 20px;
  background: linear-gradient(135deg, rgba(174, 228, 178, 0.3) 0%, rgba(149, 208, 161, 0.3) 100%);
  border-radius: 10px;
}

@media (min-width: 960px) {
  .filter-panel {
    margin-left: unset;
    max-width: 318px;
  }
}

@media (min-width: 1440px) {
  .filter-panel {
    flex-shrink: 2;
    max-width: 399px;
    padding: 40px;
  }
}
</style>
