<script setup>
import { onMounted, reactive } from 'vue';
import GameLayout from './components/Games/GameLayout.vue';
import LayoutHero from './components/Layout/LayoutHero.vue';
import CharCard from './components/Games/CharCard.vue';

const state = reactive({
  error: null,
  isLoading: false,
  data: []
});

const fetchGames = async () => {
  try {
    const API_URL = "https://rickandmortyapi.com/api/character";
    const response = await fetch(API_URL);

    const json = await response.json();
    state.data = json.results;
  } catch (e) {
    console.error(e);
    state.error = true;
  } finally {
    state.isLoading = false;
    state.error = false;
  }
}

onMounted((fetchGames));
</script>

<template>
  <LayoutHero />
  <GameLayout>
    <template #title>
      <h2>Rick and Morty Characters</h2>
    </template>
    <CharCard v-for="game in state.data" :key="game.id" :character="game"/>
  </GameLayout>
  <main></main>
</template>

<style scoped>
main {
  padding: 2rem;
}
</style>
