import React from 'react';
import {NavLink, useLocation} from 'react-router-dom';
import clsx from 'clsx';

import styles from './MainLayout.module.scss';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({children}) => {
  const location = useLocation();

  // Динамически определяем заголовок хедера
  const getHeaderTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Журнал работ';
      case '/work-types':
        return 'Справочник видов работ';
      default:
        return 'Приложение';
    }
  };

  return (
    <div className={styles.layout}>
      {/* Боковая панель */}
      <aside className={styles.sidebar}>
        <h2>Учёт работ v1.0</h2>
        <nav>
          <NavLink 
            to="/" 
            className={({isActive}) => clsx(styles.navLink, {[styles.activeLink]: isActive})}
          >
            Журнал работ
          </NavLink>
          <NavLink 
            to="/work-types" 
            className={({isActive}) => clsx(styles.navLink, {[styles.activeLink]: isActive})}
          >
            Справочник
          </NavLink>
        </nav>
      </aside>

      {/* Основная рабочая область */}
      <div className={styles.mainContainer}>
        <header className={styles.header}>
          <h1>{getHeaderTitle()}</h1>
        </header>
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
};
