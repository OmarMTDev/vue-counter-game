<script setup>
import { ref, useSlots, defineEmits } from 'vue';
import SharedSearch from '../Shared/SharedSearch.vue';


const slots = useSlots();
const searchInput = ref();

const emit = defineEmits(['setCharView']);

const { characters } = defineProps({
  characters: {
    type: Array,
    required: true
  }
});

const onSearch = () => {
  if(searchInput.value.trim() === ""){
    emit('setCharView', characters);
    return;
  }

  const filteredChars = characters.filter(cha => {
    return cha.name.toLowerCase().includes(searchInput.value.toLowerCase());
  });
  emit('setCharView', filteredChars)
};

</script>

<template>
  <section>
    <slot name="title" />
    <h2 v-if="slots.title === undefined">Recent games</h2>
    <SharedSearch @search="onSearch" v-model="searchInput" class="my-class" id="search-form"/>
    <div class="game-layout">
      <slot />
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
