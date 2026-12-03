<!-- setup Etiquette aktiviert die Vue Composition API -->
<script setup>
  console.log("Die Spielkomponente zeigt sich");
  const isActive = true;
</script>

<style scoped lang="scss">
  button {
    background: wheat;
  }

  .counter {
    font-weight: bold;
    font-size: 2rem;

    & > span {
      color: green;
    }
  }

  .counter--active {
    color: olivedrab;
  }
</style>

<template>
  <button>Minus</button>
  <span class="counter" :class="{ 'counter--active': isActive }" style="font-size:4rem">
    Zähler: <span>0</span> </span>
  <button>Plus</button>
</template>
