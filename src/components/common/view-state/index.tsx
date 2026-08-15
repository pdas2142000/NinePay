/**Components */
import InternalError from '@comp/internal-error';

type DataStateWrapperProps = {
    isLoading?: boolean;
    isError?: boolean;
    isEmpty?: boolean;
    loadingComponent?: React.ReactNode;
    errorComponent?: React.ReactNode;
    emptyComponent?: React.ReactNode;
    children: React.ReactNode;
};

const DataStateWrapper = ({
    isLoading,
    isError,
    isEmpty,
    loadingComponent,
    errorComponent = <InternalError />,
    emptyComponent,
    children,
}: DataStateWrapperProps) => {
    if (isLoading) return loadingComponent;

    if (isError) return errorComponent;

    if (isEmpty) return emptyComponent;

    return <>{children}</>;
};

export default DataStateWrapper;
