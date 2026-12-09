<template>
  <h1 class="title">Title</h1>
</template>

<style>
  @reference '../../app.css';

  .title {
    margin: --spacing(4);
    color: --alpha(var(--color-lime-300) / 50%);

    @apply text-2xl font-bold hover:text-red-500;

    @variant dark {
      color: white;
    }
  }
</style>
