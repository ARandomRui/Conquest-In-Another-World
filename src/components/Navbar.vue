<script setup lang="ts">
import { ref } from 'vue'

type DynamicTab = {
  id: number
  label: string
  to: string
}

const dynamicTabs = ref<DynamicTab[]>([])
const nextTabId = ref(1)

function createTab() {
  const id = nextTabId.value
  dynamicTabs.value.push({
    id,
    label: `Tab ${id}`,
    to: `/test?tab=${id}`,
  })
  nextTabId.value += 1
}
</script>


<template>
  <nav class="navbar">
    <router-link to="/">Home</router-link>
    <router-link to="/store">Store</router-link>
    <router-link to="/test">Test</router-link>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  gap: 20px;
  padding: 15px;
  background: #222;
}

a {
  color: white;
  text-decoration: none;
  position: relative;
}

a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: white;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

a:hover::after,
a.router-link-active::after {
  transform: scaleX(1);
}
</style>