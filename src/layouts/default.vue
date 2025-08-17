<template>
  <div class="container">
    <NuxtPage/>

    <scroll-to-top-button />

    <loader-spinner
      :is-loading="isLoading"
      is-page-loader
    />
  </div>
</template>

<script setup lang="ts">
// Modules
import { computed } from 'vue';
// Components
import ScrollToTopButton from "@/components/common/ScrollToTopButton.vue";
import LoaderSpinner from "@/components/common/LoaderSpinner.vue";
// Store
import { useCommonStore } from '@/store';

// Data
const store = useCommonStore();

// Computed
const isLoading = computed((): boolean => store.isLoading);
</script>

<style lang="scss">
.container {
  max-width: 1440px;
  margin-left: auto;
  margin-right: auto;
  position: relative;
  padding: 15px 10px;

  @media (min-width: 600px) {
    padding: 24px 27px;
  }

  @media (min-width: 960px) {
    padding: 48px 54px;
  }

  @media (min-width: 1400px) {
    padding: 80px 96px;
  }
}
</style>