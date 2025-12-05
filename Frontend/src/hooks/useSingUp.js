import React from 'react'
import { signup } from '../utils/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const useSingUp = () => {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: signup,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['authUser'] }),
    });
    return { signupMutation: mutate, isPending, error };
}

export default useSingUp