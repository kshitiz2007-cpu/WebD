export const MOTION_PRESET_FILE = 'webd-motion.preset.json';

export type MotionReveal = 'none' | 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'zoom-out' | 'blur-up' | 'flip-up';
export type MotionHover = 'none' | 'lift' | 'scale-pop' | 'glow-ring' | 'press-tap' | 'tilt-soft' | 'border-shimmer';
export type MotionLoop = 'none' | 'float' | 'pulse-soft' | 'glow-pulse' | 'wave';
export type MotionPresetRule = {
  id: string;
  name: string;
  target: string;
  enabled: boolean;
  config: {
    reveal: MotionReveal;
    hover: MotionHover;
    loop: MotionLoop;
    easing: 'smooth' | 'spring' | 'snappy' | 'linear';
    duration: number;
    delay: number;
    staggerChildren: boolean;
  };
};
export type MotionPreset = {
  schemaVersion: 1;
  name: string;
  description?: string;
  settings: { enabled: boolean; respectReducedMotion: boolean; intensity: number };
  rules: MotionPresetRule[];
};

const rule = (id: string, name: string, target: string, reveal: MotionReveal, hover: MotionHover = 'none', loop: MotionLoop = 'none'): MotionPresetRule => ({
  id, name, target, enabled: true,
  config: { reveal, hover, loop, easing: 'smooth', duration: 0.7, delay: 0, staggerChildren: false },
});

export const DEFAULT_MOTION_PRESET: MotionPreset = {
  schemaVersion: 1,
  name: 'WebD Motion Starter',
  description: 'Balanced reveal, hover, and ambient motion preset.',
  settings: { enabled: true, respectReducedMotion: true, intensity: 1 },
  rules: [
    rule('hero-title', 'Hero headings', 'h1', 'fade-up'),
    rule('section-headings', 'Section headings', 'h2', 'fade-up'),
    rule('body-copy', 'Paragraphs', 'p', 'fade-up'),
    rule('links-buttons', 'Buttons and links', 'button', 'none', 'lift'),
    rule('cards', 'Cards', '.card', 'fade-up', 'lift'),
  ],
};

export function normalizeMotionPreset(value: unknown): MotionPreset {
  const parsed = parseMotionPreset(value);
  return parsed;
}

export function parseMotionPreset(input: string | unknown): MotionPreset {
  const raw = typeof input === 'string' ? JSON.parse(input) : input;
  if (!raw || typeof raw !== 'object') throw new Error('Invalid motion preset JSON.');
  const obj = raw as Partial<MotionPreset>;
  if (!Array.isArray(obj.rules)) throw new Error('Preset must contain a rules array.');
  const base = DEFAULT_MOTION_PRESET;
  const settings = { ...base.settings, ...(obj.settings || {}) };
  const rules = obj.rules.map((item: any, index: number) => {
    const fallback = base.rules[index] || rule('rule-' + index, 'Rule ' + (index + 1), 'p', 'none');
    const config = { ...fallback.config, ...(item?.config || {}) };
    return { ...fallback, ...item, id: String(item?.id || fallback.id || 'rule-' + index), name: String(item?.name || fallback.name), target: String(item?.target || fallback.target), enabled: item?.enabled !== false, config };
  });
  return { schemaVersion: 1, name: String(obj.name || base.name), description: String(obj.description || ''), settings, rules };
}

export function serializeMotionPreset(preset: MotionPreset): string {
  return JSON.stringify(normalizeMotionPreset(preset), null, 2);
}

function safeId(id: string) { return id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60); }
function cssForPreset(preset: MotionPreset): string {
  if (!preset.settings.enabled) return '';
  const rules: string[] = [];
  for (const item of preset.rules) {
    if (!item.enabled) continue;
    const id = safeId(item.id);
    const selectors = item.target === '*' ? '[data-webd-motion]' : item.target === '.card' ? '.card, article' : item.target;
    const selector = selectors.split(',').map((s) => s.trim() + '.webd-motion-' + id).join(', ');
    const c = item.config;
    const scale = Math.max(0, preset.settings.intensity);
    const duration = Math.max(0.05, c.duration / Math.max(0.1, scale));
    let from = 'opacity:0; transform:translate3d(0,0,0);';
    switch (c.reveal) {
      case 'fade-up': from = 'opacity:0; transform:translate3d(0,' + (24 * scale) + 'px,0);'; break;
      case 'fade-down': from = 'opacity:0; transform:translate3d(0,' + (-24 * scale) + 'px,0);'; break;
      case 'fade-left': from = 'opacity:0; transform:translate3d(' + (24 * scale) + 'px,0,0);'; break;
      case 'fade-right': from = 'opacity:0; transform:translate3d(' + (-24 * scale) + 'px,0,0);'; break;
      case 'zoom-in': from = 'opacity:0; transform:scale(' + Math.max(0.2, 1 - 0.12 * scale) + ');'; break;
      case 'zoom-out': from = 'opacity:0; transform:scale(' + (1 + 0.12 * scale) + ');'; break;
      case 'blur-up': from = 'opacity:0; transform:translateY(' + (16 * scale) + 'px); filter:blur(8px);'; break;
      case 'flip-up': from = 'opacity:0; transform:perspective(800px) rotateX(12deg) translateY(16px);'; break;
      default: from = 'opacity:1; transform:none;';
    }
    if (c.reveal !== 'none') {
      rules.push(selector + '{' + from + ' transition:opacity ' + duration + 's ease, transform ' + duration + 's ease, filter ' + duration + 's ease; will-change:opacity,transform; }');
      rules.push(selector + '.webd-motion-visible{opacity:1!important;transform:none!important;filter:none!important;transition-delay:' + Math.max(0, c.delay) + 's!important;}');
    }
    if (c.hover !== 'none') {
      const hover = c.hover === 'lift' ? 'transform:translateY(-5px);box-shadow:0 12px 28px rgba(0,0,0,.14);' : c.hover === 'scale-pop' ? 'transform:scale(1.04);' : c.hover === 'glow-ring' ? 'box-shadow:0 0 0 2px currentColor,0 0 22px currentColor;' : c.hover === 'press-tap' ? 'transform:scale(.97);' : c.hover === 'tilt-soft' ? 'transform:perspective(800px) rotateX(2deg) rotateY(2deg);' : 'background-image:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);';
      rules.push(selector + ':hover{' + hover + ' transition:transform .25s ease,box-shadow .25s ease; }');
    }
    if (c.loop !== 'none') {
      const anim = c.loop === 'float' ? 'webdMotionFloat' : c.loop === 'pulse-soft' ? 'webdMotionPulse' : c.loop === 'glow-pulse' ? 'webdMotionGlow' : 'webdMotionWave';
      rules.push(selector + '{animation:' + anim + ' 3.5s ease-in-out infinite;}');
    }
  }
  const keyframes = '@keyframes webdMotionFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes webdMotionPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}@keyframes webdMotionGlow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.15)}}@keyframes webdMotionWave{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}';
  const reduced = preset.settings.respectReducedMotion ? '@media(prefers-reduced-motion:reduce){' + rules.join('') + '*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}' : '';
  return '<style id="webd-motion-preset">' + keyframes + rules.join('') + reduced + '</style>';
}

export function applyMotionPresetToFiles(files: Record<string, string>, preset: MotionPreset): Record<string, string> {
  const next = { ...files };
  const safePreset = normalizeMotionPreset(preset);
  for (const [filePath, source] of Object.entries(next)) {
    if (!/\.(tsx|jsx|html)$/i.test(filePath)) continue;
    let updated = source;
    for (const item of safePreset.rules) {
      if (!item.enabled) continue;
      const id = safeId(item.id);
      const tag = item.target;
      const matcher = tag === '.card'
        ? /(<(?:article|div)[^>]*?)(\s*\/?>)/gi
        : new RegExp('(<'+tag+'(?=[\\s/>])[^>]*?)(\\s*/?>)', 'gi');
      updated = updated.replace(matcher, (match, before: string, close: string) => {
        const cls = before.match(/\bclassName?=(['"])(.*?)\1/i);
        if (tag === '.card' && !/^<article/i.test(before) && !(cls && cls[2].split(/\s+/).includes('card'))) return match;
        if (cls) {
          if (cls[2].split(/\s+/).includes('webd-motion-' + id)) return match;
          return before.replace(cls[0], 'className=' + cls[1] + cls[2] + ' webd-motion-' + id + cls[1]) + close;
        }
        return before + ' className="webd-motion-' + id + '"' + close;
      });
    }
    next[filePath] = updated;
  }
  const css = cssForPreset(safePreset);
  const cssPath = Object.keys(next).find((path) => /\.css$/i.test(path));
  if (cssPath && css) next[cssPath] = next[cssPath] + '\n/* WebD imported motion preset */\n' + css;
  return next;
}
