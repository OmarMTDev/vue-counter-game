<script setup>


const props = defineProps({
  video: {
    type: String,
    required: true,
  },
})

</script>

<template>
  <div class="game-video-player">
    <a href="props.video">
    <h3>{{ props.video }}</h3>
    </a>
  </div>
</template>

<style scoped>
.game-video-player {
  max-width: 100%;
  overflow: hidden;
}

video {
  width: 100%;
  height: auto;
}
</style>
