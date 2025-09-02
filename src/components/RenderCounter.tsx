import React,{useEffect, useState,useRef} from 'react'
export default function RenderCounter() {
    const [value, setValue] = useState('');
    const renderCount = useRef(0);
    useEffect(() => {
        renderCount.current = renderCount.current + 1;
    });
  return (
    <div>
      <h1>Component Render Counter</h1>
        <label>Input</label>
        <input value={value} onChange={e => setValue(e.target.value)} />
        <p>Component da render: {renderCount.current} lan</p>
    </div>
  )
}
