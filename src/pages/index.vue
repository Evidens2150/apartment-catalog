<template>
  <div class="page">
    <h1 class="page__title">Главная страница</h1>

    <filter-panel />

    <section class="apartments">
      <h2 class="apartments__title">
        Квартиры
      </h2>

      <div class="apartments__content">
        <apartment-table class="apartments__table"/>

        <apartment-list class="apartments__list"/>

        <loader-spinner :is-loading="isFilterProcess" />
      </div>

      <div
        v-if="errorData"
        class="apartments__error"
      >
        {{ errorData }}
      </div>

      <button-component
        v-if="showLoadMoreButton"
        aria-label="Загрузить ещё"
        :disabled="isFilterProcess"
        class="apartments__load-more"
        @click="loadMore"
      >
        Загрузить ещё
      </button-component>

    </section>
  </div>
</template>

<script setup lang="ts">
// Modules
import { computed } from "vue";
import { useCommonStore } from "@/store";
// Components
import FilterPanel from "@/components/FilterPanel.vue";
import ApartmentTable from "@/components/ApartmentTable.vue";
import ApartmentList from "@/components/ApartmentList.vue";
import ButtonComponent from "@/components/common/ButtonComponent.vue";
import LoaderSpinner from "@/components/common/LoaderSpinner.vue";

// Data
const store = useCommonStore();

// Computed
const hasMore = computed((): boolean => store.hasMore);
const isLoading = computed((): boolean => store.isLoading);
const isFilterProcess = computed((): boolean => store.isFilterProcess);
const errorData = computed((): string => store.errorData);
const showLoadMoreButton = computed((): boolean =>
  hasMore.value && !isLoading.value
);

// Methods
const loadMore = () => {
  store.loadMore();
};
</script>

<style lang="scss">
.page {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 28px;

  &__title {
    display: none;
  }
}

.apartments {
  width: 100%;
  max-width: 800px;

  &__content {
    position: relative;
  }

  &__title {
    padding-bottom: 24px;
    font-weight: 700;
    font-size: 34px;
    line-height: 35px;
  }

  &__table {
    display: none;
  }

  &__load-more {
    margin-top: 24px;
  }
}

@media (min-width: 960px) {
  .page {
    flex-direction: row-reverse;
  }

  .apartments__title {
    padding-bottom: 48px;
    font-size: 54px;
    line-height: 55px;
  }
}

@media (min-width: 1400px) {
  .apartments {
    &__table {
      display: table;
    }

    &__list {
      display: none;
    }

    &__load-more {
      margin-top: 48px;
    }
  }
}
</style>