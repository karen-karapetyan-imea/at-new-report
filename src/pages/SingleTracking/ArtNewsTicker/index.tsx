import { NewspaperClippingIcon, ArrowSquareOutIcon } from '@phosphor-icons/react';
import { CircularProgress, Typography, Box } from '@mui/material';
import { useEffect, useState, useRef } from 'react';

import { ArtNewsArticle } from '../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  articles: ArtNewsArticle[];
  isLoading: boolean;
};

const ROTATION_MS = 7000;
const SWIPE_THRESHOLD = 80;
const FLICK_VELOCITY_THRESHOLD = 0.3;
const ANIMATION_DURATION = 400;
const DRAG_ELASTICITY = 0.4;

export const ArtNewsTicker = ({ isLoading, articles }: Props) => {
  const { isMobile } = useArtyContext();
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const dragStartXRef = useRef<null | number>(null);
  const intervalRef = useRef<null | ReturnType<typeof setInterval>>(null);
  const animationTimeoutRef = useRef<null | ReturnType<typeof setTimeout>>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const velocityRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const lastMoveXRef = useRef(0);

  const getPreviousIndex = () => {
    if (articles.length <= 1) {
      return 0;
    }
    return (index - 1 + articles.length) % articles.length;
  };

  const getNextIndex = () => {
    if (articles.length <= 1) {
      return 0;
    }
    return (index + 1) % articles.length;
  };

  const getWidth = () => containerRef.current?.offsetWidth || window.innerWidth;

  const changeIndex = (direction: 'next' | 'prev') => {
    if (articles.length <= 1) {
      return;
    }
    setIndex((prev) => {
      if (direction === 'next') {
        return (prev + 1) % articles.length;
      }

      return (prev - 1 + articles.length) % articles.length;
    });
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);

      intervalRef.current = null;
    }

    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);

      animationTimeoutRef.current = null;
    }
  };

  const advance = () => {
    if (articles.length <= 1 || isDragging || isAnimating) {
      return;
    }
    changeIndex('next');
  };

  const start = () => {
    stop();

    if (articles.length <= 1) {
      return;
    }

    intervalRef.current = setInterval(advance, ROTATION_MS);
  };

  useEffect(() => {
    setIndex(0);
    setDragOffset(0);
    setIsDragging(false);
    setIsAnimating(false);
    start();
    return () => {
      stop();
    };
  }, [articles]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (articles.length <= 1 || isAnimating) {
      return;
    }
    dragStartXRef.current = event.clientX;
    velocityRef.current = 0;
    lastMoveTimeRef.current = 0;
    lastMoveXRef.current = event.clientX;
    setIsDragging(true);
    setIsAnimating(false);
    stop();
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartXRef.current === null) {
      return;
    }

    const now = performance.now();
    const dx = event.clientX - lastMoveXRef.current;
    const dt = now - lastMoveTimeRef.current;

    if (dt > 0) {
      velocityRef.current = dx / dt;
    }

    lastMoveTimeRef.current = now;
    lastMoveXRef.current = event.clientX;

    const diff = event.clientX - dragStartXRef.current;
    const absDiff = Math.abs(diff);
    const width = getWidth();
    const baseDistance = Math.min(absDiff, width / 2);
    const overshoot = Math.max(0, absDiff - width / 2) * DRAG_ELASTICITY;

    setDragOffset(Math.sign(diff) * (baseDistance + overshoot));
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) {
      return;
    }
    const diff = event.clientX - dragStartXRef.current;
    const width = getWidth();
    const isFlickNext = velocityRef.current < -FLICK_VELOCITY_THRESHOLD && diff < -30;
    const isFlickPrev = velocityRef.current > FLICK_VELOCITY_THRESHOLD && diff > 30;

    dragStartXRef.current = null;
    setIsDragging(false);
    if (diff < -SWIPE_THRESHOLD || isFlickNext) {
      setIsAnimating(true);
      setDragOffset(-width);
      animationTimeoutRef.current = setTimeout(() => {
        changeIndex('next');
        setDragOffset(0);
        setIsAnimating(false);
        start();
      }, ANIMATION_DURATION);
    } else if (diff > SWIPE_THRESHOLD || isFlickPrev) {
      setIsAnimating(true);
      setDragOffset(width);
      animationTimeoutRef.current = setTimeout(() => {
        changeIndex('prev');
        setDragOffset(0);
        setIsAnimating(false);
        start();
      }, ANIMATION_DURATION);
    } else {
      setIsAnimating(true);
      setDragOffset(0);
      animationTimeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
        start();
      }, ANIMATION_DURATION);
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = null;
    setIsDragging(false);
    setIsAnimating(true);
    setDragOffset(0);
    animationTimeoutRef.current = setTimeout(() => {
      setIsAnimating(false);
      start();
    }, ANIMATION_DURATION);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleDotClick = (newIndex: number) => {
    if (isDragging || isAnimating) {
      return;
    }
    stop();
    setIndex(newIndex);
    setDragOffset(0);
    start();
  };

  const handleOpenLink = (link: string) => {
    window.open(link, '_blank', 'noreferrer');
  };

  if (!isLoading && articles.length === 0) {
    return null;
  }

  const article = articles[index];

  const previousArticle = articles[getPreviousIndex()];

  const nextArticle = articles[getNextIndex()];

  return (
    <Box
      sx={{
        ...BoxShadowStyles,
        padding: isMobile ? '10px 12px' : '8px 12px',
        flexDirection: isMobile ? 'column' : 'row',
        flexWrap: isMobile ? 'wrap' : 'nowrap',
        gap: isMobile ? '10px' : '16px',
        height: isMobile ? '360px' : '',
        alignItems: 'center',
        minHeight: '44px',
        display: 'flex',
        width: '100%',
      }}
      onMouseLeave={() => {
        if (!isDragging && !isAnimating) {
          start();
        }
      }}
      onMouseEnter={stop}
    >
      <Box
        sx={{
          height: isMobile ? 'max-content' : '100%',
          alignItems: 'center',
          display: 'flex',
          flexShrink: 0,
          gap: '4px',
        }}
      >
        <NewspaperClippingIcon color={NewColors().alternativeColor} weight="fill" size={16} />

        <Typography
          sx={{
            whiteSpace: 'nowrap',
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().alternativeColor}
        >
          LIVE NEWS
        </Typography>
      </Box>

      {isLoading || !article ? (
        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            minWidth: 0,
            gap: '8px',
            flex: 1,
          }}
        >
          <CircularProgress size={18} />

          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Loading news...
          </Typography>
        </Box>
      ) : (
        <>
          <Box
            sx={{
              borderLeft: isMobile ? 'none' : `1px solid ${NewColors().borderColor}`,
              justifyContent: 'space-between',
              flexDirection: 'column',
              position: 'relative',
              touchAction: 'pan-y',
              overflow: 'hidden',
              userSelect: 'none',
              display: 'flex',
              height: '100%',
              width: '100%',
              minWidth: 0,
              flex: 1,
            }}
            onPointerCancel={handlePointerCancel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            ref={containerRef}
          >
            <Box
              sx={{
                cursor: isDragging ? 'grabbing' : 'grab',
                overflow: 'hidden',
                width: '100%',
              }}
            >
              <Box
                sx={{
                  transition: isDragging
                    ? 'none'
                    : isAnimating
                      ? `transform ${ANIMATION_DURATION}ms cubic-bezier(0.22, 0.61, 0.36, 1)`
                      : 'none',
                  transform: `translateX(calc(-33.333333% + ${dragOffset}px))`,
                  willChange: 'transform',
                  display: 'flex',
                  width: '300%',
                }}
              >
                <Box
                  sx={{
                    flexDirection: isMobile ? 'column' : 'row',
                    paddingLeft: isMobile ? '' : '12px',
                    boxSizing: 'border-box',
                    alignItems: 'center',
                    width: '33.333333%',
                    display: 'flex',
                    flexShrink: 0,
                    gap: '12px',
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      backgroundImage: `url("${previousArticle?.imageUrl}")`,
                      border: '1px solid #00000010',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      backgroundSize: 'contain',
                      borderRadius: '12px',
                      minWidth: '56px',
                      height: '44px',
                      width: '56px',
                      flexShrink: 0,
                    }}
                  />
                  <Box
                    sx={{
                      flexDirection: 'column',
                      overflow: 'hidden',
                      display: 'flex',
                      minWidth: 0,
                      flex: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        whiteSpace: isMobile ? 'normal' : 'nowrap',
                        textOverflow: 'ellipsis',
                        overflow: 'hidden',
                        fontWeight: 500,
                        width: '100%',
                        fontSize: 12,
                      }}
                      color={NewColors().textPrimary}
                    >
                      {previousArticle?.title}
                    </Typography>
                    <Typography
                      sx={{
                        whiteSpace: isMobile ? 'normal' : 'nowrap',
                        WebkitBoxOrient: 'vertical',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        fontStyle: 'italic',
                        overflow: 'hidden',
                        WebkitLineClamp: 8,
                        fontWeight: 400,
                        width: '100%',
                        fontSize: 12,
                        minWidth: 0,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {previousArticle?.body}
                    </Typography>

                    {previousArticle?.sourceName && (
                      <Typography
                        sx={{
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          fontWeight: 500,
                          width: '100%',
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        {previousArticle.sourceName}
                      </Typography>
                    )}
                  </Box>
                </Box>
                <Box
                  sx={{
                    flexDirection: isMobile ? 'column' : 'row',
                    paddingLeft: isMobile ? '' : '12px',
                    boxSizing: 'border-box',
                    alignItems: 'center',
                    width: '33.333333%',
                    display: 'flex',
                    flexShrink: 0,
                    gap: '12px',
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      '&:hover': {
                        boxShadow: '0px 2px 5px 0px rgba(23,23,23,0.2)',
                      },
                      backgroundImage: `url("${article.imageUrl}")`,
                      border: '1px solid #00000010',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      backgroundSize: 'contain',
                      borderRadius: '12px',
                      minWidth: '56px',
                      height: '44px',
                      width: '56px',
                      flexShrink: 0,
                    }}
                  />
                  <Box
                    sx={{
                      flexDirection: 'column',
                      overflow: 'hidden',
                      maxWidth: '100%',
                      display: 'flex',
                      minWidth: 0,
                      flex: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        whiteSpace: isMobile ? 'normal' : 'nowrap',
                        WebkitBoxOrient: 'vertical',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        overflow: 'hidden',
                        WebkitLineClamp: 2,
                        fontWeight: 500,
                        width: '100%',
                        fontSize: 12,
                        minWidth: 0,
                      }}
                      color={NewColors().textPrimary}
                    >
                      {article.title}
                    </Typography>
                    <Typography
                      sx={{
                        whiteSpace: isMobile ? 'normal' : 'nowrap',
                        WebkitBoxOrient: 'vertical',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        fontStyle: 'italic',
                        WebkitLineClamp: 8,
                        overflow: 'hidden',
                        fontWeight: 400,
                        width: '100%',
                        fontSize: 12,
                        minWidth: 0,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {article.body}
                    </Typography>
                    {article.sourceName && (
                      <Typography
                        sx={{
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          fontWeight: 500,
                          width: '100%',
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        {article.sourceName}
                      </Typography>
                    )}
                  </Box>
                </Box>
                <Box
                  sx={{
                    flexDirection: isMobile ? 'column' : 'row',
                    paddingLeft: isMobile ? '' : '12px',
                    boxSizing: 'border-box',
                    alignItems: 'center',
                    width: '33.333333%',
                    display: 'flex',
                    flexShrink: 0,
                    gap: '12px',
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      backgroundImage: `url("${nextArticle?.imageUrl}")`,
                      border: '1px solid #00000010',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      backgroundSize: 'contain',
                      borderRadius: '12px',
                      minWidth: '56px',
                      height: '44px',
                      width: '56px',
                      flexShrink: 0,
                    }}
                  />
                  <Box
                    sx={{
                      flexDirection: 'column',
                      overflow: 'hidden',
                      display: 'flex',
                      minWidth: 0,
                      flex: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        whiteSpace: isMobile ? 'normal' : 'nowrap',
                        textOverflow: 'ellipsis',
                        overflow: 'hidden',
                        fontWeight: 500,
                        width: '100%',
                        fontSize: 12,
                        minWidth: 0,
                      }}
                      color={NewColors().textPrimary}
                    >
                      {nextArticle?.title}
                    </Typography>
                    <Typography
                      sx={{
                        whiteSpace: isMobile ? 'normal' : 'nowrap',
                        WebkitBoxOrient: 'vertical',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        fontStyle: 'italic',
                        overflow: 'hidden',
                        WebkitLineClamp: 8,
                        fontWeight: 400,
                        width: '100%',
                        fontSize: 12,
                        minWidth: 0,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {nextArticle?.body}
                    </Typography>
                    {nextArticle?.sourceName && (
                      <Typography
                        sx={{
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          fontWeight: 500,
                          width: '100%',
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        {nextArticle.sourceName}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingBottom: '4px',
                paddingTop: '8px',
                display: 'flex',
                width: '100%',
                flexShrink: 0,
                gap: '12px',
              }}
              onPointerDown={(event) => {
                event.stopPropagation();
              }}
            >
              {articles.map((_, i) => (
                <Box
                  sx={{
                    backgroundColor: index === i ? NewColors().alternativeColor : '#aaa',
                    transition: 'background-color 0.3s,width 0.3s',
                    width: index === i ? 18 : 6,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    flexShrink: 0,
                    height: 6,
                  }}
                  onClick={() => handleDotClick(i)}
                  key={i}
                />
              ))}
            </Box>
          </Box>
          <Box
            sx={{
              alignItems: 'center',
              cursor: 'pointer',
              display: 'flex',
              flexShrink: 0,
              gap: '4px',
            }}
            onClick={() => handleOpenLink(article.url)}
          >
            <Typography
              sx={{
                whiteSpace: 'nowrap',
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().alternativeColor}
            >
              ... Read More
            </Typography>
            <ArrowSquareOutIcon color={NewColors().alternativeColor} weight="bold" size={16} />
          </Box>
        </>
      )}
    </Box>
  );
};
