import { useMutation } from '@tanstack/react-query';
import { login as loginApi } from '../../services/apiAuth';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';

export function useLogin() {
  const navigate = useNavigate();

  const { mutate: login, isLoading: isLoggingIn } = useMutation({
    mutationFn: loginApi,
    onSuccess: () => {
      navigate('/dashboard');
    },
    onError: () => {
      toast.error('Privided email or password are incorrect');
    },
  });

  return { login, isLoggingIn };
}
