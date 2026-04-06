<script setup lang="ts">
import BaseButton from '../components/BaseButton.vue'
import DynamicColumnGrid from '../components/DynamicColumnGrid.vue'
</script>

<template>
  <div class="main-page-container">
    <h1 style="font-family: 'Exo', sans-serif">Village</h1>
    <br>
    <DynamicColumnGrid :column="3">
      <BaseButton class="grid-button" variant="normal">Beep</BaseButton>
      <BaseButton class="grid-button" variant="normal">Beep 2</BaseButton>
      <BaseButton class="grid-button" variant="normal">Beep 3</BaseButton>
    </DynamicColumnGrid>
  </div>
</template>

<style scoped>
.main-page-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  width: 100%;
}
</style>