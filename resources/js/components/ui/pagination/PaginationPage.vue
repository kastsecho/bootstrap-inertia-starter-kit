<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{
    class?: HTMLAttributes['class'];
}>();
</script>

<template>
    <Link
        data-slot="pagination-page"
        :class="cn('page-link', props.class)"
        href="#"
    >
        <slot />
    </Link>
</template>
