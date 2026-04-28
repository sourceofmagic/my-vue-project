import { defineStore } from 'pinia'
import { reactive, ref  } from 'vue'
import { getArticles } from '../services'


export const useArticleStore = defineStore('article-store', () => {
    let articles = reactive([])
    const loaded = ref(false)
    let controller = null;
    let reloadFlag = ref(0);
    let errorMsg = ref("");
    async function fetchArticles() 
    {
        if(loaded.value)
            return;
        controller = new AbortController();

        await getArticles(controller)
        .then(response => response.json())
        .then(art => this.articles.push(...art))
        .catch((error) => {
            console.log("ОШибка: ", error);
            if(error.name === 'AbortError')
                errorMsg.value = 'Вы отменили операцию';
            else if (error.name === 'TimeoutError')
                errorMsg.value = 'Превышено время ожидания от сервера.';
            console.log("Вывод: ", errorMsg.value);
        });

        if(articles.length !== 0)
            loaded.value = true;

        console.log(articles.length);
    }
    function addArticle(article) 
    {
        let last_id = this.articles.length;
        let newArticle = {
            id: String(last_id + 1),
            ...article,
            date: dateFormater(article.date)
        }
        this.articles.push(newArticle);
        console.log(article.title);
    }
    function changeStatus(id)
    {
        articles[id-1].isPublished = !articles[id-1].isPublished;
        const now = new Date();
        articles[id-1].date = dateFormater(now);
    }
    function dateFormater(date1)
    {
        const day = date1.getDate();
        const month = date1.getMonth() + 1;
        const year = date1.getFullYear();
        return `${day > 9 ? day : "0"+day}.${month > 9 ? month : "0"+month}.${year}`
    }
    function abortFetch()
    {
        if(controller)
            controller.abort();
        controller = null;
        articles.length = 0;
    }

    return { articles, controller, reloadFlag, errorMsg, fetchArticles, addArticle, changeStatus, abortFetch } 
})

export default useArticleStore;