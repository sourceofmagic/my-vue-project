<script setup>
import { ref } from 'vue';
import ArticleList from '../components/ArticleList.vue';
import useArticleStore from '../store';
import MenuBar from 'primevue/menubar';
import 'primeicons/primeicons.css';
import Button from 'primevue/button';
import Dialog from 'primevue/dialog';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';

const store = useArticleStore();
await store.fetchArticles();
const visible = ref(false);

async function fetchAgain()
{
    console.log("Загрузочка...");
    store.reloadFlag += 1;
}

const openDialog = () => {
    visible.value = true;
}

const menuItems = ref([
    {
        label: 'На главную',
        icon: 'pi pi-home',
        to: '/'
    },
    {
        label: 'О нас',
        icon: 'pi pi-info',
        to: '/about'
    },
    {
        label: 'Добавить новую статью',
        icon: 'pi pi-star',
        to: '/new'
    }
]);
</script>

<template>
    <div v-if="store.articles.length">
        <h1 class="flex">Главная Страница</h1>
        <div class="flex flex-column md:flex-row">
            <aside class="w-full md:w-20rem p-4">
                <MenuBar :model="menuItems" class="flex flex-row md:flex-column gap-1">
                    <template #item="{ item, props }">
                        <RouterLink v-if="item.to" v-slot="{href, navigate}" :to="item.to" custom >
                            <a :href="href" @click="navigate" :class="props.class">
                                <span :class="item.icon" /> | 
                                <span>{{ item.label }}</span>
                            </a>
                        </RouterLink>
                    </template>
                </MenuBar>
            </aside>
            <main class="flex flex-column gap-3 flex-1 p-2">
                <p>Список статей:</p>
                <div v-if="store.articles.length"><ArticleList /></div>
                <Button label="Открыть окно статистики" icon="pi pi-info-circle" @click="openDialog"/>
            </main>
        </div>
        <Dialog
            v-model:visible="visible"
            header="Общая информация по статьям"
            :modal="true"
            >
            <div class="dialog-content">
                <p>Количество статей: {{ store.articles.length }}</p>
                <p>Самый свежий автор: {{ store.articles[store.articles.length-1].author }}</p>
                <DataTable :value="store.articles" stripedRows tableStyle="min-width: 50rem">
                    <template #header>
                        <p>Краткая таблица статей:</p>
                    </template>
                    <Column field="title" header="Название" />
                    <Column field="author" header="Автор" />
                    <Column field="date" header="Дата публикации" />
                </DataTable>
            </div>
        </Dialog>
    </div>
    <div v-else>
        <p>Загрузка завершилась с ошибкой. {{ store.errorMsg }}</p><br />
        <Button label="Повторить" icon="pi pi-spin pi-spinner" @click="fetchAgain"></Button>
    </div>
</template>