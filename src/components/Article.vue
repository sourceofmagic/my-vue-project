<script setup>

import { computed } from 'vue'

import { useRoute } from 'vue-router'

import Card from 'primevue/card';

import Image from 'primevue/image';

const route = useRoute();

const props = defineProps({
  id: String,
  title: String,
  author: String,
  body: String,
  date: String,
  isPublished: Boolean,
  image: String
})

const authorStyles = computed( () => {
  return { fontFamily: props.isPublished ? "Inter, 'Segoe UI', Roboto" : "'Times New Roman', Times, serif",
      fontWeight: props.isPublished ? "bold" : "normal",
      fontStyle: props.isPublished ? "normal" : "italic"
    }
  })

const upperAuthorName = computed(() => {
  return props.author.toUpperCase()
})

</script>

<template>
  <Card :class="{ published : isPublished, notpublished : !isPublished }">
    <template #header>
      <Image :src="props.image" alt="Image" width="100%" preview />
    </template>
    <template #title>{{ title }}</template>
    <template #content>
      <p>{{ body }}</p>
    </template>
    <template #footer>
      <h3 :style = "authorStyles">
          Автор: {{ upperAuthorName }}</h3>
      <p v-if="isPublished">Дата публикации: {{ date }}</p>
      <div v-if="route.path === '/'"><RouterLink name="gotoarticle" :to="`/article/${Number(props.id)}`">Перейти на страницу статьи</RouterLink></div>
    </template>
  </Card>
</template>

<style scoped>
.article {
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin: 2px;
  color: red;
  border-style: groove;
  border-color: red;
}
.published
{
  color: green;
}
.notpublished
{
  color: red;
}
</style>