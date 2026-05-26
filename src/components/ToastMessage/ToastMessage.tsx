import React from 'react';

import styles from './ToastMessage.module.scss';

interface ToastButton {
  caption: string;
  handler: () => void;
}

interface ToastMessageProps {
  closeToast?: () => void;
  title: string;
  buttons: ToastButton[];
  warning: boolean;
}

export const ToastMessage: React.FC<ToastMessageProps> = ({
  closeToast,
  title,
  buttons,
  warning
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>
        <span>{`${warning ? '⚠️' : ''} ${title}`}</span>
      </div>
      <div className={styles.buttonsWrapper}>
        {buttons.map((button, index) => {
          const buttonClickHandler = () => {
            if (button.handler) {
              button.handler();
            }
            if (closeToast) {
              closeToast();
            }
          };

          return (
            <button
              key={`${button.caption}-${index}`}
              onClick={buttonClickHandler}
              className={`${styles.button} ${styles.regular}`}
            >
              {button.caption}
            </button>
          );
        })}
      </div>
    </div>
  );
};
