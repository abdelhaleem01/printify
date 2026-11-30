import React from 'react';
import { BagShapeType } from '../data/brandConfig';

interface BagVisualProps {
  shape: BagShapeType;
  bagColor: string;
  inkColor: string;
  handleColor?: string;
  brandText?: string;
  uploadedLogoUrl?: string | null;
  className?: string;
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.48;
}

/**
 * رسم هندسي دقيق لشنط القماش غير المنسوج:
 * 1) شنطة الكلوة (يد داخلية / d-cut)
 * 2) شنطة اليد الخارجية (loop-tote) مع دعم تغيير لون اليد الخارجية وعرض اللوجو المرفوع
 */
export const BagVisual: React.FC<BagVisualProps> = ({
  shape,
  bagColor,
  inkColor,
  handleColor,
  brandText = 'Printify',
  uploadedLogoUrl,
  className = '',
}) => {
  const isDarkBag = isDarkHex(bagColor);
  const resolvedHandleColor = handleColor || bagColor;
  const isDarkHandle = isDarkHex(resolvedHandleColor);

  const seamColor = isDarkBag ? 'rgba(255,255,255,0.28)' : 'rgba(28,27,26,0.22)';
  const handleBorderColor = isDarkHandle
    ? 'rgba(255,255,255,0.22)'
    : 'rgba(28,27,26,0.28)';
  const patternId = `weave-${shape}-${bagColor.replace('#', '')}-${resolvedHandleColor.replace('#', '')}`;
  const goldGradId = `metallic-gold-${shape}`;
  const silverGradId = `metallic-silver-${shape}`;
  const normalizedInk = inkColor.toUpperCase();
  const resolvedInkPaint =
    normalizedInk === '#D4AF37'
      ? `url(#${goldGradId})`
      : normalizedInk === '#C0C5CE'
      ? `url(#${silverGradId})`
      : inkColor;

  return (
    <svg
      viewBox="0 0 280 220"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={
        shape === 'd-cut'
          ? 'معاينة شنطة كلوة بيد داخلية'
          : 'معاينة شنطة بيد خارجية'
      }
    >
      <defs>
        {/* تدرج ذهبي ميتاليك */}
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7E7A9" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8E6C1F" />
        </linearGradient>
        {/* تدرج فضي ميتاليك */}
        <linearGradient id={silverGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#C0C5CE" />
          <stop offset="100%" stopColor="#7C8594" />
        </linearGradient>
        {/* ملمس القماش غير المنسوج (Spunbond) */}
        <pattern id={patternId} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle
            cx="2"
            cy="2"
            r="0.7"
            fill={isDarkBag ? 'rgba(255,255,255,0.09)' : 'rgba(28,27,26,0.06)'}
          />
          <circle
            cx="6"
            cy="6"
            r="0.7"
            fill={isDarkBag ? 'rgba(255,255,255,0.07)' : 'rgba(28,27,26,0.05)'}
          />
        </pattern>
        <filter id="soft-shadow" x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#1C1B1A" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* قاعدة ظل ناعمة */}
      <ellipse cx="140" cy="198" rx="68" ry="8" fill="rgba(28,27,26,0.08)" />

      {shape === 'd-cut' && (
        <g filter="url(#soft-shadow)">
          {/* جسم الشنطة */}
          <rect
            x="84"
            y="38"
            width="112"
            height="152"
            rx="4"
            fill={bagColor}
            stroke={seamColor}
            strokeWidth="1.4"
          />
          <rect x="84" y="38" width="112" height="152" rx="4" fill={`url(#${patternId})`} />

          {/* خط تعزيز منطقة اليد الداخلية */}
          <line
            x1="86"
            y1="72"
            x2="194"
            y2="72"
            stroke={seamColor}
            strokeWidth="1"
            strokeDasharray="4 3"
          />

          {/* فتحة اليد الداخلية (الكلوة) */}
          <path
            d="M 118 52 Q 140 48 162 52 A 6 6 0 0 1 162 64 Q 140 66 118 64 A 6 6 0 0 1 118 52 Z"
            fill="#EFEAE2"
            stroke={seamColor}
            strokeWidth="1.4"
          />

          {/* الطباعة المركزية: لوجو العميل المرفوع أو نص المعاينة */}
          {uploadedLogoUrl ? (
            <image
              href={uploadedLogoUrl}
              x="104"
              y="92"
              width="72"
              height="72"
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            <g transform="translate(140, 126)">
              <rect
                x="-24"
                y="-28"
                width="48"
                height="28"
                rx="4"
                fill="none"
                stroke={resolvedInkPaint}
                strokeWidth="1.6"
                opacity="0.6"
              />
              <text
                x="0"
                y="18"
                textAnchor="middle"
                fill={resolvedInkPaint}
                fontFamily="Outfit, Cairo, sans-serif"
                fontWeight="700"
                fontSize="15"
              >
                {brandText.slice(0, 12)}
              </text>
            </g>
          )}
        </g>
      )}

      {shape === 'loop-tote' && (
        <g filter="url(#soft-shadow)">
          {/* إطار خارجي خفيف للمقبض لضمان وضوح اللون الأبيض أو البيج */}
          <path
            d="M 112 62 C 112 18, 168 18, 168 62"
            fill="none"
            stroke={handleBorderColor}
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          {/* المقابض الخارجية باللون المختار */}
          <path
            d="M 112 62 C 112 18, 168 18, 168 62"
            fill="none"
            stroke={resolvedHandleColor}
            strokeWidth="6.2"
            strokeLinecap="round"
          />

          {/* جسم الشنطة */}
          <path
            d="M 80 62 L 200 62 L 196 188 L 84 188 Z"
            fill={bagColor}
            stroke={seamColor}
            strokeWidth="1.4"
          />
          <path d="M 80 62 L 200 62 L 196 188 L 84 188 Z" fill={`url(#${patternId})`} />

          {/* خط لحام علوي ونقاط تثبيت اليد بلون اليد */}
          <line x1="82" y1="74" x2="198" y2="74" stroke={seamColor} strokeWidth="1" strokeDasharray="3 3" />
          <rect
            x="107"
            y="60"
            width="10"
            height="9"
            rx="1"
            fill={resolvedHandleColor}
            stroke={handleBorderColor}
            strokeWidth="0.9"
          />
          <rect
            x="163"
            y="60"
            width="10"
            height="9"
            rx="1"
            fill={resolvedHandleColor}
            stroke={handleBorderColor}
            strokeWidth="0.9"
          />

          {/* الطباعة: لوجو العميل المرفوع أو نص المعاينة */}
          {uploadedLogoUrl ? (
            <image
              href={uploadedLogoUrl}
              x="102"
              y="92"
              width="76"
              height="76"
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            <>
              <text
                x="140"
                y="124"
                textAnchor="middle"
                fill={resolvedInkPaint}
                fontFamily="Outfit, Cairo, sans-serif"
                fontWeight="700"
                fontSize="16"
              >
                {brandText.slice(0, 12)}
              </text>
              <line x1="112" y1="134" x2="168" y2="134" stroke={resolvedInkPaint} strokeWidth="1.5" opacity="0.7" />
              <text
                x="140"
                y="148"
                textAnchor="middle"
                fill={resolvedInkPaint}
                fontFamily="Outfit, sans-serif"
                fontSize="7"
                letterSpacing="1.6"
                opacity="0.85"
              >
                NON-WOVEN BAG
              </text>
            </>
          )}
        </g>
      )}
    </svg>
  );
};
