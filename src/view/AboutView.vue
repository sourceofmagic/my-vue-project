<script setup>
import Carousel from 'primevue/carousel';
import OrderList from 'primevue/orderlist';
import { useArticleStore } from '../store';
import Image from 'primevue/image';

const store = useArticleStore();

</script>

<template>
   <div class="flex flex-column align-items-center gap-3 justify-content-center">
      <aside class="flex flex-column">
         <h1> Страница о нас</h1>
         <RouterLink to='/'>На главную</RouterLink>
      </aside>
      <main>
         <Carousel :value="store.articles" :numVisible="3" :numScroll="1">
            <template #item="{ data }">
               <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                     <Image :src="data.image" alt="Image" width="100%" preview />
                     <h3>{{ data.title }}</h3>
                     <p>{{ data.date }}</p>
               </div>
            </template>
         </Carousel>
         <OrderList v-model="store.articles" dataKey="id" breakpoint="575px" pt:pcListbox:root="w-full sm:w-56">
            <template #option="{ option }">
               {{ option.title }}
            </template>
         </OrderList>
      </main>
   </div>
</template>