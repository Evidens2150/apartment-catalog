<template>
  <div class="range-input">
    <label
      v-if="title"
      :for="`${rangeId}`"
      class="range-input__label"
    >
      {{ title }}
    </label>

    <div class="range-input__tooltip">
      <p
        v-for="(tooltipValue, index) in tooltipValues"
        :key="index"
      >
        <span>{{ getTooltipText(index) }}</span>
        <span class="range-input__value">{{ tooltipValue.toLocaleString() }}</span>
      </p>
    </div>

    <vue-slider
      :id="`${rangeId}`"
      :model-value="rangeValues"
      :min="min"
      :max="max"
      :disabled="disabled"
      :interval="availableInterval"
      :rail-style="railStyle"
      :process-style="processStyle"
      :dot-style="dotStyle"
      height="3px"
      tooltip="none"
      lazy
      @dragging="handleDragging"
      @change="handleChange"
    />
  </div>
</template>

<script setup lang="ts">
// Modules
import { computed, getCurrentInstance } from "vue";
import VueSlider from "vue-3-slider-component";
// Types
import { IRangeInputProps } from "@/types";

// Props
const props = withDefaults(defineProps<IRangeInputProps>(), {
  title: '',
  min: 0,
  max: 1,
  disabled: false,
  isDecimal: false,
});

const {
  title,
  min,
  max,
  disabled,
  isDecimal,
  rangeValues,
} = toRefs(props);

// Emits
const emits = defineEmits<{
  (e: 'change', newValue: number[]): void;
}>();

// Data
const tooltipValues = ref<number[]>(rangeValues.value);

const railStyle: Record<string, string> = {
  backgroundColor : "rgba(11, 23, 57, .1)",
};

const processStyle: Record<string, string> = {
  backgroundColor : "#3EB57C"
};

const dotStyle: Record<string, string> = {
  backgroundColor : "#3EB57C"
};

// Computed
const rangeId = computed((): number => {
  const componentInstance = getCurrentInstance();
  return componentInstance?.uid || 0;
});
const availableInterval = computed((): number =>
  isDecimal.value ? 0.1 : 1
);

// Methods
const handleChange = (newValue: number[]) => {
  emits('change', newValue);
};

const handleDragging = (newValue: number[]) => {
  tooltipValues.value = newValue;
};

const getTooltipText = (valueIndex: number) => (
  valueIndex === 0 ? 'от' : 'до'
);
</script>

<style lang="scss">
.range-input {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;

  &__label {
    padding-bottom: 2px;
  }

  &__tooltip {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    color: rgba(11, 23, 57, .5);
  }

  &__value {
    padding-left: 8px;
    font-size: 16px;
    line-height: 24px;
    color: #0B1739;
  }
}
</style>