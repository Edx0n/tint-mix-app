import tinycolor from 'tinycolor2';

export const generateRamp = (hex: string) => {
  const base = tinycolor(hex);
  const levels = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  
  return levels.map((level) => {
    if (level === 500) return { level, color: base.toHexString() };
    const ratio = (500 - level) / 500;
    const color = level < 500 
      ? base.lighten(ratio * 50).toHexString() 
      : base.darken(Math.abs(ratio) * 50).toHexString();
    return { level, color };
  });
};