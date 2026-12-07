<script setup>
import { onMounted, reactive, ref } from 'vue';
import GameLayout from './components/Games/GameLayout.vue';
import LayoutHero from './components/Layout/LayoutHero.vue';
import CharCard from './components/Games/CharCard.vue';

const state = reactive({
  error: null,
  isLoading: false,
  data: []
});


const charsView = ref(state.data);

const fetchGames = async () => {
  try {
    const API_URL = "https://rickandmortyapi.com/api/character";
    const response = await fetch(API_URL);

    const json = await response.json();
    state.data = json.results;
    charsView.value = json.results;
  } catch (e) {
    console.error(e);
    state.error = true;
  } finally {
    state.isLoading = false;
    state.error = false;
  }
}

const setCharView = filteredGames => {
  charsView.value = filteredGames;
}

onMounted((fetchGames));
</script>

<template>
  <LayoutHero />
  <GameLayout :characters="state.data" @set-char-view="setCharView">
    <template #title>
      <h2>Rick and Morty Characters</h2>
    </template>
    <CharCard v-for="charsView in charsView" :key="charsView.id" :character="charsView"/>
  </GameLayout>
  <main></main>
</template>

<style scoped>
main {
  padding: 2rem;
}
</style>
