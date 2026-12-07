<script setup>
import { ref } from 'vue';
import GameLayout from './components/Games/GameLayout.vue';
import LayoutHero from './components/Layout/LayoutHero.vue';
import CharCard from './components/Games/CharCard.vue';
import GameModal from './components/Games/GameModal.vue';
import SharedLoader from './components/Shared/SharedLoader.vue';
import { useFetch } from './Composables/useFetch.js';


const API_URL = "https://rickandmortyapi.com/api/character";
const charsView = ref([]);

const { state } = useFetch(API_URL, (result)=>{
  charsView.value = result;
});

const setCharView = filteredGames => {
  charsView.value = filteredGames;
}
</script>

<template>
  <LayoutHero />

  <main>
    <SharedLoader v-if="state.isLoading"/>
    <GameLayout v-else characters="state.data" @set-char-view="setCharView">
      <template #title>
        <h2>Rick and Morty Characters</h2>
      </template>
      <CharCard v-for="char in charsView" :key="char.id" :character="char" />
    </GameLayout>
    <Teleport to="body" />
    <GameModal />
  </main>
</template>

<style scoped>
main {
  padding: 2rem;
}
</style>
