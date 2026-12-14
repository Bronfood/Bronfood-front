import { useEffect, useRef } from 'react';

export function useInfiniteScroll(hasNextPage: boolean, isFetchingNextPage: boolean, fetchNextPage: () => void) {
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const triggerElement = triggerRef.current;
        if (!triggerElement || !hasNextPage || isFetchingNextPage) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) fetchNextPage();
            },
            { threshold: 0.1 }
        );

        observer.observe(triggerElement);
        return () => observer.unobserve(triggerElement);
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    return triggerRef;
}
