import { useEffect, useRef } from 'react';
import { ParameterType } from './types';

export const useAnimation = (
  isAnimating: boolean,
  parameters: ParameterType[],
  setParameters: React.Dispatch<React.SetStateAction<ParameterType[]>>
) => {
  const animationFrameRef = useRef<number | undefined>(undefined);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (isAnimating && parameters.length > 0) {
      const animate = () => {
        timeRef.current += 0.05;
        setParameters(prev => prev.map(param => ({
          ...param,
          value: Math.sin(timeRef.current) * (param.max - param.min) / 2 + (param.max + param.min) / 2
        })));
        animationFrameRef.current = requestAnimationFrame(animate);
      };
      animationFrameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isAnimating, parameters.length, setParameters]);
};
