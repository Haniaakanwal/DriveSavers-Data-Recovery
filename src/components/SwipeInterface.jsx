import React, { useState, useEffect, useRef } from 'react';

export default function SwipeInterface({ onClose, onSave }) {
  const [pattern, setPattern] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const dots = [
    { id: 1, x: 16.66, y: 16.66 }, { id: 2, x: 50, y: 16.66 }, { id: 3, x: 83.33, y: 16.66 },
    { id: 4, x: 16.66, y: 50 },    { id: 5, x: 50, y: 50 },    { id: 6, x: 83.33, y: 50 },
    { id: 7, x: 16.66, y: 83.33 }, { id: 8, x: 50, y: 83.33 }, { id: 9, x: 83.33, y: 83.33 }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (pattern.length < 2) return;

    ctx.lineWidth = 5;
    ctx.strokeStyle = '#D12229'; 
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    pattern.forEach((dotId, index) => {
      const dot = dots.find(d => d.id === dotId);
      const posX = (dot.x * canvas.width) / 100;
      const posY = (dot.y * canvas.height) / 100;

      if (index === 0) {
        ctx.moveTo(posX, posY);
      } else {
        ctx.lineTo(posX, posY);
      }
    });
    ctx.stroke();
  }, [pattern]);

  const getClosestDot = (clientX, clientY) => {
    if (!containerRef.current) return null;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    for (let dot of dots) {
      const dotX = (dot.x * rect.width) / 100;
      const dotY = (dot.y * rect.height) / 100;
      const distance = Math.sqrt((x - dotX) ** 2 + (y - dotY) ** 2);
      if (distance < 28) return dot.id;
    }
    return null;
  };

  const handleStart = (e) => {
    e.preventDefault();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const dotId = getClosestDot(clientX, clientY);
    if (dotId) {
      setIsDrawing(true);
      setPattern([dotId]);
    }
  };

  const handleMove = (e) => {
    if (!isDrawing) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const dotId = getClosestDot(clientX, clientY);
    if (dotId && !pattern.includes(dotId)) {
      setPattern((prev) => [...prev, dotId]);
    }
  };

  const handleEnd = () => setIsDrawing(false);
  const handleClear = () => setPattern([]);

  const handleConfirm = () => {
    if (pattern.length < 4) {
      alert('Security protocol requires a minimum structural connection of 4 dots.');
      return;
    }
    onSave(`swipe-${pattern.join('')}`);
  };

  return (
    <div className="bg-[#E53935] rounded-[24px] p-4 pt-1 w-full max-w-[370px] overflow-hidden border border-red-600 shadow-lg">
      <div className="bg-white rounded-[20px] w-full px-6 py-5 flex flex-col items-center">
        <h3 className="text-xl font-bold text-[#1A2530] text-center tracking-wide">Swipe Pattern Lock</h3>
        <p className="text-[11px] text-gray-400 text-center mt-1">
          Swipe or click dots to create your pattern<br />(Minimum 4 dots required)
        </p>

        <div
          ref={containerRef}
          onMouseDown={handleStart}
          onTouchStart={handleStart}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          onMouseUp={handleEnd}
          onTouchEnd={handleEnd}
          className="w-56 h-56 border-2 border-red-500 rounded-xl mt-4 relative touch-none select-none bg-white"
        >
          <canvas ref={canvasRef} width={224} height={224} className="absolute inset-0 pointer-events-none z-10" />

          {dots.map((dot) => {
            const isSelected = pattern.includes(dot.id);
            return (
              <div
                key={dot.id}
                style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-20 w-10 h-10"
              >
                {isSelected ? (
                  <div className="w-8 h-8 rounded-full border-2 border-[#E56A77] flex items-center justify-center bg-white shadow-xs">
                    <div className="w-4 h-4 rounded-full bg-[#E56A77]" />
                  </div>
                ) : (
                  <div className="w-3 h-3 rounded-full bg-[#B0B7C1]" />
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2 w-full mt-5 text-[11px] font-semibold text-white tracking-wide">
          <button type="button" onClick={onClose} className="bg-[#9E1F24] hover:bg-red-900 py-2.5 rounded-lg transition uppercase">
            Cancel
          </button>
          <button type="button" onClick={handleClear} className="bg-[#E53935] hover:bg-red-700 py-2.5 rounded-lg transition uppercase">
            Clear
          </button>
          <button type="button" onClick={handleConfirm} className="bg-[#2E7D32] hover:bg-green-700 py-2.5 rounded-lg transition uppercase">
            Submit
          </button>
        </div>

       
        <div className="w-full mt-4 bg-[#F0F4F8]  border-gray-100 rounded-xl p-3 text-center ">
          <span className="text-[11px] font-semibold text-gray-500 block uppercase tracking-wider mb-2">Pattern Code:</span>
          <div className="w-full bg-white border border-gray-300 rounded-md py-1.5 px-3 min-h-[32px] font-mono text-xs text-gray-700 flex items-center justify-center shadow-inner">
            {pattern.length > 0 ? `swipe-${pattern.join('')}` : ''}
          </div>
        </div>

      </div>
      
    </div>
  );
}