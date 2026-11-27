import type { MaybeRefOrGetter } from 'vue';
import { computed, toValue } from 'vue';
import type { PaginationMeta } from '@/types';

export function usePaginator(source: MaybeRefOrGetter<PaginationMeta>) {
    const meta = computed(() => toValue(source));

    const hasPages = computed(() => meta.value.last_page !== 1);
    const links = computed(() => meta.value.links ?? []);
    const elements = computed(() => links.value.slice(1, -1));

    const onFirstPage = computed(() => meta.value.current_page === 1);
    const previousPageUrl = computed(() => links.value[0]?.url ?? '');

    const hasMorePages = computed(
        () => meta.value.current_page < meta.value.last_page,
    );
    const nextPageUrl = computed(
        () => links.value[links.value.length - 1]?.url ?? '',
    );

    const firstItem = computed(() => meta.value.from);
    const lastItem = computed(() => meta.value.to);
    const total = computed(() => meta.value.total);

    return {
        hasPages,
        elements,
        onFirstPage,
        previousPageUrl,
        hasMorePages,
        nextPageUrl,
        firstItem,
        lastItem,
        total,
    };
}
