import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (time: moment.Moment) => void;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      use12Hours
      format="h:mm a"
      className="p-2 border rounded-md"
    />
  );
};

export default CustomTimePicker;
