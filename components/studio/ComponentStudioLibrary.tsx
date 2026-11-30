'use client';

import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Bookmark, Shuffle, Copy, Check, X, SlidersHorizontal, ArrowUpRight, Layers } from 'lucide-react';

type Effect = { name: string; category: string; description: string; trigger: string; tech: string; intensity: 'Low'|'Medium'|'High'|'Experimental'; prompt: string };

const groups: Record<string, string[]> = {
  '3D & Spatial': ['Perspective Tilt','Parallax Depth Engine','Z-Axis Elevation','Spatial Card Stack','3D Flip Reveal','Hover Elevation','Orbital Interface','Infinite 3D Gallery','Cylinder Carousel','Spherical Image Dome','Perspective Grid','Camera Dolly Zoom','Spatial Pinning','Depth-of-Field Focus','Spatial Navigation','Gravity Layout','3D Accordion','Card Wheel Bloom','Infinite Conveyor','Ribbon Gallery'],
  'Cursor & Pointer': ['Magnetic Cursor','Cursor Spotlight','Cursor Halo','Cursor Trail','Fluid Cursor','Blob Cursor','Context Cursor','Cursor Text Reveal','Cursor Repulsion','Attraction Field','Proximity Magnification','Distortion Lens','Multi-Trail Ghosting','Particle Burst','Liquid Brush'],
  'Glass & Materials': ['Liquid Glass','Frosted Glass','Holographic Foil','Chromatic Glass','Liquid Metal','Mercury Morph','Prismatic Lens','Crystal Refraction','Glass Edge Highlight','Specular Sweep','Fresnel Glow','Iridescent Shell','Soft Clay','Pearl Surface','Subsurface Glow'],
  'Cards': ['Holo Card','Spotlight Card','Magnetic Card','Flip Card','Fold Card','Stacking Cards','Depth Cards','Shatter Card','Morph Card','Liquid Card','Glass Stack','Infinite Card Loop','Focus Card','Swipe Deck','Parallax Card'],
  'Buttons': ['Magnetic Button','Jelly Button','Liquid Button','Morph Button','Shimmer Button','Glow Button','3D Push Button','Flip Button','Border Beam Button','Neon Pulse Button','Ripple Button','Gooey Button','Particle Button','Liquid Metal Button','Hold-to-Confirm','Slide-to-Confirm','Progress Fold','Morphing CTA','Elastic Snap Button','Magnetic Icon Button'],
  'Navigation': ['Floating Dock','Magnetic Dock','Expanding Dock','Morphing Navbar','Liquid Navigation','Spatial Radial Menu','Circular Navigation','Orbit Navigation','Command Palette','Mega Menu Morph','Animated Breadcrumb','Glass Navigation Bar','Floating Pill Navigation','Scroll-Condensed Header','Contextual Menu','Direction-Aware Dropdown','Shared-Layout Navigation','Sliding Active Indicator','3D Tab Bar','Expandable Navigation Island'],
  'Motion': ['Spring Physics','Inertia Motion','Elastic Overshoot','Staggered Entrance','Cascade Reveal','Morph Transition','Shared Element Transition','Crossfade','Mask Reveal','Directional Wipe','Glitch Transition','RGB Split','Liquid Warp','Motion Blur','Scale Drift','Breathing Animation','Wave Motion','Scroll-Linked Motion','Velocity-Based Motion'],
  'Scroll Experiences': ['Scroll Reveal','Scroll Parallax','Horizontal Scroll Story','Pinned Storytelling','Scroll-Driven Camera','Zoom Through Scene','Image Sequence Scroll','Text Transform Scroll','Section Morph','Scroll Velocity Blur','Sticky Narrative','Depth-Based Scroll','Scroll Progress HUD','Scroll Snap Gallery','Infinite Scroll Canvas','Scroll-Triggered Particle Burst'],
  'Ambient Environments': ['Aurora Field','Starfield Drift','Particle Network','Digital Rain','Infinite Grid','Fluid Simulation','Noise Terrain','Wave Field','Black Hole Vortex','Volumetric Light','Firefly Field','Floating Dust','Reactive Nebula','Shader Skybox','Audio-Reactive Environment'],
  'Data Visualization': ['Orbital Data Visualization','3D Node Graph','Force-Directed Network','Particle Data Stream','Holographic Radar','Depth Chart','Exploded Data View','Morphing Chart','Liquid Progress Ring','Dynamic Heatmap'],
  'Experimental Shaders': ['SDF Morphing','Raymarching Scene','Signed Distance UI','Shader Displacement','Pixel Sorting Reveal','Voronoi Fracture','Kaleidoscope Lens','Feedback Loop','Temporal Echo','Fluid Typography','Reactive Morphing Mesh','Procedural Growth','Topological Transition','Gravitational UI','Reality Distortion Lens'],
  'Finishing Effects': ['Micro-Glow','Edge Lighting','Ambient Shadow','Soft Bloom','Grain Overlay','Light Sweep','Animated Border Gradient','Noise Texture','Dynamic Contrast','Micro-Interaction Feedback','Focus Ring Animation','Tactile Feedback Motion','Ambient Color Bleed','Shadow Diffusion','Optical Alignment Motion']
};

const triggers = ['Hover','Click','Scroll','Drag','Auto'];
const techs = ['CSS','Motion','Canvas','WebGL'];
const intensities: Effect['intensity'][] = ['Low','Medium','High','Experimental'];
const descriptions: Record<string, string> = {
  '3D & Spatial': 'Spatial depth, perspective, and layered motion that gives interface elements a tactile sense of place.',
  'Cursor & Pointer': 'Pointer-aware feedback that makes the interface respond to proximity and movement.',
  'Glass & Materials': 'Material-driven surface styling using translucency, reflection, refraction, and light.',
  'Cards': 'Interactive card patterns for revealing, browsing, and emphasizing content.',
  'Buttons': 'Action controls with tactile, fluid, magnetic, or luminous feedback.',
  'Navigation': 'Navigation patterns that adapt, expand, and transition between interface states.',
  'Motion': 'Motion systems that use timing, velocity, and transitions to communicate state.',
  'Scroll Experiences': 'Scroll-linked narratives and transitions that turn page movement into interaction.',
  'Ambient Environments': 'Atmospheric backgrounds and generative visuals that create depth without distracting.',
  'Data Visualization': 'Spatial and dynamic representations for exploring complex information.',
  'Experimental Shaders': 'GPU-driven effects and procedural visuals for expressive interface moments.',
  'Finishing Effects': 'Polish details that elevate perceived quality, clarity, and responsiveness.'
};

const library: Effect[] = Object.entries(groups).flatMap(([category, names]) => names.map((name, index) => ({
  name, category, description: descriptions[category], trigger: triggers[index % triggers.length], tech: techs[index % techs.length], intensity: intensities[index % intensities.length],
  prompt: `Implement a ${name} effect in a premium web UI. Category: ${category}. Use ${techs[index % techs.length]} where appropriate, smooth motion, responsive interaction, accessible keyboard behavior, and reduced-motion support. Keep it performant and purposeful.`
})));

function Demo({ effect, index }: { effect: Effect; index: number }) {
  const [flip, setFlip] = useState(false);
  return <div className="cl-demo" aria-label={effect.name + ' preview'}>
    <div className={`cl-demo-bg cl-demo-bg-${index % 5}`} />
    {effect.category === 'Cards' || effect.category === '3D & Spatial' ? (
      <motion.div onClick={() => setFlip(!flip)} whileHover={{ rotateY: 12, rotateX: -8, y: -5 }} className="cl-demo-object cl-tilt">
        <Sparkles size={18}/><span>{flip ? 'Interactive state' : effect.name}</span><small>Tap / hover to explore</small>
      </motion.div>
    ) : effect.category === 'Buttons' ? (
      <motion.button onClick={() => setFlip(!flip)} whileHover={{ scale: 1.08, y: -3 }} whileTap={{ scale: .94 }} className="cl-demo-button">{flip ? 'Activated ✓' : effect.name}</motion.button>
    ) : effect.category === 'Navigation' ? (
      <div className="cl-demo-dock">{['◈','⌘','✦','◎'].map((i,k)=><motion.button key={i} whileHover={{scale:1.3,y:-6}} onClick={()=>setFlip(k===1)} className={flip&&k===1?'active':''}>{i}</motion.button>)}</div>
    ) : effect.category === 'Ambient Environments' || effect.category === 'Experimental Shaders' ? (
      <div className="cl-demo-orb"><motion.div animate={{rotate:360,scale:[1,.96,1]}} transition={{duration:12,repeat:Infinity,ease:'linear'}}/><Sparkles size={22}/></div>
    ) : effect.category === 'Scroll Experiences' ? (
      <div className="cl-demo-bars">{[28,52,72,44,86].map((h,k)=><motion.span key={k} initial={{height:12}} animate={{height:h}} transition={{duration:.5,delay:k*.08}} />)}</div>
    ) : (
      <motion.div className="cl-demo-chip" whileHover={{scale:1.08,rotate:2}} whileTap={{scale:.95}} onClick={()=>setFlip(!flip)}>{flip?'Effect active':effect.name}<Sparkles size={15}/></motion.div>
    )}
  </div>;
}

export default function ComponentStudioLibrary() {
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('All effects');
  const [trigger,setTrigger]=useState('Any trigger');
  const [tech,setTech]=useState('Any tech');
  const [intensity,setIntensity]=useState('Any intensity');
  const [favorites,setFavorites]=useState<string[]>([]);
  const [activeTab,setActiveTab]=useState<'effects'|'tokens'|'playground'>('effects');
  const [theme,setTheme]=useState<'dark'|'light'>('dark');
  const [spacing,setSpacing]=useState(24);
  const [radius,setRadius]=useState(18);
  const [accent,setAccent]=useState('#8b78ff');
  const [previewHover,setPreviewHover]=useState(false);
  const [showGrid,setShowGrid]=useState(true);
  useEffect(()=>{try{const saved=localStorage.getItem('webd-component-library-favorites');if(saved)setFavorites(JSON.parse(saved));}catch{}},[]);
  useEffect(()=>{try{localStorage.setItem('webd-component-library-favorites',JSON.stringify(favorites));}catch{}},[favorites]);
  const [onlyFav,setOnlyFav]=useState(false);
  const [selected,setSelected]=useState<Effect|null>(null);
  const [copied,setCopied]=useState('');
  const categories=Object.keys(groups);
  const filtered = useMemo(() => {
    return library.filter((e) => {
      const matchesCategory = category === 'All effects' || e.category === category;
      const matchesQuery = !query || [e.name, e.category, e.description, e.tech, e.trigger]
        .join(' ').toLowerCase().includes(query.toLowerCase());
      const matchesTrigger = trigger === 'Any trigger' || e.trigger === trigger;
      const matchesTech = tech === 'Any tech' || e.tech === tech;
      const matchesIntensity = intensity === 'Any intensity' || e.intensity === intensity;
      const matchesFavorite = !onlyFav || favorites.includes(e.name);
      return matchesCategory && matchesQuery && matchesTrigger && matchesTech && matchesIntensity && matchesFavorite;
    });
  }, [query, category, trigger, tech, intensity, onlyFav, favorites]);
  const copy=async(text:string,name:string)=>{try{await navigator.clipboard.writeText(text);setCopied(name);setTimeout(()=>setCopied(''),1600)}catch{}};
  const pickRandom=()=>{const list=filtered.length?filtered:library;const item=list[Math.floor(Math.random()*list.length)];setSelected(item)};
  return <main className="component-library-shell">
    <div className="cl-aurora cl-aurora-a"/><div className="cl-aurora cl-aurora-b"/><div className="cl-grain"/>
    <header className="cl-topbar"><div className="cl-brand"><div className="cl-logo"><Layers size={18}/></div><span>WebD <b>Component Studio</b></span><span className="cl-badge">LIBRARY</span></div><div className="cl-top-links"><span className="cl-live"><i/> Live previews</span><a href="/">Back to Studio <ArrowUpRight size={14}/></a></div></header>
    <section className="cl-hero"><div className="cl-eyebrow"><Sparkles size={14}/> INTERACTION PLAYGROUND</div><h1>Components that<br/><em>come alive.</em></h1><p>Explore motion, materials, spatial UI and experimental effects. Find an effect, play with it, and copy a build prompt.</p><div className="cl-hero-actions"><button className="cl-primary" onClick={()=>document.getElementById('cl-library')?.scrollIntoView({behavior:'smooth'})}>Explore library <ArrowUpRight size={16}/></button><button className="cl-secondary" onClick={pickRandom}><Shuffle size={16}/> Surprise me</button></div><div className="cl-hero-stats"><div><strong>{library.length}+</strong><span>effects</span></div><div><strong>{categories.length}</strong><span>categories</span></div><div><strong>∞</strong><span>possibilities</span></div></div></section>
    <section className="cl-library cl-workbench">
      <div className="cl-section-heading"><div><div className="cl-eyebrow">DESIGN WORKBENCH</div><h2>Build the look, not just the effect.</h2></div><span className="cl-badge">LIVE CONTROLS</span></div>
      <div className="cl-workbench-tabs">
        {(['effects','tokens','playground'] as const).map(tab=><button key={tab} className={activeTab===tab?'selected':''} onClick={()=>setActiveTab(tab)}>{tab==='effects'?'Effects':tab==='tokens'?'Design tokens':'Live playground'}</button>)}
      </div>
      {activeTab==='tokens'&&<div className="cl-token-layout">
        <div className="cl-token-controls">
          <label>Accent color <input aria-label="Accent color" type="color" value={accent} onChange={e=>setAccent(e.target.value)}/></label>
          <label>Spacing <strong>{spacing}px</strong><input type="range" min="8" max="64" step="4" value={spacing} onChange={e=>setSpacing(Number(e.target.value))}/></label>
          <label>Corner radius <strong>{radius}px</strong><input type="range" min="0" max="36" step="2" value={radius} onChange={e=>setRadius(Number(e.target.value))}/></label>
          <label className="cl-switch"><input type="checkbox" checked={theme==='dark'} onChange={e=>setTheme(e.target.checked?'dark':'light')}/> Dark surfaces</label>
          <label className="cl-switch"><input type="checkbox" checked={showGrid} onChange={e=>setShowGrid(e.target.checked)}/> Show layout grid</label>
          <button className="cl-primary" onClick={()=>copy(`:root { --accent: ${accent}; --space-unit: ${spacing}px; --radius-card: ${radius}px; }\n.card { background: ${theme==='dark'?'#141827':'#ffffff'}; border-radius: var(--radius-card); padding: var(--space-unit); border: 1px solid ${theme==='dark'?'#ffffff18':'#dbe2ef'}; }\n::selection { background: ${accent}; color: white; }`,'Design tokens')}>{copied==='Design tokens'?<Check size={14}/>:<Copy size={14}/>} Copy CSS tokens</button>
        </div>
        <div className={`cl-token-preview ${theme==='light'?'light':''} ${showGrid?'grid':''}`} style={{'--token-accent':accent,'--token-space':`${spacing}px`,'--token-radius':`${radius}px`} as React.CSSProperties}>
          <div className="cl-token-preview-card"><span className="cl-token-label">LIVE PREVIEW</span><h3>Design with intention.</h3><p>Consistent spacing, clear hierarchy, and one memorable accent.</p><button>Explore components <ArrowUpRight size={14}/></button></div>
          <div className="cl-token-swatches"><i/><i/><i/></div>
        </div>
      </div>}
      {activeTab==='playground'&&<div className="cl-playground">
        <div className="cl-playground-copy"><div className="cl-eyebrow">INTERACTION SANDBOX</div><h3>Test the micro-interaction.</h3><p>Hover or focus the preview to see elevation, glow and motion. Toggle grid to inspect alignment.</p><label className="cl-switch"><input type="checkbox" checked={showGrid} onChange={e=>setShowGrid(e.target.checked)}/> Layout grid</label></div>
        <button className={`cl-interaction-preview ${previewHover?'is-active':''} ${showGrid?'grid':''}`} onMouseEnter={()=>setPreviewHover(true)} onMouseLeave={()=>setPreviewHover(false)} onFocus={()=>setPreviewHover(true)} onBlur={()=>setPreviewHover(false)} onClick={()=>setPreviewHover(v=>!v)}><Sparkles size={22}/><strong>{previewHover?'That’s the feeling.':'Hover / focus / click'}</strong><span>Magnetic lift · Soft glow · Spring feedback</span></button>
      </div>}
    </section>
    <section id="cl-library" className="cl-library">
      <div className="cl-section-heading"><div><div className="cl-eyebrow">THE COLLECTION</div><h2>Effect library</h2></div><button className={onlyFav?'cl-fav-active':'cl-secondary'} onClick={()=>setOnlyFav(!onlyFav)}><Bookmark size={15}/> Saved ({favorites.length})</button></div>
      <div className="cl-toolbar"><label className="cl-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search effects, tags, technologies…"/><kbd>⌕</kbd></label><select value={trigger} onChange={e=>setTrigger(e.target.value)}><option>Any trigger</option>{triggers.map(v=><option key={v}>{v}</option>)}</select><select value={tech} onChange={e=>setTech(e.target.value)}><option>Any tech</option>{techs.map(v=><option key={v}>{v}</option>)}</select><select value={intensity} onChange={e=>setIntensity(e.target.value)}><option>Any intensity</option>{intensities.map(v=><option key={v}>{v}</option>)}</select></div>
      <div className="cl-category-row">{['All effects',...categories].map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'selected':''}>{c}</button>)}</div>
      <div className="cl-result-line"><span>{filtered.length} effects</span><span><SlidersHorizontal size={13}/> Filtered collection</span></div>
      <div className="cl-grid">{filtered.map((e,i)=><motion.article key={e.name} layout initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.22}} className="cl-card"><Demo effect={e} index={i}/><div className="cl-card-content"><div className="cl-card-meta"><span>{e.category}</span><button className={favorites.includes(e.name)?'saved':''} aria-label="Save favorite" onClick={()=>setFavorites(prev=>prev.includes(e.name)?prev.filter(n=>n!==e.name):[...prev,e.name])}><Bookmark size={15}/></button></div><h3>{e.name}</h3><p>{e.description}</p><div className="cl-tags"><span>{e.trigger}</span><span>{e.tech}</span><span>{e.intensity}</span></div><div className="cl-card-actions"><button onClick={()=>setSelected(e)}>Details <ArrowUpRight size={14}/></button><button onClick={()=>copy(e.prompt,e.name)}>{copied===e.name?<Check size={14}/>:<Copy size={14}/>} {copied===e.name?'Copied':'Prompt'}</button></div></div></motion.article>)}</div>
      {!filtered.length&&<div className="cl-empty">No matching effects. Try a different search or reset filters.</div>}
    </section>
    <footer className="cl-footer"><span>WEBd / COMPONENT STUDIO</span><span>Built for exploration · Motion with purpose</span></footer>
    <AnimatePresence>{selected&&<motion.div className="cl-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><motion.div className="cl-modal" initial={{opacity:0,y:24,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12}} onClick={e=>e.stopPropagation()}><button className="cl-close" onClick={()=>setSelected(null)}><X size={18}/></button><div className="cl-eyebrow">EFFECT DETAILS</div><h2>{selected.name}</h2><p>{selected.description}</p><div className="cl-tags"><span>{selected.category}</span><span>{selected.trigger}</span><span>{selected.tech}</span><span>{selected.intensity}</span></div><div className="cl-prompt"><label>AI IMPLEMENTATION PROMPT</label><pre>{selected.prompt}</pre></div><button className="cl-primary cl-copy-full" onClick={()=>copy(selected.prompt,selected.name)}>{copied===selected.name?<Check size={16}/>:<Copy size={16}/>} {copied===selected.name?'Copied to clipboard':'Copy implementation prompt'}</button></motion.div></motion.div>}</AnimatePresence>
  </main>;
}
