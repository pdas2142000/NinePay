import { useForm } from "react-hook-form";

const useWalletViewModels = () => {
    const {control} = useForm()
    /**
     * Return
     */
    return {control};
};

export default useWalletViewModels;
 