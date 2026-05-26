import {useEffect, useState} from 'react';
import {toast} from 'react-toastify';

import {useAppDispatch, useAppSelector} from '../../store/hooks/hooks';
import {deleteLogRecord, fetchLogRecords} from '../../store/slices/log-record-slice/log-record-api-actions';
import {fetchWorkTypes} from '../../store/slices/work-type-slice/work-type-api-actions';
import {getAllLogRecordsForCalendar, getLogRecords} from '../../store/slices/log-record-slice/selectors';
import {getWorkTypes} from '../../store/slices/work-type-slice/selectors';

import {RecordModal} from '../../components/RecordModal/RecordModal';
import {Calendar} from '../../components/Calendar/Calendar';

import type {LogRecord} from '../../types/types';

import {showMessage} from '../../utils/show-message';

import styles from './LogRecords.module.scss';

export const LogRecords: React.FC = () => {
  const dispatch = useAppDispatch();

  const {items, isLoading, error} = useAppSelector(getLogRecords);
  const allRecordsForCalendar = useAppSelector(getAllLogRecordsForCalendar);
  const {items: workTypes} = useAppSelector(getWorkTypes);

  // Состояния для управления модальным окном
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<LogRecord | null>(null);

  // Фильтр по дате
  const [selectedDateFilter, setSelectedDateFilter] = useState<string | null>(null);

  // Направление сортировки
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sortedRecords = [...items].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
  });

  useEffect(() => {
    const query: { startDate?: string; endDate?: string } = {};

    if (selectedDateFilter) {
      const start = new Date(selectedDateFilter);
      start.setHours(0, 0, 0, 0);
      const end = new Date(selectedDateFilter);
      end.setHours(23, 59, 59, 999);

      query.startDate = start.toISOString();
      query.endDate = end.toISOString();
    }

    dispatch(fetchLogRecords(query));
    dispatch(fetchWorkTypes());
  }, [dispatch, selectedDateFilter]);

  useEffect(() => {
    dispatch(fetchLogRecords());
  }, [dispatch]);

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  const handleAddButtonClick = () => {
    setSelectedRecord(null);
    setIsModalOpen(true);
  };

  const handleEditButtonClick = (record: LogRecord) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
  };

  const handleDeleteButtonClick = (id: number) => {
    showMessage({
      title: 'Вы уверены, что хотите удалить эту запись?',
      warning: true,
      buttons: [
        {
          caption: 'Нет',
          handler: () => console.log('Отмена удаления')
        },
        {
          caption: 'Да',
          handler: () => {
            dispatch(deleteLogRecord(id));
            toast.success('Запись успешно удалена');
          }
        }
      ]
    });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Левая секция: Журнал */}
      <section className={styles.journalSection}>
        <div className={styles.topBar}>
          <h2>Записи журнала</h2>
          <button className={styles.btnPrimary} onClick={handleAddButtonClick}>
            ➕ Добавить запись
          </button>
        </div>

        {isLoading && <div className={styles.statusText}>⏳ Загрузка записей журнала...</div>}
        {error && <div className={styles.statusText} style={{color: 'red'}}>❌ Ошибка: {error}</div>}

        {!isLoading && !error && (
          <table className={styles.table}>
            <thead>
              <tr>
                <th onClick={toggleSortOrder} className={styles.sortableHeader}>
                  Дата {sortOrder === 'asc' ? '▲' : '▼'}
                </th>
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
                sortedRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{new Date(record.date).toLocaleDateString('ru-RU')}</td>
                    <td>{record.workType.name}</td>
                    <td>{record.volume}</td>
                    <td>{record.workType.unit}</td>
                    <td>{record.workerName}</td>
                    <td className={styles.actions}>
                      <button className={styles.btnEdit} onClick={() => handleEditButtonClick(record)}>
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
        <Calendar 
          records={allRecordsForCalendar} 
          selectedDateFilter={selectedDateFilter} 
          onFilterChange={setSelectedDateFilter} 
        />
      </section>

      {/* Универсальное модальное окно */}
      {isModalOpen && (
        <RecordModal
          workTypes={workTypes}
          editRecord={selectedRecord}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};
