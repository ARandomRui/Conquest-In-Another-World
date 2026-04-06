import { defineStore } from 'pinia'
import { ref } from 'vue'

/*
Resource
id: int
name: string
default: int
default_gen: int
destroy_when : Upgrade done or Resource count


Upgrades/Buttons
id: int
name: string
description: string
cost: Dict of Resource
When_shown: Upgrade Done or Resource counte
Effects: [Target Resource and Rate]

Buildings
id: int
name: string
desciption: string
cost: Dict of Resource
When_shown: Upgrade Done or Resource count
Effects: [Target Resource and Rate]
Count: int
Scale: formula for X+1 buildings cost (Maybe create a draggable graph?)

Tabs
id: int
name: string
order: int (Left or right in header)
used_modules: for future use, maybe some tabs show different stuff not buttons but default be "Buttons"
shown_resources: Resource [maybe like a selection pane or something]


*/
export const useGameStore = defineStore('game', () => {
  const health = ref(100)
  const gold = ref(0)
  const inventory = ref([])
  
  // Save to localStorage
  const saveGame = () => {
    localStorage.setItem('gameState', JSON.stringify({
      health: health.value,
      gold: gold.value,
      inventory: inventory.value,
    }))
  }
  
  // Load from localStorage
  const loadGame = () => {
    const saved = localStorage.getItem('gameState')
    if (saved) {
      const data = JSON.parse(saved)
      health.value = data.health
      gold.value = data.gold
      inventory.value = data.inventory
    }
  }
  
  return { health, gold, inventory, saveGame, loadGame }
})