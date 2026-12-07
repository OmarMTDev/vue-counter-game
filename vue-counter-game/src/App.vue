<script setup>
import GameCounter from '@/components/GameCounter.vue';

const MIN_NUMBER = 0;
const MAX_NUMBER = 30;

</script>

<template>
  <h1>Zähler Spiel</h1>

  <GameCounter :min-number="MIN_NUMBER" :max-number="MAX_NUMBER" example="wy0re+"/>
</template>

<style scoped>
</style>
