import {useEffect} from 'react';

import {useAppDispatch, useAppSelector} from '../../store/hooks/hooks';
import {fetchLogRecords} from '../../store/slices/log-record-slice/log-record-api-actions';
import {getLogRecords} from '../../store/slices/log-record-slice/selectors';

import styles from './LogRecords.module.scss';

export const LogRecords: React.FC = () => {
  const dispatch = useAppDispatch();

  const {items, isLoading, error} = useAppSelector(getLogRecords);

  useEffect(() => {
    dispatch(fetchLogRecords());
  }, [dispatch]);

  const handleEditButtonClick = (id: number) => {};

  const handleDeleteButtonClick = (id: number) => {};

  return (
    <div className={styles.pageWrapper}>
      {/* Левая секция: Журнал */}
      <section className={styles.journalSection}>
        {isLoading && <div className={styles.statusText}>⏳ Загрузка записей журнала...</div>}
        {error && <div className={styles.statusText} style={{color: 'red'}}>❌ Ошибка: {error}</div>}

        {!isLoading && !error && (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Дата</th>
                <th>Вид работ</th>
                <th>Объём</th>
                <th>Ед. изм.</th>
                <th>Исполнитель</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.statusText}>Записи отсутствуют</td>
                </tr>
              ) : (
                items.map((record) => (
                  <tr key={record.id}>
                    <td>{new Date(record.date).toLocaleDateString('ru-RU')}</td>
                    <td>{record.workType.name}</td>
                    <td>{record.volume}</td>
                    <td>{record.workType.unit}</td>
                    <td>{record.workerName}</td>
                    <td className={styles.actions}>
                      <button className={styles.btnEdit} onClick={() => handleEditButtonClick(record.id)}>
                        ✏️
                      </button>
                      <button className={styles.btnDelete} onClick={() => handleDeleteButtonClick(record.id)}>
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </section>

      {/* Правая секция: Календарь */}
      <section className={styles.calendarSection}>
        <h2>Календарь</h2>
      </section>
    </div>
  );
};
