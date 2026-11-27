<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui';
import { Primitive } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import type { PaginationVariants } from '@/components/ui/pagination';
import { paginationVariants } from '@/components/ui/pagination';
import { cn } from '@/lib/utils';

interface Props extends PrimitiveProps {
    theme?: PaginationVariants['theme'];
    class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<Props>(), {
    as: 'ul',
});
</script>

<template>
    <Primitive
        data-slot="pagination"
        :as="as"
        :as-child="asChild"
        :class="cn(paginationVariants({ theme }), props.class)"
    >
        <slot />
    </Primitive>
</template>
