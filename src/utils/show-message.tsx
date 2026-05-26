import React from 'react';
import {toast, type ToastOptions} from 'react-toastify';

import {ToastMessage} from '../components/ToastMessage/ToastMessage';

interface ToastButton {
  caption: string;
  handler: () => void;
}

interface ShowMessageOptions {
  title: string;
  buttons: ToastButton[];
  warning?: boolean;
  toastContainerStyles?: React.CSSProperties;
}

export const showMessage = ({
  title = '',
  buttons = [],
  warning = false,
  toastContainerStyles = {}
}: ShowMessageOptions) => {
  
  const options: ToastOptions = {
    hideProgressBar: true,
    closeOnClick: false,
    autoClose: false,
    style: {
      backgroundColor: warning ? '#fde2cc' : undefined,
      ...toastContainerStyles
    }
  };

  toast(
    ({closeToast}) => (
      <ToastMessage
        title={title}
        buttons={buttons}
        warning={warning}
        closeToast={closeToast}
      />
    ),
    options
  );
};
