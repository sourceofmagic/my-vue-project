<script setup>
import Article from './Article.vue'
import { useArticleStore } from '../store'

const store = useArticleStore();

</script>

<template>
    <div v-if="store.articles.length">
        <div class="articles-grid">
            <Article 
                v-for="a in store.articles"
                :key="a.id"
                :id="a.id"
                :author="a.author"
                :title="a.title"
                :body="a.body"
                :date="a.date"
                :isPublished="a.isPublished"
                :image="a.image"
            ></Article>
        </div>
    </div>
    <p v-else>
        Нет статей в списке.
    </p>
    <!-- <RouterLink to="/new">Добавить новую статью</RouterLink> -->
</template>

<style scoped>
.articles-grid {
    display: grid;
    gap: 1em;
    grid-template-columns: 1fr;
}
h1 {
    font-weight: 500;
    font-size: 2.6rem;
    position: relative;
    top: 10px;
}
@media (min-width: 768px) {
    .articles-grid{
        grid-template-columns: repeat(3, 1fr);
        width: 50em;
    }
}
</style>