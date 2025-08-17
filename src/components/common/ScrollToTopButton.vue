<template>
  <button-component
    v-if="visible"
    aria-label="Наверх"
    theme="secondary"
    class="scroll-top-btn"
    @click="scrollToTop"
  >
    <arrow-up-icon/>
  </button-component>
</template>

<script setup lang="ts">
// Modules
import { ref, onMounted } from "vue";
// Components
import ButtonComponent from "@/components/common/ButtonComponent.vue";
import ArrowUpIcon from "@/components/common/icons/ArrowUpIcon.vue";

const visible = ref(false);

const checkScroll = () => {
  visible.value = window.scrollY > 100;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

onMounted(() => {
  window.addEventListener("scroll", checkScroll);
});
</script>

<style lang="scss">
.scroll-top-btn {
  position: sticky;
  bottom: 32px;
  max-width: unset;
  max-height: unset;
  width: 40px;
  height: 40px;
  padding: 5px;
  margin-left: auto;
}
</style>
