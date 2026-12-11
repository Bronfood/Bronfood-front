import styles from './AnalyticsFilters.module.scss';
import { Catering } from '../../../../utils/api/cateringService/cateringService';
import { useEffect, useRef, useState } from 'react';
import { DatePicker } from '../../../../components/DatePicker/DatePicker';

type AnalyticsFiltersProps = {
    restaurants: Catering[];
    selectedRestaurantId: number;
    onRestaurantChange: (id: number) => void;
    date: Date;
    onDateChange: (date: Date) => void;
    dateLabel: string;
};

const AnalyticsFilters = ({ restaurants, selectedRestaurantId, onRestaurantChange, date, onDateChange, dateLabel }: AnalyticsFiltersProps) => {
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const handleDateSelect = (newDate: Date) => {
        onDateChange(newDate);
        setIsCalendarOpen(false);
    };

    const selectedRestaurant = restaurants.find((r) => r.id === selectedRestaurantId) || restaurants[0];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className={styles.filters}>
            <div className={styles.filters__select} ref={dropdownRef}>
                <button type="button" className={styles.filters__select_trigger} onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                    <span className={styles.filters__select_text}>{selectedRestaurant ? `${selectedRestaurant.name} - ${selectedRestaurant.address}` : 'Выберите ресторан'}</span>
                    <span className={`${styles.filters__select_arrow} ${isDropdownOpen ? styles['filters__select_arrow--open'] : ''}`} />
                </button>

                {isDropdownOpen && (
                    <ul className={styles.filters__select_dropdown}>
                        {restaurants.map((r) => (
                            <li
                                key={r.id}
                                className={`${styles.filters__select_item} ${r.id === selectedRestaurantId ? styles['filters__select_item--active'] : ''}`}
                                onClick={() => {
                                    onRestaurantChange(r.id);
                                    setIsDropdownOpen(false);
                                }}
                            >
                                {r.name} - {r.address}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className={styles['filters__date-row']}>
                <button className={styles.filters__arrow} />

                <button className={styles.filters__date} onClick={() => setIsCalendarOpen(!isCalendarOpen)}>
                    {dateLabel}
                </button>

                <button className={`${styles.filters__arrow} ${styles.filters__arrow_right}`} />
            </div>

            {isCalendarOpen && (
                <>
                    <div className={styles.filters__backdrop} onClick={() => setIsCalendarOpen(false)} />

                    <div className={styles.filters__calendar}>
                        <DatePicker month={date} onDateChange={handleDateSelect} modifiers={{}} />
                    </div>
                </>
            )}
        </div>
    );
};

export default AnalyticsFilters;
