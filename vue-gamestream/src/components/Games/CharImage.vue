<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  image: {
    type: String,
    required: true,
  },
})

</script>

<template>
  <div class="char-image__image-container">
    <img v-if="String(props.image).length" :src="props.image" :alt="Image" />
    <p v-else>Keine Bilden verfügbar</p>
  </div>

</template>

<style scoped>
.char-image {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
}

.char-image__controls {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 1rem;
}

.char-image__image-container {
  width: 250px;
  border-radius: 0.5rem;

  background-color: #fff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.char-image__image-container img {
  width: 33%;
  height: auto;
}

.char-image__image-container p {
  margin: 1rem;
}

.char-image__button {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-background-primary);
  border: none;
  cursor: pointer;
  height: 2.25rem;
  width: 2.25rem;
  border-radius: 50%;
  position: absolute;
  color: var(--color-primary);
  top: calc(50% - 1rem);
  opacity: 0.5;
  transition: opacity 0.2s;
}

.char-image__button:hover {
  opacity: 1;
}

.char-image__button--left {
  left: 8px;
}

.char-image__button--right {
  right: 8px;
}
</style>
