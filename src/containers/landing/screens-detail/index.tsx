'use client';
import {
  Accordion,
  Button,
  CloseButton,
  Group,
  Stack,
  Text,
  Textarea,
  Tooltip,
} from '@mantine/core';
import { ICONS } from '../../../assets/icons';
import Icon from '../../../assets/icons/icon';
import React, { useMemo } from 'react';
import useGenerateDetail from './useGenerateDetail';
import { Form, Modal } from '../../../components';
import { Controller } from 'react-hook-form';
import Markdown from './components/markdown';
import ThemeLayoutInfo from './components/theme-layout-info';
import { layout, theme } from '../../../utils/buildPrompt';

interface ScreensDetailProps {
  data: {
    prompt?: string;
    generatedPrompt?: string;
    defaultLayout?: string;
    defaultTheme?: string;
  };
  slug: string;
}

const AccordionLabel: React.FC<{
  page_title: string;
  description?: string;
}> = ({ page_title, description }) => (
  <Group wrap='nowrap'>
    <Icon component={ICONS.IconListDetails} size={15} />
    <div>
      <Text>{page_title}</Text>
      <Text size='sm' c='dimmed' fw={400}>
        {description}
      </Text>
    </div>
  </Group>
);

const ScreensDetail: React.FC<ScreensDetailProps> = ({ data, slug }) => {
  const { prompt, generatedPrompt, defaultLayout, defaultTheme } = data || {};

  const parsedTheme =
    typeof defaultTheme === 'string' ? JSON.parse(defaultTheme) : theme;
  const parsedLayout =
    typeof defaultLayout === 'string' ? JSON.parse(defaultLayout) : layout;
  const {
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
  } = useGenerateDetail({
    generatedPrompt: generatedPrompt ?? '',
    slug,
  });
  console.log('parsedPrompt: ', parsedPrompt);

  const accordionItems = useMemo(() => {
    if (!parsedPrompt || !Array.isArray(parsedPrompt) || !parsedPrompt.length)
      return null;
    return parsedPrompt.map(({ page_title, description, detail }, idx) => (
      <Accordion.Item key={idx} value={page_title || `screen-${idx}`}>
        <Accordion.Control>
          <AccordionLabel {...{ page_title, description }} />
        </Accordion.Control>
        <Accordion.Panel>
          {detail ? (
            <Stack
              style={{
                padding: '0px 2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <Markdown detail={detail} />
              <Stack
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: '0.5rem',
                  alignItems: 'center',
                }}
              >
                <Tooltip label='Copy' position='bottom'>
                  <CloseButton
                    className='custom-close-btn'
                    icon={
                      copiedIdx === idx ? (
                        <Icon component={ICONS.IconCheck} size={20} />
                      ) : (
                        <Icon component={ICONS.IconCopy} size={20} />
                      )
                    }
                    onClick={() => {
                      if (detail) {
                        navigator.clipboard.writeText(detail);
                        setCopiedIdx(idx);
                        setTimeout(() => setCopiedIdx(null), 3000);
                      }
                    }}
                  />
                </Tooltip>
                <Tooltip label='Regenerate' position='bottom'>
                  <CloseButton
                    className='custom-close-btn'
                    icon={<Icon component={ICONS.IconRefresh} size={20} />}
                    onClick={() =>
                      setEditModal(prev => ({
                        ...prev,
                        open: true,
                        page_title: page_title,
                      }))
                    }
                  />
                </Tooltip>
              </Stack>
            </Stack>
          ) : (
            <Button
              type='submit'
              onClick={() =>
                handleCallFetch({ page_title, parsedTheme, parsedLayout })
              }
              loading={loading}
              disabled={loading}
            >
              Generate prompt
            </Button>
          )}
        </Accordion.Panel>
      </Accordion.Item>
    ));
  }, [
    parsedPrompt,
    copiedIdx,
    loading,
    setCopiedIdx,
    setEditModal,
    handleCallFetch,
    parsedTheme,
    parsedLayout,
  ]);

  return (
    <Stack gap='lg'>
      <ThemeLayoutInfo {...{ prompt, parsedTheme, parsedLayout }} />
      <Accordion variant='contained'>
        {accordionItems ? (
          accordionItems
        ) : (
          <Accordion.Item value='no-screens'>
            <Accordion.Control
              icon={<Icon component={ICONS.IconListDetails} size={15} />}
            >
              No screens found
            </Accordion.Control>
            <Accordion.Panel>
              {typeof parsedPrompt === 'string'
                ? parsedPrompt
                : 'No valid screen data.'}
            </Accordion.Panel>
          </Accordion.Item>
        )}
      </Accordion>
      {editModal?.open ? (
        <Modal
          opened={editModal?.open}
          onClose={() => {
            setEditModal({ open: false, page_title: '' });
            reset();
          }}
          title='Regenerate Screen Content'
          closeOnClickOutside={false}
        >
          <Form {...{ methods, onSubmit }}>
            <Controller
              name='prompt'
              control={methods.control}
              render={({ field }) => (
                <div>
                  <Textarea
                    {...field}
                    label='Prompt'
                    labelProps={{
                      style: { fontSize: 'var(--mantine-font-size-sm)' },
                    }}
                    size='md'
                    autoFocus
                    autosize
                    placeholder='Describe changes or enter a new prompt for this screen..'
                    minRows={4}
                    maxRows={8}
                    error={methods.formState.errors.prompt?.message}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        methods.handleSubmit(onSubmit)();
                      }
                    }}
                  />
                  <Text
                    size='xs'
                    ta='left'
                    c={methods.formState.errors.prompt ? 'red' : 'dimmed'}
                  >
                    Press Enter to send, Shift + Enter for new line
                  </Text>
                </div>
              )}
            />
            <Stack style={{ alignItems: 'flex-end' }}>
              <Button
                type='submit'
                loading={editLoading}
                disabled={editLoading}
                style={{ marginTop: '1rem' }}
              >
                Submit
              </Button>
            </Stack>
          </Form>
          {/* <Form {...{ methods, onSubmit }}>
            <Input
              type='select'
              name='select_font_famliy'
              label='Font Family'
              placeholder='Select font family'
              data={[
                { value: 'Inter', label: 'Inter' },
                { value: 'Roboto', label: 'Roboto' },
                { value: 'Montserrat', label: 'Montserrat' },
                { value: 'Poppins', label: 'Poppins' },
                { value: 'Open Sans', label: 'Open Sans' },
                { value: 'Lato', label: 'Lato' },
                { value: 'Nunito', label: 'Nunito' },
                { value: 'Source Sans Pro', label: 'Source Sans Pro' },
              ]}
            />
            <Stack style={{ alignItems: 'flex-end' }}>
              <Button
                type='submit'
                // loading={methods.formState.isSubmitting}
                // disabled={methods.formState.isSubmitting}
                style={{ marginTop: '1rem' }}
              >
                Submit
              </Button>
            </Stack>
          </Form> */}
        </Modal>
      ) : null}
    </Stack>
  );
};

export default ScreensDetail;
