<script setup>
  defineProps({
    userName: {
      type: String,
      required: true,
      validator: (value)=> value.includes("@")
    },
    password: {
      type: String,
      required: true,
      validator: (value)=> value.length > 6
    }
  });
</script>

<style scoped>
label, input {
  width: 150px;
}
</style>

<template>
  <div style="display: grid;">
    <label>Benutzername</label><input type="text"/>
    <label>Passwort</label><input type="password"/>
  </div>

</template>
