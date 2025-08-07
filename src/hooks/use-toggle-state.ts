import { useState } from 'react';

// const [showModal, openModal, closeModal, toggleModal] = useToggleState()
// or
// const { state, open, close, toggle } = useToggleState()

type UseToggleStateReturn = [boolean, () => void, () => void, () => void] & {
  state: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

const useToggleState = (initialState = false): UseToggleStateReturn => {
  const [state, setState] = useState<boolean>(initialState);

  const close = () => setState(false);
  const open = () => setState(true);
  const toggle = () => setState(s => !s);

  const hookData = [state, open, close, toggle] as UseToggleStateReturn;
  hookData.state = state;
  hookData.open = open;
  hookData.close = close;
  hookData.toggle = toggle;
  return hookData;
};

export default useToggleState;
