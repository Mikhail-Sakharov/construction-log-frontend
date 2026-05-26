import {useState, useEffect} from 'react';

import {useAppDispatch} from '../../store/hooks/hooks';
import {createLogRecord, fetchLogRecords, updateLogRecord} from '../../store/slices/log-record-slice/log-record-api-actions';
import {fetchWorkTypes} from '../../store/slices/work-type-slice/work-type-api-actions';

import type {LogRecord, WorkType} from '../../types/types';

import styles from './RecordModal.module.scss';

interface RecordModalProps {
  workTypes: WorkType[];
  editRecord?: LogRecord | null;
  onClose: () => void;
}

export const RecordModal: React.FC<RecordModalProps> = ({workTypes, editRecord, onClose}) => {
  const dispatch = useAppDispatch();

  const [date, setDate] = useState('');
  const [workTypeId, setWorkTypeId] = useState('');
  const [volume, setVolume] = useState('');
  const [workerName, setWorkerName] = useState('');

  useEffect(() => {
    if (editRecord) {
      const formattedDate = editRecord.date.split('T')[0];
      setDate(formattedDate);
      setWorkTypeId(String(editRecord.workTypeId));
      setVolume(String(editRecord.volume));
      setWorkerName(editRecord.workerName);
    }
  }, [editRecord]);

  useEffect(() => {
    dispatch(fetchWorkTypes());
  }, [dispatch]);

  const selectedWorkType = workTypes.find(t => t.id === Number(workTypeId));
  const isEditMode = Boolean(editRecord);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!date || !workTypeId || !volume || !workerName) return;

    const dto = {
      date: new Date(date).toISOString(),
      workTypeId: Number(workTypeId),
      volume: Number(volume),
      workerName
    };

    try {
      if (isEditMode && editRecord) {
        await dispatch(updateLogRecord({id: editRecord.id, dto})).unwrap();
      } else {
        await dispatch(createLogRecord(dto)).unwrap();
      }
    } catch(error) {
      console.error('Ошибка при сохранении записи:', error);
    }

    dispatch(fetchLogRecords());

    onClose();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h3>{isEditMode ? 'Редактирование записи' : 'Новая запись в журнал'}</h3>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Дата выполнения</label>
            <input type="date" required value={date} onChange={e => setDate(e.target.value)} />
          </div>

          <div className={styles.formGroup}>
            <label>Вид работы</label>
            <select required value={workTypeId} onChange={e => setWorkTypeId(e.target.value)}>
              <option value="">Выберите из списка...</option>
              {workTypes.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Объём {selectedWorkType ? `(${selectedWorkType.unit})` : ''}</label>
            <input type="number" step="any" min="1" required value={volume} onChange={e => setVolume(e.target.value)} />
          </div>

          <div className={styles.formGroup}>
            <label>ФИО исполнителя</label>
            <input type="text" required placeholder="Иванов И.И." value={workerName} onChange={e => setWorkerName(e.target.value)} />
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.btnSecondary} onClick={onClose}>Отмена</button>
            <button type="submit" className={styles.btnPrimary}>
              {isEditMode ? 'Сохранить изменения' : 'Сохранить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
