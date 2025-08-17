<template>
  <div
    v-if="isLoading"
    :class="[
      'loader',
      {'loader--page': isPageLoader}
    ]"
  >
    <div class="loader__spinner"></div>
  </div>
</template>

<script setup lang="ts">
// Modules
import { toRefs } from "vue";

// Props
const props = withDefaults(defineProps<{
  isLoading: boolean;
  isPageLoader?: boolean;
  }>(), {
    isLoading: false,
    isPageLoader: false,
});

const {
  isLoading,
  isPageLoader,
} = toRefs(props);
</script>

<style lang="scss">
.loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  width: 100%;
  padding-top: 50px;

  backdrop-filter: blur(8px);

  background-color: rgba(0, 0, 0, .2);
  border-radius: 8px;

  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;

  &__spinner {
    position: sticky;
    top: 20%;
    margin: 0 auto;
    width: 30px;
    height: 30px;
    border: 6px solid rgba(255, 255, 255, 0.87);
    border-top-color: #3EB57C;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  &--page {
    justify-content: center;
    position: fixed;
    height: 100vh;
    width: 100vw;
    padding-top: 0;
    border-radius: 0;
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>