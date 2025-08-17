<template>
  <div>
    <ul class="filters">
      <li
        v-for="(column, index) in commonColumnList"
        :key="index"
      >
        <sort-button
          :title="column.title"
          :sort-key="column.sortKey"
        />
      </li>
    </ul>
    <ul class="cards">
      <li
        v-if="!formattedApartmentList.length"
        class="cards__empty"
      >
        Нет квартир, соответствующих фильтрам
      </li>
      <li
        v-for="apartment in formattedApartmentList"
        :key="apartment.id"
        class="card"
      >
        <div class="card__content">
          <p class="card__title">
            {{ apartment.title }}
          </p>
          <div class="card__description">
            <span class="card__area">
              {{ apartment.area }}
            </span>
            <span class="card__floor">
              {{ apartment.floor }}
              <span class="card__hint">
                {{ ` из ${apartment.totalFloors}` }}
              </span>
            </span>
            <span class="card__price">
              {{ apartment.price }}
            </span>
          </div>
        </div>

        <apartment-scheme-icon />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
// Modules
import { computed } from "vue";
import { useCommonStore } from "@/store";
// Components
import SortButton from "@/components/SortButton.vue";
import ApartmentSchemeIcon from "@/components/common/icons/ApartmentSchemeIcon.vue";
// Types
import { IApartmentCard } from "@/types";
// Constants
import { commonColumnList } from "@/constants";

// Data
const store = useCommonStore();

// Computed
const formattedApartmentList = computed((): IApartmentCard[] =>
  store.slicedApartmentList.map(apartment => {
    
    return {
      id: apartment.id,
      title: `${apartment.rooms}-комнатная №${apartment.id}`,
      area: `${apartment.area.toLocaleString()} м²`,
      floor: apartment.floor,
      totalFloors: apartment.totalFloors,
      price: `${apartment.price.toLocaleString()} ₽`,
    }
  })
);

// Methods
</script>

<style lang="scss">
.filters {
  display: flex;
  gap: 20px;
  padding: 8px 0;
}

.cards {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;

  &__empty {
    font-size: 16px;
    line-height: 24px;
    padding: 20px;
    text-align: center;
  }
}

.card {
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 8px 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;

  &__content {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__description {
    display: flex;
    gap: 10px;
  }

  &__hint {
    color: rgba(11, 23, 57, .5);
  }

  @media (min-width: 960px) {
    gap: 20px;
    padding: 16px 24px;

    &__description {
      gap: 20px;
    }
  }
}
</style>
