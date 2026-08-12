import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

export const TicketLogo = ({ size = 22 }: { size?: number }) => {
  const height = Math.round(size * (16 / 22));
  return (
    <Svg width={size} height={height} viewBox="0 0 22 16" fill="none">
      <Rect x={1} y={1} width={20} height={14} rx={2} stroke="#111" strokeWidth={1.6} />
      <Path
        d="M0 6.5C1.1 6.5 2 7.4 2 8.5C2 9.6 1.1 10.5 0 10.5"
        stroke="#F8F8F8"
        strokeWidth={2}
      />
      <Path
        d="M22 6.5C20.9 6.5 20 7.4 20 8.5C20 9.6 20.9 10.5 22 10.5"
        stroke="#F8F8F8"
        strokeWidth={2}
      />
      <Path
        d="M11 4.5V5.5M11 7.5V8.5M11 10.5V11.5"
        stroke="#111"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </Svg>
  );
};
