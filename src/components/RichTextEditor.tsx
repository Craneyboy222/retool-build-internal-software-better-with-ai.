import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useDispatch } from 'react-redux';
import { updateContent } from '../redux/actions';

interface RichTextEditorProps {
  initialValue?: string;
  onChange: (value: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ initialValue = '', onChange }) => {
  const [value, setValue] = useState(initialValue);
  const dispatch = useDispatch();

  const handleChange = (content: string) => {
    setValue(content);
    onChange(content);
    dispatch(updateContent(content));
  };

  return (
    <div aria-label="Rich Text Editor">
      <ReactQuill theme="snow" value={value} onChange={handleChange} />
    </div>
  );
};

export default RichTextEditor;