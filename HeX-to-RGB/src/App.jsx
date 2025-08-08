import { useState } from 'react';
import './App.css';

function App() {
  const [hexColor, setHexColor] = useState('#');
  const [rgbColor, setRgbColor] = useState({ r: 0, g: 0, b: 0 });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const value = event.target.value;
    setHexColor(value);

    if (value.length === 7) {
      if (/^#([0-9A-F]{6})$/i.test(value)) {
        const r = parseInt(value.substring(1, 3), 16);
        const g = parseInt(value.substring(3, 5), 16);
        const b = parseInt(value.substring(5, 7), 16);
        setRgbColor({ r, g, b });
        setError('');
        document.body.style.backgroundColor = value ;
      } else {
        setRgbColor(null);
        setError('Неверный формат HEX');
        document.body.style.backgroundColor = '#FF5733';
      }
    } else {
      setRgbColor(null);
      setError('');

    }
  };

  return (
    <div>
      <input
        type="text"
        value={hexColor}
        onChange={handleChange}
      />
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <div>
        {rgbColor && (
          <div className='rgb-output'>
            rgb({rgbColor.r}, {rgbColor.g}, {rgbColor.b})
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
