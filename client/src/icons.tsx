import { useId, type ReactNode } from "react";

// 全站图标均为本文件内手绘的内联 SVG：统一 24×24 网格、2px 圆头描边、
// currentColor 着色。语义对齐代码原型 alvibecoding.tsx 所用图标
// （Rocket / Lightbulb / ClipboardList / PenTool / Cpu / Code2 / ShieldCheck /
// CloudUpload / TrendingUp / Users / RefreshCw / BookOpen / Layers / Bot /
// Sparkles / Database / Server / Lock / UploadCloud / Calculator / CreditCard /
// BarChart3 / Globe / DollarSign 等），路径为自行绘制的等价图形，不依赖图片资源。

export interface SvgIconProps {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

export type SvgIcon = (props: SvgIconProps) => ReactNode;

function makeIcon(children: ReactNode): SvgIcon {
  return function Icon({ className, "aria-hidden": ariaHidden }: SvgIconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        aria-hidden={ariaHidden}
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    );
  };
}

const dot = (cx: number, cy: number, r = 1.15) => (
  <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
);

export const ArrowRight = makeIcon(<path d="M4 12h15m-6.5-6.5L19 12l-6.5 6.5" />);
export const ChevronRight = makeIcon(<path d="m9 5 7 7-7 7" />);
export const Check = makeIcon(<path d="m4.5 12.5 5 5L19.5 7" />);
export const X = makeIcon(<path d="M6 6l12 12M18 6L6 18" />);
export const Search = makeIcon(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </>,
);
export const Play = makeIcon(
  <path d="M8 5.5v13l11-6.5Z" fill="currentColor" stroke="none" />,
);
export const Sun = makeIcon(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19" />
  </>,
);
export const Moon = makeIcon(
  <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />,
);
export const Bell = makeIcon(
  <>
    <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z" />
    <path d="M10 21a2.2 2.2 0 0 0 4 0" />
  </>,
);
export const Star = makeIcon(
  <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z" />,
);
export const Sparkles = makeIcon(
  <>
    <path d="M11 4l1.7 4.8L17.5 10.5l-4.8 1.7L11 17l-1.7-4.8L4.5 10.5l4.8-1.7Z" />
    <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" />
    {dot(19, 5, 1)}
  </>,
);
export const Rocket = makeIcon(
  <>
    <path d="M12 15c5-3.5 7-8.5 7-12.5C15 2.5 10 4.5 6.5 9.5L4 12l3.5-.5c.8 2 2.3 3.5 4.5 3.5Z" />
    <circle cx="14.5" cy="7" r="1.8" />
    <path d="M6.5 9.5C5 11 4 13.5 4 16l2.5-1M10 17.5c-1 1.5-1.8 3-2 4.5 1.5-.2 3-1 4.5-2" />
  </>,
);
export const Lightbulb = makeIcon(
  <>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3Z" />
  </>,
);
export const ClipboardList = makeIcon(
  <>
    <rect x="5.5" y="4.5" width="13" height="17" rx="2" />
    <rect x="9" y="2.5" width="6" height="4" rx="1.2" />
    <path d="m8.8 12 1.2 1.2 2-2.2M14.5 11.5h1.7M8.8 16.8l1.2 1.2 2-2.2M14.5 16.3h1.7" />
  </>,
);
export const PenTool = makeIcon(
  <>
    <path d="m12 3 5 9-5 9-5-9Z" />
    <circle cx="12" cy="12" r="1.7" />
    <path d="M12 13.7V21" />
  </>,
);
export const Cpu = makeIcon(
  <>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    <path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3" />
  </>,
);
export const Code2 = makeIcon(<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16" />);
export const ShieldCheck = makeIcon(
  <>
    <path d="M12 3 5 5.5v5.7c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.5Z" />
    <path d="m8.8 11.8 2.2 2.2 4.2-4.4" />
  </>,
);
export const CloudUpload = makeIcon(
  <>
    <path d="M7 18.5a4.5 4.5 0 0 1-.6-8.95A6 6 0 0 1 18 8.2a4.2 4.2 0 0 1-1 8.3" />
    <path d="M12 21v-7.5M9 16l3-3 3 3" />
  </>,
);
export const UploadCloud = makeIcon(
  <>
    <path d="M6.5 19a4 4 0 0 1-.5-7.95A5.5 5.5 0 0 1 16.8 9 3.8 3.8 0 0 1 16 16.5" />
    <path d="M12 21v-6M9.5 17.5 12 15l2.5 2.5" />
  </>,
);
export const Upload = makeIcon(
  <>
    <path d="M12 16V4M7 9l5-5 5 5" />
    <path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13A1.5 1.5 0 0 0 20 19.5V17" />
  </>,
);
export const Download = makeIcon(
  <>
    <path d="M12 4v12M7 11l5 5 5-5" />
    <path d="M4 19.5h16" />
  </>,
);
export const TrendingUp = makeIcon(
  <>
    <path d="m3.5 17.5 5.5-5.5 3.5 3.5 7-7" />
    <path d="M14.5 8.5h5v5" />
  </>,
);
export const RefreshCw = makeIcon(
  <>
    <path d="M20 12a8 8 0 0 1-13.9 5.4M4 12a8 8 0 0 1 13.9-5.4" />
    <path d="M18.5 3v4h-4M5.5 21v-4h4" />
  </>,
);
export const RotateCcw = makeIcon(
  <>
    <path d="M4.5 9.5A8 8 0 1 1 4 14" />
    <path d="M4 4v5.5h5.5" />
  </>,
);
export const BookOpen = makeIcon(
  <>
    <path d="M12 6.5C10.5 5 8.3 4.3 4 4.5v14c4.3-.2 6.5.5 8 2 1.5-1.5 3.7-2.2 8-2v-14c-4.3-.2-6.5.5-8 2Z" />
    <path d="M12 6.5v14" />
  </>,
);
export const Layers = makeIcon(
  <>
    <path d="m12 3.5 9 4.5-9 4.5-9-4.5Z" />
    <path d="m4.5 12.5 7.5 3.7 7.5-3.7M4.5 16.5l7.5 3.7 7.5-3.7" />
  </>,
);
export const Bot = makeIcon(
  <>
    <path d="M12 3v3" />
    {dot(12, 2.6, 1.2)}
    <rect x="4.5" y="7" width="15" height="11" rx="3.5" />
    <path d="M2.8 11v3M21.2 11v3" />
    {dot(9, 12, 1.25)}
    {dot(15, 12, 1.25)}
    <path d="M9.5 15.2c.8.7 4.2.7 5 0M9 21h6" />
  </>,
);
export const Database = makeIcon(
  <>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
    <path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13" />
    <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
  </>,
);
export const Server = makeIcon(
  <>
    <rect x="3.5" y="4" width="17" height="7" rx="2" />
    <rect x="3.5" y="13" width="17" height="7" rx="2" />
    {dot(7, 7.5)}
    {dot(7, 16.5)}
    <path d="M11 7.5h6M11 16.5h6" />
  </>,
);
export const Lock = makeIcon(
  <>
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    {dot(12, 15, 1.3)}
    <path d="M12 16.2v1.6" />
  </>,
);
export const Calculator = makeIcon(
  <>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M8.5 7h7" />
    {dot(8.5, 11.5, 0.95)}
    {dot(12, 11.5, 0.95)}
    {dot(15.5, 11.5, 0.95)}
    {dot(8.5, 15, 0.95)}
    {dot(12, 15, 0.95)}
    {dot(15.5, 15, 0.95)}
    <path d="M8.5 18.5h7" />
  </>,
);
export const CreditCard = makeIcon(
  <>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="M3 10h18M6.5 15h4" />
  </>,
);
export const BarChart3 = makeIcon(
  <>
    <path d="M4 4v16h16" />
    <path d="M8 16v-5M12 16V8M16 16v-8" />
  </>,
);
export const Globe = makeIcon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5S14.4 18.1 12 20.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
  </>,
);
export const DollarSign = makeIcon(
  <>
    <path d="M12 3v18" />
    <path d="M16.5 6.2c-.8-1-2.4-1.5-4.5-1.5-2.7 0-4.5 1.4-4.5 3.5 0 4.8 9.5 2.6 9.5 7 0 2.2-2 3.6-5 3.6-2.3 0-4-.8-4.8-2" />
  </>,
);
export const Monitor = makeIcon(
  <>
    <rect x="3" y="4.5" width="18" height="12.5" rx="2" />
    <path d="M9.5 20.5h5M12 17v3.5" />
  </>,
);
export const User = makeIcon(
  <>
    <circle cx="12" cy="8" r="3.8" />
    <path d="M5 20.5c.8-3.4 3.5-5 7-5s6.2 1.6 7 5" />
  </>,
);
export const Users = makeIcon(
  <>
    <circle cx="9" cy="8.5" r="3.4" />
    <path d="M3 20c.7-3 3-4.5 6-4.5s5.3 1.5 6 4.5" />
    <path d="M15.5 5.4a3.4 3.4 0 0 1 0 6.2M17.8 15.8c1.7.6 2.8 2 3.2 4.2" />
  </>,
);
export const GraduationCap = makeIcon(
  <>
    <path d="m12 4 10 4.5-10 4.5L2 8.5Z" />
    <path d="M6 10.8V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.2M22 8.5V15" />
  </>,
);
export const Bookmark = makeIcon(<path d="M7 4h10v16l-5-3.8L7 20Z" />);
export const CheckCircle2 = makeIcon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m8.5 12.3 2.4 2.4 4.6-5" />
  </>,
);
export const ListPlus = makeIcon(
  <>
    <path d="M9 6h11M9 12h7M9 18h7" />
    {dot(4.8, 6, 1)}
    {dot(4.8, 12, 1)}
    {dot(4.8, 18, 1)}
    <path d="M18.5 15.5v5M16 18h5" />
  </>,
);
export const MapIcon = makeIcon(
  <>
    <path d="m3.5 6 5.5-2 6 2 5.5-2v14l-5.5 2-6-2-5.5 2Z" />
    <path d="M9 4v14M15 6v14" />
  </>,
);
export const Trophy = makeIcon(
  <>
    <path d="M8 4h8v5.5a4 4 0 0 1-8 0Z" />
    <path d="M8 5.5H5a3 3 0 0 0 3.2 4M16 5.5h3a3 3 0 0 1-3.2 4" />
    <path d="M12 13.5V17M8.5 20.5h7M10 17h4l.7 3.5H9.3Z" />
  </>,
);
export const Activity = makeIcon(<path d="M3 12h4l2.5-6 4 12 2.5-6H21" />);
export const Copy = makeIcon(
  <>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </>,
);
export const TriangleAlert = makeIcon(
  <>
    <path d="M12 4 21.5 20h-19Z" />
    <path d="M12 10v4.5" />
    {dot(12, 17.4, 1)}
  </>,
);

/** 品牌标记：蓝底圆角方块 + 自绘 A 字形与星芒，纯 SVG。 */
export function BrandMark({ className }: { className?: string }) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradId = `brand-${rawId}`;
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2f8cff" />
          <stop offset="100%" stopColor="#0b4fd6" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" fill={`url(#${gradId})`} />
      <path
        d="M20 9.5 29 29h-4.6l-1.7-4H17.3l-1.7 4H11Zm0 6.2-1.8 4.4h3.6Z"
        fill="#ffffff"
      />
      <path d="M30.5 6.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9Z" fill="#bfe0ff" />
    </svg>
  );
}

/**
 * Hero 右侧插画：AI 笔记本 + 智能机器人，全部为内联 SVG 矢量绘制。
 * 结构思路对齐代码原型 alvibecoding.tsx 的 HeroAiIllustration
 * （渐变屏幕、发光 AI 徽标、机器人面罩双眼、光环与浮动微粒），
 * 坐标与细节为本应用重绘，深浅色适配，任意分辨率锐利。
 */
export function HeroAiIllustration({ dark }: { dark: boolean }) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const screenId = `hero-screen-${rawId}`;
  const bodyId = `hero-body-${rawId}`;
  const visorId = `hero-visor-${rawId}`;
  const glowId = `hero-glow-${rawId}`;
  const chipId = `hero-chip-${rawId}`;
  const particle = dark ? "#7cc4ff" : "#2563eb";
  const orbit = dark ? "#4da3ff" : "#60a5fa";

  return (
    <svg
      viewBox="0 0 440 240"
      className="h-auto w-full"
      role="img"
      aria-label="AI 笔记本电脑与智能机器人矢量插画"
      focusable="false"
    >
      <defs>
        <linearGradient id={screenId} x1="70" y1="45" x2="250" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="52%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id={bodyId} x1="300" y1="25" x2="405" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor={dark ? "#bcd7ff" : "#dbeafe"} />
        </linearGradient>
        <linearGradient id={visorId} x1="318" y1="58" x2="392" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id={chipId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 背景光环与轨道 */}
      <circle cx="175" cy="122" r="96" fill={`url(#${glowId})`} opacity={dark ? 0.75 : 0.5} />
      <circle cx="355" cy="108" r="78" fill={`url(#${glowId})`} opacity={dark ? 0.6 : 0.38} />
      <ellipse
        cx="220" cy="122" rx="196" ry="88" fill="none" stroke={orbit}
        strokeOpacity={dark ? 0.35 : 0.28} strokeWidth="1.6" strokeDasharray="3 7"
        transform="rotate(-8 220 122)"
      />
      <ellipse cx="168" cy="218" rx="104" ry="10" fill="#0b3d91" opacity={dark ? 0.35 : 0.14} />
      <ellipse cx="355" cy="218" rx="62" ry="9" fill="#0b3d91" opacity={dark ? 0.35 : 0.14} />

      {/* 浮动代码微粒与节点 */}
      <g opacity="0.85">
        <rect x="24" y="42" width="44" height="7" rx="3.5" fill={particle} opacity="0.38" />
        <rect x="14" y="58" width="28" height="7" rx="3.5" fill={particle} opacity="0.5" />
        <rect x="34" y="74" width="34" height="7" rx="3.5" fill={particle} opacity="0.28" />
        <circle cx="282" cy="38" r="4.5" fill="#38bdf8" />
        <circle cx="298" cy="24" r="2.8" fill="#818cf8" />
        <circle cx="52" cy="150" r="3.5" fill="#38bdf8" opacity="0.8" />
        <path d="M40 178l11-11 11 11" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        <path d="M404 34l2.2 5.8 5.8 2.2-5.8 2.2-2.2 5.8-2.2-5.8-5.8-2.2 5.8-2.2Z" fill="#fbbf24" opacity="0.9" />
        <path d="M92 24l1.6 4.2 4.2 1.6-4.2 1.6L92 35.6l-1.6-4.2-4.2-1.6 4.2-1.6Z" fill="#38bdf8" opacity="0.85" />
      </g>

      {/* AI 笔记本电脑 */}
      <g transform="translate(66 48) skewX(-4)">
        <rect x="16" y="10" width="168" height="110" rx="12" fill="#0f172a" stroke="#60a5fa" strokeWidth="2.4" />
        <rect x="25" y="19" width="150" height="92" rx="7" fill={`url(#${screenId})`} />
        <path
          d="M25 42h150M25 65h150M25 88h150M62 19v92M100 19v92M138 19v92"
          stroke="#ffffff" strokeOpacity="0.13" strokeWidth="1.1"
        />
        <rect x="72" y="40" width="56" height="50" rx="11" fill="#0f172a" fillOpacity="0.48" stroke="#7dd3fc" strokeWidth="2" />
        <path d="M84 40v-7M100 40v-7M116 40v-7M84 97v-7M100 97v-7M116 97v-7M72 52h-7M72 65h-7M72 78h-7M135 52h-7M135 65h-7M135 78h-7" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
        <text
          x="100" y="74" textAnchor="middle" fill="#ffffff" fontSize="25"
          fontWeight="800" fontFamily="system-ui, sans-serif"
        >
          AI
        </text>
        <rect x="34" y="28" width="26" height="5" rx="2.5" fill="#bae6fd" opacity="0.75" />
        <rect x="140" y="28" width="24" height="5" rx="2.5" fill="#bae6fd" opacity="0.55" />
        <rect x="34" y="96" width="34" height="5" rx="2.5" fill="#bae6fd" opacity="0.5" />
        <rect x="132" y="96" width="32" height="5" rx="2.5" fill="#bae6fd" opacity="0.65" />
        <path d="M2 122h196l-14 15H16Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.4" />
        <rect x="82" y="125" width="36" height="4" rx="2" fill="#38bdf8" opacity="0.85" />
      </g>

      {/* 机器人指向笔记本的交互光线 */}
      <path
        d="M292 132 C272 122 258 112 246 98" fill="none" stroke="#38bdf8"
        strokeWidth="2.2" strokeLinecap="round" strokeDasharray="1 7" opacity="0.9"
      />
      <circle cx="244" cy="96" r="4" fill="#38bdf8" />

      {/* 智能机器人 */}
      <g transform="translate(292 18)">
        <line x1="64" y1="10" x2="64" y2="26" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="64" cy="8" r="6" fill="#38bdf8" />
        <circle cx="66" cy="6" r="2" fill="#ffffff" />
        {/* 手臂（先画，压在躯干下） */}
        <path d="M30 122 Q6 132 -4 114" fill="none" stroke={dark ? "#bcd7ff" : "#dbeafe"} strokeWidth="13" strokeLinecap="round" />
        <circle cx="-5" cy="112" r="7" fill="#38bdf8" />
        <path d="M98 122 Q118 112 124 94" fill="none" stroke={dark ? "#bcd7ff" : "#dbeafe"} strokeWidth="13" strokeLinecap="round" />
        <circle cx="125" cy="92" r="7" fill="#60a5fa" />
        {/* 头部 */}
        <rect x="22" y="24" width="84" height="64" rx="29" fill={`url(#${bodyId})`} stroke="#93c5fd" strokeWidth="2.2" />
        <rect x="12" y="43" width="11" height="27" rx="5.5" fill="#3b82f6" />
        <rect x="105" y="43" width="11" height="27" rx="5.5" fill="#3b82f6" />
        <rect x="33" y="36" width="62" height="38" rx="15" fill={`url(#${visorId})`} />
        <circle cx="51" cy="53" r="6" fill="#38bdf8" />
        <circle cx="77" cy="53" r="6" fill="#38bdf8" />
        <circle cx="53.2" cy="50.8" r="2" fill="#ffffff" />
        <circle cx="79.2" cy="50.8" r="2" fill="#ffffff" />
        <path d="M56 64q8 6 16 0" fill="none" stroke="#7dd3fc" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="40" cy="65" r="3" fill="#f9a8d4" opacity="0.75" />
        <circle cx="88" cy="65" r="3" fill="#f9a8d4" opacity="0.75" />
        {/* 颈部与躯干 */}
        <rect x="51" y="88" width="26" height="9" rx="4.5" fill="#3b82f6" />
        <rect x="29" y="96" width="70" height="62" rx="24" fill={`url(#${bodyId})`} stroke="#93c5fd" strokeWidth="2.2" />
        <circle cx="64" cy="127" r="15" fill="#eff6ff" stroke={`url(#${chipId})`} strokeWidth="3" />
        <text
          x="64" y="132" textAnchor="middle" fill="#1d4ed8" fontSize="11.5"
          fontWeight="800" fontFamily="system-ui, sans-serif"
        >
          AI
        </text>
        <rect x="44" y="148" width="40" height="4.5" rx="2.25" fill="#93c5fd" opacity="0.8" />
        {/* 脚部 */}
        <rect x="38" y="160" width="20" height="9" rx="4.5" fill="#3b82f6" />
        <rect x="70" y="160" width="20" height="9" rx="4.5" fill="#3b82f6" />
      </g>
    </svg>
  );
}
