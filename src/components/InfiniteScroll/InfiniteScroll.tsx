import { useInfiniteScroll } from '../../utils/hooks/useInfiniteScroll/useInfiniteScroll';
import Preloader from '../Preloader/Preloader';
import styles from './InfiniteScroll.module.scss';

type InfiniteScrollProps = {
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
};

export function InfiniteScroll({ hasNextPage, isFetchingNextPage, fetchNextPage }: InfiniteScrollProps) {
    const triggerRef = useInfiniteScroll(hasNextPage, isFetchingNextPage, fetchNextPage);

    if (!hasNextPage && !isFetchingNextPage) return null;

    return (
        <>
            {isFetchingNextPage && (
                <div className={styles.loader}>
                    <Preloader />
                </div>
            )}
            {hasNextPage && <div ref={triggerRef} />}
        </>
    );
}
