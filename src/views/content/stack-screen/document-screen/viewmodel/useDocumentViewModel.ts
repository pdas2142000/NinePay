import useScrollHandler from '@hooks/useScrollHandler';

const useDocumentViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    return { scrollY, onScroll, scrollRef };
};

export default useDocumentViewModel;
