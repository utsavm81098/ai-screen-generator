'use client';
import React, { Fragment } from 'react';
import { Box, Text, Textarea, Button } from '@mantine/core';
import { Form, Modal } from '../../../components';
import { Controller } from 'react-hook-form';
import DashboardCard from './components/dashboard-card';
import useGenerateScreen from './useGenerateScreen';

type Screen = {
  _id: string;
  prompt: string;
  name: string;
};

interface RootProps {
  result: Screen[];
}

export default function Root({ result }: RootProps) {
  const {
    methods,
    onSubmit,
    reset,
    loading,
    unsetLoading,
    showModal,
    openModal,
    closeModal,
  } = useGenerateScreen();

  return (
    <Fragment>
      <Box style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button onClick={openModal}>Generate Screens</Button>
      </Box>
      {!result || result?.length === 0 ? null : (
        <Box mt='md'>
          <Text fw={700} size='lg' mb='xs' c='var(--mantine-color-primary)'>
            List Screens
          </Text>
          <DashboardCard {...{ screens: result }} />
        </Box>
      )}

      {showModal ? (
        <Modal
          opened={showModal}
          onClose={() => {
            closeModal();
            unsetLoading();
            reset();
          }}
          title='Generate Screens'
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
                    placeholder='Ask anything...'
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
            <Box
              mt='lg'
              style={{ display: 'flex', justifyContent: 'flex-end' }}
            >
              <Button type='submit' loading={loading} disabled={loading}>
                Submit
              </Button>
            </Box>
          </Form>
        </Modal>
      ) : null}
    </Fragment>
  );
}
