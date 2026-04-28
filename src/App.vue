<script setup>
import useArticleStore from './store';
import Button from 'primevue/button';
import ConfirmDialog from 'primevue/confirmdialog';
import Toast from 'primevue/toast';

const store = useArticleStore();

function abortOperation()
{
    store.abortFetch();
}

</script>
<template>
    <RouterView v-slot="{ Component }">
        <template v-if="Component">
            <Suspense :key="store.reloadFlag">
                <component :is="Component"></component>
                <template #fallback>
                    <div class="loading">
                        <p>Загрузка...</p>
                        <div class="circle"></div>
                        <Button label="Отмена" severity="secondary" icon="pi pi-times" @click="abortOperation" />
                    </div>
                </template>
            </Suspense>
        </template>
    </RouterView>
    <ConfirmDialog />
    <Toast />
</template>

<style scoped>
.loading{
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    height: 50em;
    gap: 3em;
}
.circle{
    width: 50px;
    height: 50px;
    border: 5px solid;
    border-color: rgba(14, 212, 106, 0,5);
    border-top: 5px solid;
    border-top-color: rgba(8, 239, 181, 1);
    border-radius: 50%;
    animation: spin 1.5s linear infinite;
}
@keyframes spin{
    from{
        transform: rotate(0deg);
    }
    to{
        transform: rotate(360deg);
    }
}
</style>