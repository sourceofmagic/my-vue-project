<script setup>
import { ref } from 'vue'

import { useArticleStore } from '../store';
import { useRouter } from 'vue-router';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import DatePicker from 'primevue/datepicker';
import Checkbox from 'primevue/checkbox';
import { useConfirm } from 'primevue/useconfirm';
import { useToast } from 'primevue/usetoast';

const confirm = useConfirm();
const toast = useToast();

const store = useArticleStore();
const router = useRouter();

const props = defineProps({
    title: String,
    body: String,
    author: String,
    date: Date,
    isPublished: Boolean,
    image: String
});

let article = ref({
    title: props.title,
    body: props.body,
    author: props.author,
    date: props.date,
    isPublished: props.isPublished,
    image: props.image
});

const addArticleAndGoBack = () => {
    confirm.require({
        message: 'Добавить статью в список?',
        header: 'Подтвердите загрузку статьи',
        icon: 'pi pi-exclamation-triangle',
        rejectProps: {
            label: 'Отмена',
            severity: 'secondary'
        },
        acceptProps: {
            label: 'Добавить',
            severity: 'primary'
        },
        accept: () => {
            toast.add({
                severity: 'success',
                summary: 'Статья добавлена!',
                life: 3000
            });
            store.addArticle(article.value);
            router.push('/')
        },
        reject: () => {
            toast.add({
                severity: 'info',
                summary: 'Отправка отменена!',
                life: 3000
            });
        }
    })
}
</script>


<template>
    <div class="formbox">    
        <form action="/submit" method="post">
            <div class="formelement">
                <label for="article-title">Название статьи: </label>
                <br />
                <InputText id="article-title" type="text" v-model="article.title" placeholder="Название статьи" required />
            </div>
            <div class="formelement">
                <label for="article-text">Вставьте текст статьи: </label>
                <br />
                <Textarea id="article-text" v-model="article.body" placeholder="Текст статьи" autoResize rows="3" required />
            </div>
            <div class="formelement">
                <label for="article-author">Введите автора статьи:</label>
                <br />
                <InputText id="article-author" type="text" v-model="article.author" placeholder="Автор" required />
            </div>
            <div class="formelement">
                <label for="article-data">Дата публикации</label>
                <br />
                <DatePicker v-model="article.date" dateFormat="dd.mm.yy" showIcon fluid iconDisplay="input"/>
            </div>
            <div class="formelement">
                <label>
                    <Checkbox v-model="article.isPublished" binary />
                    Опубликовано
                </label>
            </div>
            <div class="formelement">
                <label for="article-image">Ссылка на изображение: </label>
                <br />
                <InputText id="article-image" type="text" v-model="article.image" required />
            </div>
            <div><Button label="Добавить" severity="primary" icon="pi pi-check" @click="addArticleAndGoBack"></Button></div>
            <div><RouterLink to='/'>На главную</RouterLink></div>
        </form>
    </div>
</template>

<style scoped>
.formbox{
    padding: 3em;
}
form{
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 0 auto;
    gap: 1em;
}
@media (min-width: 1024px){
    .formbox{
        width: 50em;
    }
    
}
</style>