'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

export default function SliderCaptcha({ onVerify, reset, disabled = false }) {
  const [verified, setVerified] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const thumbRef = useRef(null);
  const startXRef = useRef(0);
  const thumbOffsetRef = useRef(0);

  useEffect(() => {
    if (reset) {
      setVerified(false);
      if (thumbRef.current) {
        thumbRef.current.style.transform = 'translateX(0)';
      }
    }
  }, [reset]);

  useEffect(() => {
    if (disabled && verified) {
      setVerified(false);
      if (thumbRef.current) {
        thumbRef.current.style.transform = 'translateX(0)';
      }
    }
  }, [disabled, verified]);

  const handleStart = useCallback((clientX) => {
    if (verified || disabled) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const thumb = thumbRef.current;
    const thumbWidth = thumb.offsetWidth;
    const currentX = parseFloat(thumb.style.transform.replace('translateX(', '').replace('px)', '')) || 0;
    const maxX = rect.width - thumbWidth;
    startXRef.current = clientX;
    thumbOffsetRef.current = currentX;
    setIsDragging(true);
  }, [verified, disabled]);

  const handleMove = useCallback((clientX) => {
    if (!isDragging || verified || disabled) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const thumb = thumbRef.current;
    const thumbWidth = thumb.offsetWidth;
    const maxX = rect.width - thumbWidth;
    let deltaX = clientX - startXRef.current;
    let newX = Math.max(0, Math.min(thumbOffsetRef.current + deltaX, maxX));
    thumb.style.transform = `translateX(${newX}px)`;
    if (newX >= maxX - 5) {
      setVerified(true);
      setIsDragging(false);
      if (onVerify) onVerify();
    }
  }, [isDragging, verified, disabled, onVerify]);

  const handleEnd = useCallback(() => {
    if (verified) return;
    setIsDragging(false);
    if (thumbRef.current) {
      thumbRef.current.style.transform = 'translateX(0)';
    }
  }, [verified]);

  const onMouseDown = (e) => {
    if (disabled) return;
    e.preventDefault();
    handleStart(e.clientX);
  };

  useEffect(() => {
    const onMouseMove = (e) => handleMove(e.clientX);
    const onMouseUp = () => handleEnd();
    if (isDragging) {
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging, handleMove, handleEnd]);

  const onTouchStart = (e) => {
    if (disabled) return;
    e.preventDefault();
    const touch = e.touches[0];
    if (touch) handleStart(touch.clientX);
  };

  useEffect(() => {
    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (touch) handleMove(touch.clientX);
    };
    const onTouchEnd = () => handleEnd();
    if (isDragging) {
      document.addEventListener('touchmove', onTouchMove, { passive: false });
      document.addEventListener('touchend', onTouchEnd, { passive: false });
    }
    return () => {
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onTouchEnd);
    };
  }, [isDragging, handleMove, handleEnd]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-12 rounded overflow-hidden select-none touch-none ${
        disabled ? 'bg-gray-100 opacity-60' : 'bg-gray-200'
      }`}
    >
      <div className="absolute inset-0 flex items-center px-20 text-gray-500 text-sm">
        {verified
          ? '✅ Підтверджено'
          : disabled
          ? 'Заповніть усі поля вище'
          : 'Потягніть повзунок вправо'}
      </div>
      <div
        ref={thumbRef}
        className={`absolute left-0 top-0 h-full w-12 text-white flex items-center justify-center rounded-xl touch-none select-none ${
          disabled
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-500 cursor-grab active:cursor-grabbing'
        }`}
        style={{ transition: isDragging ? 'none' : 'transform 0.3s' }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        ➡
      </div>
    </div>
  );
}