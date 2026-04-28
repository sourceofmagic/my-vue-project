<script setup>
import Article from '../components/Article.vue';
import { useArticleStore } from '../store';
import { useRoute } from 'vue-router';
import Button from 'primevue/button';

const store = useArticleStore()
const route = useRoute()
const id = Number(route.params.id);

const article = store.articles.find( a => Number(a.id) === Number(id))

</script>

<template>
    <div class="art" v-if="article">
        <Article 
            :key="article.id"
            :title="article.title"
            :author="article.author"
            :body="article.body"
            :date="article.date"
            :isPublished="article.isPublished"
            :image="article.image"
            
        />
        <div class="buttons">
            <Button label="Сменить статус публикации" icon="pi pi-arrow-right-arrow-left" @click="store.changeStatus(Number(article.id))"></Button>
            <RouterLink to="/">Назад на главную</RouterLink>
        </div>
    </div>
    <div v-else class="notfound">
        <p>Статья не найдена</p>
        <RouterLink to="/">Назад на главную</RouterLink>
    </div>
</template>

<style scoped>
.buttons{
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 1em;
}
</style>