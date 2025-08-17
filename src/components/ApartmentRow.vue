<template>
  <tr class="apartment-row">
    <td class="apartment-row__cell">
      <apartment-scheme-icon />
    </td>
    <td class="apartment-row__cell">
      {{ apartmentTitle }}
    </td>
    <td class="apartment-row__cell">
      {{ area.toLocaleString() }}
    </td>
    <td class="apartment-row__cell">
      <p>
        {{ floor }}
        <span class="apartment-row__hint">
          {{ ` из ${totalFloors}` }}
        </span>
      </p>
    </td>
    <td class="apartment-row__cell">
      {{ price.toLocaleString() }}
    </td>
  </tr>
</template>

<script setup lang="ts">
// Modules
import { computed, toRefs } from "vue";
// Components
import ApartmentSchemeIcon from "@/components/common/icons/ApartmentSchemeIcon.vue";
// Types
import { IApartment } from "@/types";

// Props
const props = defineProps<IApartment>();

const {
  id,
  price,
  rooms,
  area,
  floor,
  totalFloors,
} = toRefs(props);

// Computed
const apartmentTitle = computed(
  (): string => `${rooms.value}-комнатная №${id.value}`
);
</script>

<style lang="scss">
.apartment-row {
  &__cell {
    padding: 16px 20px 24px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    vertical-align: top;
  }

  &__hint {
    color: rgba(11, 23, 57, .5);
  }
}
</style>