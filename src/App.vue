<template>
  <h1>Vue 3 + Composition API</h1>
  <button
    another-prop="2"
    someprops="1"
    @click="count++"
  >
    Count: {{ count }}
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const count = ref(0)

/**
 * Функция которая что-то делает
 * @param {string} [param1='done'] - Параметр функции 1
 * @param {number} [param2=2] - Параметр функции 2
 * @returns {string} Возвращаем строку
 */
const doSomething = (param1: string = 'done', param2: number = 2): string => {
  return `${param1} - ${param2}`
}

const callFunc = doSomething()
</script>
