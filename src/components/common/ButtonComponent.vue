<template>
  <button
    type="button"
    :aria-label="ariaLabel"
    :disabled="disabled"
    :class="buttonClassList"
    @click.prevent="handleClick"
  >
    <slot>
      ОК
    </slot>
  </button>
</template>

<script setup lang="ts">
// Modules
import { computed } from "vue";
// Types
import { IButtonProps } from "@/types";

// Props
const props = withDefaults(defineProps<IButtonProps>(), {
  ariaLabel: '',
  disabled: false,
  theme: 'primary',
});

const {
  ariaLabel,
  disabled,
  theme,
} = toRefs(props);

// Emit
const emits = defineEmits<{
  (e: 'click'): void;
}>();

// Computed
const buttonClassList = computed((): string[] => {
  const classList = [
    'button',
    `button--${theme.value}`,
  ]

  return classList;
});

// Methods
const handleClick = () => {
  emits('click');
};
</script>

<style lang="scss">
.button {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: start;
  gap: 8px;

  border: 1px solid transparent;
  border-radius: 25px;
  box-shadow: 0px 6px 20px 0px transparent;

  opacity: 1;
  outline: none;
  cursor: pointer;

  transition: all 0.2s ease;
}

.button:disabled {
  cursor: not-allowed;
  opacity: .6;
}

.button--primary {
  padding: 8px 24px;
  border-color: rgba(11, 23, 57, 0.2);
  background-color: #FFFFFF;
}

.button--primary:not(:disabled):hover,
.button--primary:not(:disabled):focus {
  background-color: #95D0A1;
  border-color: #95D0A1;
}

.button--primary:not(:disabled):active {
  background-color: #3EB57C;
  box-shadow: 0px 6px 20px 0px #95D0A1;
}

.button--secondary {
  padding: 14px 16px;
  color: #FFFFFF;
  background-color: #95D0A1;
}

.button--secondary:not(:disabled):hover,
.button--secondary:not(:disabled):focus {
  background-color: #3EB57C;
}

.button--secondary:not(:disabled):active {
  box-shadow: 0px 6px 20px 0px #95D0A1;
}

.button--transparent {
  width: fit-content;
  background-color: transparent;
  padding: 0;
}

.button--transparent:hover:not(:disabled),
.button--transparent:focus:not(:disabled) {
  text-decoration: underline;
}

.button--transparent:not(:disabled):active {
  color: #3EB57C;
  text-decoration: unset;
}
</style>