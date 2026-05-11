import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateCurrentUser as updateCurrentUserApi } from '../../services/apiAuth';
import toast from 'react-hot-toast';

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const { mutate: updateUser, isLoading: isUpdatingUser } = useMutation({
    mutationFn: updateCurrentUserApi,
    onSuccess: () => {
      toast.success('Account successfuly updated');
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: () => toast.error('Account update failed'),
  });

  return { updateUser, isUpdatingUser };
}
