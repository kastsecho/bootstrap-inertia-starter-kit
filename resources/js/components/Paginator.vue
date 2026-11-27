<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { ChevronLeft, ChevronRight } from '@lucide/vue';
import type { PaginationVariants } from '@/components/ui/pagination';
import {
    Pagination,
    PaginationItem,
    PaginationLink,
    PaginationList,
    PaginationPage,
    usePaginator,
} from '@/components/ui/pagination';
import type { PaginationMeta } from '@/types';

const props = defineProps<{
    meta: PaginationMeta;
    theme?: PaginationVariants['theme'];
}>();

const {
    hasPages,
    elements,
    onFirstPage,
    previousPageUrl,
    hasMorePages,
    nextPageUrl,
    firstItem,
    lastItem,
    total,
} = usePaginator(() => props.meta);
</script>

<template>
    <Pagination
        v-if="hasPages"
        class="d-flex justify-content-between justify-items-center"
    >
        <div class="d-flex justify-content-between flex-fill sm:d-none">
            <PaginationList class="mb-0" :theme="theme">
                <!-- Previous Page Link -->
                <PaginationItem v-slot="{ disabled }" :disabled="onFirstPage">
                    <PaginationPage v-if="disabled">Previous</PaginationPage>
                    <PaginationLink v-else as-child>
                        <Link :href="previousPageUrl" rel="prev">Previous</Link>
                    </PaginationLink>
                </PaginationItem>

                <!-- Next Page Link -->
                <PaginationItem v-slot="{ disabled }" :disabled="!hasMorePages">
                    <PaginationLink v-if="!disabled" as-child>
                        <Link :href="nextPageUrl" rel="next">Next</Link>
                    </PaginationLink>
                    <PaginationPage v-else>Next</PaginationPage>
                </PaginationItem>
            </PaginationList>
        </div>

        <div
            class="d-none sm:flex-fill sm:d-flex sm:align-items-center sm:justify-content-between"
        >
            <div class="small fg-secondary">
                Showing
                <span class="fw-semibold fg-1">{{ firstItem }}</span>
                to
                <span class="fw-semibold fg-1">{{ lastItem }}</span>
                of
                <span class="fw-semibold fg-1">{{ total }}</span>
                results
            </div>

            <div>
                <PaginationList class="mb-0" :theme="theme">
                    <!-- Previous Page Link -->
                    <PaginationItem
                        v-slot="{ disabled, label }"
                        :disabled="onFirstPage"
                        label="Previous"
                    >
                        <PaginationPage v-if="disabled">
                            <ChevronLeft class="icon-sm" />
                        </PaginationPage>
                        <PaginationLink v-else as-child>
                            <Link
                                :href="previousPageUrl"
                                rel="prev"
                                :aria-label="label"
                            >
                                <ChevronLeft class="icon-sm" />
                            </Link>
                        </PaginationLink>
                    </PaginationItem>

                    <!-- Pagination Elements -->
                    <PaginationItem
                        v-for="(element, index) in elements"
                        :key="index"
                        v-slot="{ active, disabled }"
                        :active="element.active"
                        :disabled="!element.page"
                    >
                        <!-- "Three Dots" Separator -->
                        <PaginationPage v-if="disabled">
                            {{ element.label }}
                        </PaginationPage>

                        <!-- Array Of Links -->
                        <PaginationPage v-else-if="active">
                            {{ element.label }}
                        </PaginationPage>
                        <PaginationLink v-else as-child>
                            <Link :href="element.url!">
                                {{ element.label }}
                            </Link>
                        </PaginationLink>
                    </PaginationItem>

                    <!-- Next Page Link -->
                    <PaginationItem
                        v-slot="{ disabled, label }"
                        :disabled="!hasMorePages"
                        label="Next"
                    >
                        <PaginationLink v-if="!disabled" as-child>
                            <Link
                                :href="nextPageUrl"
                                rel="next"
                                :aria-label="label"
                            >
                                <ChevronRight class="icon-sm" />
                            </Link>
                        </PaginationLink>
                        <PaginationPage v-else>
                            <ChevronRight class="icon-sm" />
                        </PaginationPage>
                    </PaginationItem>
                </PaginationList>
            </div>
        </div>
    </Pagination>
</template>
