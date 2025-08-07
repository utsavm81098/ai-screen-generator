import { api } from '@/api';
import { apiAsyncHandler } from '../../../utils/helper';
import { showNotification } from '@mantine/notifications';
import useToggleState from '../../../hooks/use-toggle-state';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { generateScreenSchema } from '../../../utils/validations';
import { zodResolver } from '@hookform/resolvers/zod';

export interface ScreenPrompt {
  page_title: string;
  description?: string;
  detail?: string;
  [key: string]: any;
}

interface UseGenerateDetailProps {
  generatedPrompt: string;
  slug: string;
}

interface UseGenerateDetailResult {
  parsedPrompt: ScreenPrompt[];
  handleCallFetch: (params: {
    page_title: string;
    parsedTheme: any;
    parsedLayout: any;
  }) => Promise<void>;
  loading: boolean;
  onSubmit: (data: any) => Promise<void>;
  methods: ReturnType<typeof useForm<{ prompt: string }>>;
  reset: ReturnType<typeof useForm<{ prompt: string }>>['reset'];
  editModal: { open: boolean; page_title: string };
  setEditModal: React.Dispatch<
    React.SetStateAction<{ open: boolean; page_title: string }>
  >;
  editLoading: boolean;
  setCopiedIdx: React.Dispatch<React.SetStateAction<number | null>>;
  copiedIdx: number | null;
}

const useGenerateDetail = ({
  generatedPrompt,
  slug,
}: UseGenerateDetailProps): UseGenerateDetailResult => {
  const parsedGeneratedPrompt = useMemo(() => {
    let parsed = generatedPrompt;
    for (let i = 0; i < 2; i++) {
      if (typeof parsed === 'string') {
        try {
          parsed = JSON.parse(parsed);
        } catch {
          return [];
        }
      }
    }
    return Array.isArray(parsed) ? parsed : [];
  }, [generatedPrompt]);

  const [loading, setLoading, unsetLoading] = useToggleState();
  const [editLoading, setEditLoading, unsetEditLoading] = useToggleState();
  const [editModal, setEditModal] = useState({ open: false, page_title: '' });

  const [parsedPrompt, setParsedPrompt] = useState<ScreenPrompt[]>(
    parsedGeneratedPrompt as ScreenPrompt[]
  );
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  // const [loadingItem, setLoadingItem] = useState<string | null>(null);

  const initialValues = {
    prompt: '',
  };

  const methods = useForm<{ prompt: string }, any, { prompt: string }>({
    defaultValues: initialValues,
    resolver: zodResolver(generateScreenSchema),
    mode: 'onChange',
  });

  const { reset } = methods;

  const onSubmit = async (_data: any) => {
    const { prompt } = _data;
    const { page_title } = editModal;
    if (prompt?.trim() !== '') {
      setEditLoading();
      const currentScreen = parsedPrompt.find(
        item => item.page_title === page_title
      );
      if (currentScreen && Object.keys(currentScreen).length) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { detail, ...screenWithoutDetail } = currentScreen;
        try {
          const response = await fetch('/api/generate-detail', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              currentScreen: screenWithoutDetail,
              editDetail: prompt,
            }),
          });
          if (response.ok) {
            const result = await response.json();
            if (result?.data) {
              setParsedPrompt(prev =>
                prev.map(item =>
                  item.page_title === page_title
                    ? { ...item, detail: result.data }
                    : item
                )
              );
              const promptValue = {
                title: page_title,
                detail: result.data,
              };
              await apiAsyncHandler(
                async () => {
                  return await api.screenDetails.update({
                    id: slug,
                    data: promptValue,
                  });
                },
                () => {
                  showNotification({
                    title: 'Error',
                    message: 'Failed to update screen details.',
                    position: 'top-right',
                    color: 'red',
                  });
                }
              );
            } else {
              showNotification({
                title: 'Error',
                message: 'Failed to generate prompt.',
                position: 'top-right',
                color: 'red',
              });
            }
          } else {
            showNotification({
              title: 'Error',
              message: 'Failed to generate prompt.',
              position: 'top-right',
              color: 'red',
            });
          }
        } catch (error) {
          console.error('Error fetching screen details:', error);
          showNotification({
            title: 'Error',
            message: 'Failed to generate prompt.',
            position: 'top-right',
            color: 'red',
          });
        } finally {
          unsetEditLoading();
          setEditModal({ open: false, page_title: '' });
          reset();
        }
      }
    }
  };

  const handleCallFetch = async ({
    page_title,
    parsedTheme,
    parsedLayout,
  }: {
    page_title: string;
    parsedTheme: any;
    parsedLayout: any;
  }) => {
    setLoading();
    const currentScreen = parsedPrompt.find(
      item => item.page_title === page_title
    );
    if (currentScreen && Object.keys(currentScreen).length) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { detail, ...screenWithoutDetail } = currentScreen;
      const promptValue = {
        ...screenWithoutDetail,
        layout: { ...parsedLayout },
        theme: { ...parsedTheme },
      };
      try {
        const response = await fetch('/api/generate-detail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ currentScreen: promptValue }),
        });
        if (response.ok) {
          const result = await response.json();
          if (result?.data) {
            setParsedPrompt(prev =>
              prev.map(item =>
                item.page_title === page_title
                  ? { ...item, detail: result.data }
                  : item
              )
            );
            const promptValue = {
              title: page_title,
              detail: result.data,
            };
            await apiAsyncHandler(
              async () => {
                return await api.screenDetails.update({
                  id: slug,
                  data: promptValue,
                });
              },
              () => {
                showNotification({
                  title: 'Error',
                  message: 'Failed to update screen details.',
                  position: 'top-right',
                  color: 'red',
                });
              }
            );
          } else {
            showNotification({
              title: 'Error',
              message: 'Failed to generate prompt.',
              position: 'top-right',
              color: 'red',
            });
          }
        } else {
          showNotification({
            title: 'Error',
            message: 'Failed to generate prompt.',
            position: 'top-right',
            color: 'red',
          });
        }
      } catch (error) {
        console.error('Error fetching screen details:', error);
        showNotification({
          title: 'Error',
          message: 'Failed to generate prompt.',
          position: 'top-right',
          color: 'red',
        });
      } finally {
        unsetLoading();
      }
    }
  };

  return {
    parsedPrompt,
    handleCallFetch,
    loading,
    onSubmit,
    methods,
    reset,
    editModal,
    setEditModal,
    editLoading,
    setCopiedIdx,
    copiedIdx,
  };
};

export default useGenerateDetail;
