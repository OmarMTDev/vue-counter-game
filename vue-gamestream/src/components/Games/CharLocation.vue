<script setup>
defineProps({
  name: {
    type: String,
    default: "ER"
  }
})
</script>

<template>
  <div class="game-tag">{{ name }}</div>
</template>

<style scoped>
.game-tag {
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  font-style: italic;
  border-radius: 0.5rem;
  background-color: var(--color-background-primary);
  color: var(--color-primary);
}
</style>
