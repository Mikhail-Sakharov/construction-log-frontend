import React, {useEffect} from 'react';

import {fetchWorkTypes} from '../../store/slices/work-type-slice/work-type-api-actions';
import {getWorkTypes} from '../../store/slices/work-type-slice/selectors';

import {useAppDispatch, useAppSelector} from '../../store/hooks/hooks';

import styles from './WorkTypes.module.scss';

export const WorkTypes: React.FC = () => {
  const dispatch = useAppDispatch();
  
  const {items, isLoading, error} = useAppSelector(getWorkTypes);

  useEffect(() => {
    dispatch(fetchWorkTypes());
  }, [dispatch]);

  if (isLoading) {
    return <div className={styles.statusText} style={{color: 'blue'}}>⏳ Идет загрузка данных из NestJS...</div>;
  }

  if (error) {
    return <div className={styles.statusText} style={{color: 'red'}}>❌ Ошибка: {error}</div>;
  }

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Наименование вида работ</th>
            <th style={{width: '100px'}}>Ед. изм.</th>
          </tr>
        </thead>
        <tbody>
          {items.map((workType) => (
            <tr key={workType.id}>
              <td>{workType.name}</td>
              <td>{workType.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
