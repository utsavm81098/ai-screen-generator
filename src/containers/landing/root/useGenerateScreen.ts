import { api } from '@/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { generateScreenSchema } from '../../../utils/validations';
import useToggleState from '../../../hooks/use-toggle-state';
import useRouter from '../../../hooks/use-router';
import { apiAsyncHandler } from '../../../utils/helper';
import { showNotification } from '@mantine/notifications';
import { layout, theme } from '../../../utils/buildPrompt';

const useGenerateScreen = () => {
  const [showModal, openModal, closeModal] = useToggleState();
  const [loading, setLoading, unsetLoading] = useToggleState();
  const router = useRouter();
  const initialValues = {
    // title: '',
    prompt: '',
  };

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(generateScreenSchema),
    mode: 'onChange',
  });

  const { reset } = methods;

  const onSubmit = async (data: any) => {
    const { prompt } = data;
    if (prompt?.trim() !== '') {
      setLoading();
      try {
        const response = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ input: prompt }),
        });
        if (response.ok) {
          const result = await response.json();
          if (result?.data) {
            let generatedPrompt = result.data;
            if (
              typeof generatedPrompt === 'string' &&
              generatedPrompt.trim().startsWith('```json')
            ) {
              generatedPrompt = generatedPrompt
                .replace(/^```json\s*/i, '')
                .replace(/```$/, '')
                .trim();
              try {
                generatedPrompt = JSON.parse(generatedPrompt);
              } catch (e) {
                console.error('Error parsing JSON:', e);
                showNotification({
                  title: 'Error',
                  message:
                    generatedPrompt.error || 'Failed to generate prompt.',
                  position: 'top-right',
                  color: 'red',
                });
              }
              console.log('generatedPrompt: ', generatedPrompt);
            }
            if (!generatedPrompt?.error) {
              const promptValue = {
                prompt,
                generatedPrompt: JSON.stringify(generatedPrompt),
                defaultLayout: JSON.stringify(layout),
                defaultTheme: JSON.stringify(theme),
              };
              type ApiResponse = { status?: number; data?: any };
              const res = (await apiAsyncHandler(
                async () => {
                  return await api.screen.create({ data: promptValue });
                },
                () => {}
              )) as ApiResponse;
              const { status, data } = res || {};
              if (
                status === 201 &&
                data &&
                typeof data === 'object' &&
                data !== null &&
                '_id' in data &&
                typeof (data as { _id: string })._id === 'string'
              ) {
                reset();
                router.push(`/${(data as { _id: string })._id}`);
                closeModal();
              }
            } else {
              showNotification({
                title: 'Error',
                message: generatedPrompt.error || 'Failed to generate prompt.',
                position: 'top-right',
                color: 'red',
              });
            }
          }
        } else {
          showNotification({
            title: 'Error',
            message: 'Failed to connect to the server. Please try again later.',
            position: 'top-right',
            color: 'red',
          });
          unsetLoading();
        }
      } catch (error) {
        console.error('Error generating prompt:', error);
        showNotification({
          title: 'Error',
          message:
            error && typeof error === 'object' && 'message' in error
              ? (error as Error).message
              : 'Failed to generate prompt. Please try again.',
          position: 'top-right',
          color: 'red',
        });
      } finally {
        unsetLoading();
      }
    }
  };

  return {
    methods,
    onSubmit,
    reset,
    loading,
    unsetLoading,
    showModal,
    openModal,
    closeModal,
  };
};

export default useGenerateScreen;
