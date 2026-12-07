<script setup>
import { useSlots } from 'vue';


defineProps({
  games: Array,
})

const slots = useSlots();
console.log("DEBUG", slots.title);
</script>

<template>
  <section>
      <slot name="title" />
    <h2 v-if="slots.title === undefined">Recent games</h2>
    <div class="game-layout">
      <slot/>
    </div>
  </section>
</template>

<style scoped>
.game-layout {
  display: grid;
  gap: 2rem;
  margin: 1rem auto;
  grid-template-columns: repeat(3, 30%);
  max-width: 90%;
}
</style>
