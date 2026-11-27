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
        data-slot="breadcrumb-page"
        :class="cn('breadcrumb-link', 'active', props.class)"
        href="#"
    >
        <slot />
    </Link>
</template>
