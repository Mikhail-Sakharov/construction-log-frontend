import {useState} from 'react';

import type {LogRecord} from '../../types/types';

import styles from './Calendar.module.scss';

interface CalendarProps {
  records: LogRecord[];
  selectedDateFilter: string | null;
  onFilterChange: (dateStr: string | null) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ records, selectedDateFilter, onFilterChange }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [];
  for (let i = 0; i < startOffset; i++) {
    calendarDays.push(null);
  }
  for (let d = 1; d <= totalDaysInMonth; d++) {
    calendarDays.push(new Date(year, month, d));
  }

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  return (
    <div>
      {/* Плашка активного фильтра */}
      {selectedDateFilter && (
        <div className={styles.filterBadge}>
          <span>📅 {new Date(selectedDateFilter).toLocaleDateString('ru-RU')}</span>
          <button onClick={() => onFilterChange(null)}>Сбросить</button>
        </div>
      )}

      <div className={styles.calendarContainer}>
        {/* Шапка календаря */}
        <div className={styles.calendarHeader}>
          <h4>
            {currentDate.toLocaleString('ru-RU', { month: 'long', year: 'numeric' })}
          </h4>
          <div>
            <button onClick={handlePrevMonth}>◀</button>
            <button onClick={handleNextMonth}>▶</button>
          </div>
        </div>

        {/* Дни недели */}
        <div className={styles.weekDays}>
          {weekDays.map(day => <div key={day}>{day}</div>)}
        </div>

        {/* Сетка дней */}
        <div className={styles.daysGrid}>
          {calendarDays.map((day, index) => {
            if (!day) return <div key={`empty-${index}`} className={styles.emptyCell} />;

            const localDateStr = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
            
            const hasRecordsInDay = records.some(r => 
              new Date(r.date).toLocaleDateString('ru-RU') === day.toLocaleDateString('ru-RU')
            );

            const isSelected = selectedDateFilter === localDateStr;

            return (
              <div
                key={localDateStr}
                className={`${styles.dayCell} ${isSelected ? styles.activeDay : ''} ${hasRecordsInDay ? styles.hasRecords : ''}`}
                onClick={() => onFilterChange(isSelected ? null : localDateStr)}
              >
                {day.getDate()}
                {hasRecordsInDay && <span className={styles.dot} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
