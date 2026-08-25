/**Library */
import { useMutation } from '@tanstack/react-query';

/**Local Imports */
import { registerComplaint } from './raiseComplaint.api';

/**Types */
import type {
    RegisterComplaintMutationParams,
    RegisterComplaintResponse,
} from '../model/raiseComplaint.model';

export const useRegisterComplaintMutation = () =>
    useMutation<
        RegisterComplaintResponse,
        Error,
        RegisterComplaintMutationParams
    >({
        mutationFn: registerComplaint,
    });
