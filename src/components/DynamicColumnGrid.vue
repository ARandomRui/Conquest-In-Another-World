<script setup lang="ts">

// defineProps allow components to accept variables from the component that call it
defineProps<{
  column: number | string
}>()
</script>

<template>
  <div class="dynamic-grid-container">
    <div class="button-grid" :style="{ gridTemplateColumns: `repeat(${column}, 1fr)` }">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.dynamic-grid-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.button-grid {
  display: grid;
  gap: 2rem; /* Equal spacing between buttons */
  width: 100%;
  justify-items: center;
}

:slotted(.grid-button) {
  width: 10vw;  /* takes up 10% of screen width */
  height: 4vh; /* takes up 8% of screen height */
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-family: 'Exo', sans-serif;
  font-size: 1rem;
}
</style>
