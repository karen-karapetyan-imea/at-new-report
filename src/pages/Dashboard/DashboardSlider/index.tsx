import React, { useEffect, useState, useRef } from 'react';
import { Box } from '@mui/material';

import { VerificationSlide } from './VerificationSlide';
import { MarketplaceSlid } from './MarketplaceSlid';
import { ValuationSlide } from './ValuationSlide';

import { useArtyContext } from '/src/Contexts/ArtyContext';

const realSlides = [<MarketplaceSlid />, <ValuationSlide />, <VerificationSlide />];

const slides = [realSlides[realSlides.length - 1], ...realSlides, realSlides[0]];

export const DashboardSlider = () => {
  const { isMobile } = useArtyContext();

  const [index, setIndex] = useState(1);
  const [isTransition, setIsTransition] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    stop();
    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 3500);
  };

  const stop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const nextSlide = () => {
    setIndex((prev) => prev + 1);
  };

  useEffect(() => {
    start();
    return stop;
  }, []);

  useEffect(() => {
    if (index === slides.length - 1) {
      setTimeout(() => {
        setIsTransition(false);
        setIndex(1);
      }, 500);
    }

    if (index === 0) {
      setTimeout(() => {
        setIsTransition(false);
        setIndex(realSlides.length);
      }, 500);
    }
  }, [index]);

  useEffect(() => {
    if (!isTransition) {
      requestAnimationFrame(() => {
        setIsTransition(true);
      });
    }
  }, [isTransition]);

  const realIndex = index === 0 ? realSlides.length - 1 : index === slides.length - 1 ? 0 : index - 1;

  const handleDotClick = (i: number) => {
    setIndex(i + 1);
    start();
  };

  return (
    <Box
      sx={{ position: 'relative', overflow: 'hidden', width: '100%' }}
      onMouseLeave={start}
      onMouseEnter={stop}
    >
      <Box
        sx={{
          transition: isTransition ? 'transform 0.5s ease' : 'none',
          transform: `translateX(-${index * 100}%)`,
          display: 'flex',
        }}
      >
        {slides.map((Component, index) => {
          return <React.Fragment key={index}>{Component}</React.Fragment>;
        })}
      </Box>

      <Box
        sx={{
          bottom: isMobile ? 6 : 12,
          justifyContent: 'center',
          position: 'absolute',
          display: 'flex',
          width: '100%',
          gap: 1,
        }}
      >
        {realSlides.map((_, i) => (
          <Box
            sx={{
              backgroundColor: realIndex === i ? '#fff' : '#aaa',
              transition: 'width 0.3s,background-color 0.3s',
              width: realIndex === i ? 20 : 8,
              borderRadius: '16px',
              cursor: 'pointer',
              height: 8,
            }}
            onClick={() => handleDotClick(i)}
            key={i}
          />
        ))}
      </Box>
    </Box>
  );
};
