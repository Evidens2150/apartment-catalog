<template>
  <div
    role="radiogroup"
    aria-label="Выберите опцию"
    class="radio-group"
  >
    <div
      v-for="option in options"
      :key="option.value"
      class="radio-group__item"
    >
      <input
        v-model="modelValue"
        :value="option.value"
        :id="`${radiogroupId}-${option.value}`"
        type="radio"
        :name="`radio-group-${radiogroupId}`"
        :disabled="checkOptionDisabled(option.disabled)"
        class="radio-group__input"
        tabindex="-1"
      />
      <label
        :for="`${radiogroupId}-${option.value}`"
        class="radio-group__label"
        :tabindex="getLabelTabindex(option.disabled)"
        @keyup="handleChangeValue($event, option.value)"
      >
        {{ option.label }}
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
// Modules
import { computed, getCurrentInstance } from "vue";
// Types
import { IRadioButtonGroupProps } from "@/types";

// Props
const props = withDefaults(defineProps<IRadioButtonGroupProps>(), {
  disabled: false,
});

const {
  disabled,
  options,
} = toRefs(props);

// Emits
const emits = defineEmits<{
  (e: 'update:modelValue', newValue: number): void;
}>();

// Model
const modelValue = defineModel<number>();

// Computed
const radiogroupId = computed((): number => {
  const componentInstance = getCurrentInstance();
  return componentInstance?.uid || 0;
});

// Methods
const handleChangeValue = (event: KeyboardEvent, newValue: number) => {
  if (event.code !== 'Enter') return;

  emits('update:modelValue', newValue);
}

const checkOptionDisabled = (optionDisabled: boolean) => (
  disabled.value || optionDisabled
);

const getLabelTabindex = (optionDisabled: boolean) => (
  optionDisabled ? '-1' : '0'
);
</script>

<style lang="scss">
.radio-group {
  &__item {
    display: inline-block;
    margin-right: 10px;
    position: relative;
  }

  &__input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;

    &:not(:disabled) + .radio-group__label:focus,
    &:not(:disabled) + .radio-group__label:hover {
      color: #FFFFFF;
      background-color: #95D0A1;
    }

    &:checked + .radio-group__label {
      color: #FFFFFF;
      background-color: #3EB57C;
      box-shadow: 0px 6px 20px 0px #95D0A1;
    }

    &:disabled + .radio-group__label {
      cursor: not-allowed;
      color: rgba(0, 0, 0, .2);
    }
  }

  &__label {
    min-width: 44px;
    min-height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px 12px;
    border-radius: 100px;
    background-color: #FFFFFF;
    box-shadow: 0px 6px 20px 0px transparent;
    cursor: pointer;
    user-select: none;
    outline: none;
    transition: color 0.3s, background-color 0.3s, box-shadow 0.3s, opacity 0.3s;
  }
}
</style>
