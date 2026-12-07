<!-- setup Etiquette aktiviert die Vue Composition API -->
<script setup>
import {ref, watchEffect, computed } from "vue";
import { getRandomNumbers } from "./utils/randomNumbers";
import JSConfetti from "js-confetti";

  const myAttribute = "aria-label";
  const ariaLabelValue = "Kounterzahl";
  const isActive = true;
  const minNumber = 0;
  const maxNumber = 35;

  const {numberToGuess, initialRandomNumber} = getRandomNumbers({ maxNumber, minNumber});
  const counter = ref(initialRandomNumber);
  const gewonnen = ref(false);

  const increment =()=> {
    if(maxNumber === counter.value) return;
    counter.value++;
  }
  const decrement =()=> {
    if(counter.value <= 0) return;
    counter.value--;
  }

  defineProps({
    'min-number':{
      type: Number,
      default: 0,
      required: true
    },
    'max-number': {
      type: Number ,
      required: true
    },
    example: {
      type: [String, Number],
      validator: (value)=> value.includes('+', '-') // Es kann ein Array sein, wenn man es deklariert mit einem Callback.
    }
  });

  watchEffect(()=> {
    console.log(`Zahl hat geändert: ${counter.value}`)
    if (counter.value === numberToGuess){
      const confetti = new JSConfetti();
      confetti.addConfetti();
      gewonnen.value = true;
    }
  });
  // Computed Variabel ausrechnen einen Wert bei einer angegebenen Bedingung.
  const stilButton = computed(()=>{
    return gewonnen.value ? 'background: green; color: white' : ''
  });

  // watch(counter, ()=> {
  //   console.log(`Zahl hat geändert: ${counter.value}`)
  // });

</script>

<style scoped lang="scss">
  button {
    background: wheat;
    justify-self: center;
    margin: 0 2px;
    width: 32px;
    height: 32px;
    padding: 3px;
    border-radius: 25%;
  }

  .counter {
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: start;
    margin: 2rem 1rem;
    & > span {
      color: green;
    }

  }

  .counter--active {
    color: olivedrab;
  }
</style>

<template>
  <div class="counter" :class="{ 'counter--active': isActive }" style="font-size:2rem">
    <span :[myAttribute]="ariaLabelValue" class="number"> {{counter}} </span>
  </div>
  <div style="display: flex; justify-content: center;">
    <button @click="decrement" :disabled="gewonnen" :style="stilButton">-</button>
    <button @click="increment" :disabled="gewonnen" :style="stilButton">+</button>
  </div>
  <!-- v-show versteckt ein Element wenn es "true" ist, aber dieses existiert noch in das DOM -->
  <!-- v-if versteckt ein Element wenn es "true" ist, aber dieses existiert nicht in das DOM (nicht bearbeitet)-->
  <div class="counter">
    <p v-if="counter > numberToGuess">Die Zahl ist minder</p>
    <p v-else-if="counter < numberToGuess">Die Zahl ist größer</p>
    <p v-else>Du hast gewonnen</p>
  </div>
</template>
