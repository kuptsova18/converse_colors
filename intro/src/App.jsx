import { useState } from 'react'
import './App.css'

function App() {
  const [hexValue, setHexValue] = useState('');
  const [rgbValue, setRgbValue] = useState('rgb(197, 186, 214)');
  const [error, setError] = useState(false);
  const [bgColor, setBgColor] = useState('#c5bad6');

  const converseHexToRgb = (hex) => {
    //удалим # из начала строки
    const cleanHex = hex.replace(/^#/, '');

    const hexPattern = /^[0-9A-F]{6}$/;
    if (!hexPattern.test(cleanHex)) {
      throw new Error('Invalid HEX format');
    }

    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);

    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      throw new Error('invalid HEX value');
    }
    if (r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) {
      throw new Error('RGB values out of range');
    }
    return { r, g, b };
  }

  const isValidHex = (hex) => {
    if (!hex) return true;
    if (hex[0] !== '#') return false;
    if (hex === '#') return true;

    return true;
  }

  const handleInputChange = (e) => {
    const value = e.target.value;
    resetToDefault();
    setHexValue(value);
    updateColor(value);
  }


  const resetToDefault = () => {
    setRgbValue('rgb(197, 186, 214)');
    setBgColor('#FFFFFF');
    setError(false);
  };

  const updateColor = (value) => {
    setHexValue(value);
    
    if (!value || value === '#') {
      setRgbValue('Введите HEX код');
      setBgColor('#c5bad6');
      setError(false);
      return;
    }
    
    if (!isValidHex(value)) {
      setError(true);
      setRgbValue('Ошибка, введите hex значение типа #c5bad6');
      setBgColor('#FF2400');
      return;
    }
    
    if (value.length < 7) {
      setRgbValue('Введите HEX код');
      setBgColor('#c5bad6');
      setError(false);
      return;
    }
    
    if (value.length === 7) {
      try {
        const { r, g, b } = converseHexToRgb(value);
        const rgbString = `rgb(${r}, ${g}, ${b})`;
        
        setRgbValue(rgbString);
        setBgColor(value);
        setError(false);
        
      } catch {
        setError(true);
        setRgbValue('Ошибка, введите hex значение типа #c5bad6');
        setBgColor('#FF2400');
      }
    }
  }

  return (
    <div className="app" style={{ backgroundColor: bgColor }}>

        <div className="converter">

          <div className="input-container">
            <input
              type="text"
              value={hexValue}
              onChange={handleInputChange}
              placeholder="Пример: #c5bad6"
              maxLength="7"
              autoComplete="off"
              className={error ? 'error' : ''}
            />
            <div className="rgb-display">
              {rgbValue}
            </div>
          </div>
      </div>
    </div>
  );
}

export default App
