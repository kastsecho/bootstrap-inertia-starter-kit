import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export { default as Pagination } from './Pagination.vue';
export { default as PaginationItem } from './PaginationItem.vue';
export { default as PaginationLink } from './PaginationLink.vue';
export { default as PaginationList } from './PaginationList.vue';
export { default as PaginationPage } from './PaginationPage.vue';
export { usePaginator } from './usePaginator';

export const paginationVariants = cva('pagination', {
    variants: {
        theme: {
            default: 'theme-primary',
            accent: 'theme-accent',
            success: 'theme-success',
            danger: 'theme-danger',
            warning: 'theme-warning',
            info: 'theme-info',
            inverse: 'theme-inverse',
            secondary: 'theme-secondary',
        },
    },
    defaultVariants: {
        theme: 'inverse',
    },
});
export type PaginationVariants = VariantProps<typeof paginationVariants>;
