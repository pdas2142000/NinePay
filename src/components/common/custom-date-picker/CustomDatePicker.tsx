import React, { Dispatch, SetStateAction, useMemo } from 'react';
import { Calendar } from 'react-native-calendars';
import { colors, fonts, ms } from '../../../theme';
import ActionModal from '../../../components/common/action-modal/ActionModal';

export type PickerType = 'single' | 'range';

export interface DatePickerValue {
    date?: string;
    startDate?: string;
    endDate?: string;
}

interface CustomDatePickerProps {
    visible: boolean;
    type?: PickerType;
    value: DatePickerValue;
    headerText?: string;
    onChange: (value: DatePickerValue) => void;
    onClose: () => void;
    setVisible: Dispatch<SetStateAction<boolean>>;
}

const formatDate = (date: Date) => {
    return (
        date.getFullYear() +
        '-' +
        String(date.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(date.getDate()).padStart(2, '0')
    );
};

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
    visible,
    type = 'single',
    value,
    headerText,
    onChange,
    onClose,
    setVisible,
}) => {
    const markedDates = useMemo(() => {
        const marked: Record<string, any> = {};

        /**
         * SINGLE DATE
         */
        if (type === 'single') {
            if (value?.date) {
                marked[value?.date] = {
                    selected: true,
                    selectedColor: colors.np_primary,
                };
            }

            return marked;
        }

        /**
         * RANGE DATE
         */
        const { startDate, endDate } = value || {};

        if (!startDate) return {};

        if (!endDate) {
            marked[startDate] = {
                startingDay: true,
                endingDay: true,
                color: colors.np_primary,
                textColor: colors.np_white,
            };

            return marked;
        }

        const current = new Date(startDate);
        const end = new Date(endDate);

        while (current <= end) {
            const date = formatDate(current);

            if (date === startDate) {
                marked[date] = {
                    startingDay: true,
                    color: colors.np_primary,
                    textColor: colors.np_white,
                };
            } else if (date === endDate) {
                marked[date] = {
                    endingDay: true,
                    color: colors.np_primary,
                    textColor: colors.np_white,
                };
            } else {
                marked[date] = {
                    color: colors.np_primary + '0D',
                    textColor: colors.np_primary,
                };
            }

            current.setDate(current.getDate() + 1);
        }

        return marked;
    }, [value, type]);

    const handleDayPress = (day: any) => {
        const selectedDate = day.dateString;

        /**
         * SINGLE DATE
         */
        if (type === 'single') {
            onChange({
                date: selectedDate,
            });

            onClose();
            return;
        }

        /**
         * RANGE DATE
         */
        const { startDate, endDate } = value || {};

        if (!startDate || endDate) {
            onChange({
                startDate: selectedDate,
                endDate: '',
            });
            return;
        }

        if (new Date(selectedDate) < new Date(startDate)) {
            onChange({
                startDate: selectedDate,
                endDate: '',
            });
            return;
        }

        onChange({
            startDate,
            endDate: selectedDate,
        });

        onClose();
    };

    return (
        <ActionModal
            {...{
                isModalVisible: visible,
                setIsModalVisible: setVisible,
                header: headerText,
                onCloseModal: onClose,
                isModalCenter: true,
            }}
        >
            <Calendar
                markingType={type === 'range' ? 'period' : undefined}
                markedDates={markedDates}
                onDayPress={handleDayPress}
                theme={{
                    // Day numbers
                    textDayFontSize: ms(15),
                    textDayFontFamily: fonts.Font_500,
                    dayTextColor: colors.np_text,

                    // Month title
                    textMonthFontSize: ms(16),
                    textMonthFontFamily: fonts.Font_600,
                    monthTextColor: colors.np_text,

                    // Previous / Next arrow color
                    arrowColor: colors.np_primary,

                    // Week names (Sun, Mon...)
                    textSectionTitleColor: colors.np_text + '80',
                    textDayHeaderFontSize: ms(14),
                    textDayHeaderFontFamily: fonts.Font_500,

                    // Disabled dates
                    textDisabledColor: colors.np_text + '1A',

                    // Today
                    todayTextColor: colors.np_orange,
                }}
            />
        </ActionModal>
    );
};

export default CustomDatePicker;
