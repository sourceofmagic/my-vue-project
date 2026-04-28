<script setup>
defineProps({
    type: {
        type: String,
        default: 'submit'
    },
    value: {
        type: String,
        default: 'Добавить'
    }
})
defineEmits(['button-click'])
</script>

<template>
    <input :type="type" :value="value" v-on:click.prevent="$emit('button-click')">
</template>

<style scoped>
input{
    background-color: rgba(47, 165, 67, 0.5);
    border: none;
    color: rgb(3, 26, 7);
}
</style>