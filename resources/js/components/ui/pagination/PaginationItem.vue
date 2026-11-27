<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui';
import { Primitive } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

interface Props extends PrimitiveProps {
    active?: boolean;
    disabled?: boolean;
    label?: string;
    class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<Props>(), {
    as: 'li',
});
</script>

<template>
    <Primitive
        data-slot="pagination-item"
        :as="as"
        :as-child="asChild"
        :aria-current="active ? 'page' : undefined"
        :aria-disabled="disabled ? 'true' : undefined"
        :aria-label="disabled ? label : undefined"
        :class="cn('page-item', { active, disabled }, props.class)"
    >
        <slot :active="active" :disabled="disabled" :label="label" />
    </Primitive>
</template>
