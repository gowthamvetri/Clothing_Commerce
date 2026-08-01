import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as fabric from 'fabric';
import QRCode from 'qrcode';
import FabricCatalog from '../../designer/FabricCatalog';
import useCartStore from '../../store/cartStore';
import { toast } from 'react-hot-toast';
import './DesignerPage.css';

/* ───── constants ───── */
const COLORS = [
  '#ffffff', '#1a1a1a', '#1e3a5f', '#dc2626', '#166534', '#0d9488',
  '#78350f', '#1d4ed8', '#7c3aed', '#ea580c', '#ec4899', '#6b7280',
  '#7f1d1d', '#eab308', '#38bdf8', '#65a30d',
];
const PRINT_METHODS = [
  'Block Printing', 'Digital printing (DTG)', 'DTF Printing',
  'Embroidery', 'Screen Printing', 'Sublimation Printing',
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];
const FONTS = ['Inter', 'Arial', 'Georgia', 'Courier New', 'Times New Roman', 'Verdana', 'Impact', 'Trebuchet MS'];
const FONT_SIZES = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 42];
const TABS = ['product', 'text', 'graphics', 'qrcode'];

const ICO = {
  undo: '↺', redo: '↻', zoomIn: '＋', zoomOut: '−', flipH: '⇔', flipV: '⇕',
  centerH: '⊞', delete: '✕', lock: '🔒', unlock: '🔓', eye: '👁', hide: '⊘',
  up: '▲', down: '▼', save: '💾', cart: '🛒', download: '⬇',
};

/**
 * Professional t-shirt color tinting using the MULTIPLY blend mode technique.
 */
function tintImage(img, hexColor) {
  const W = img.naturalWidth || img.width;
  const H = img.naturalHeight || img.height;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = W; colorCanvas.height = H;
  const colorCtx = colorCanvas.getContext('2d');

  colorCtx.drawImage(img, 0, 0);
  colorCtx.globalCompositeOperation = 'source-atop';
  colorCtx.fillStyle = hexColor;
  colorCtx.fillRect(0, 0, W, H);
  colorCtx.globalCompositeOperation = 'source-over';

  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const ctx = out.getContext('2d');

  ctx.drawImage(colorCanvas, 0, 0);
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(img, 0, 0);
  ctx.globalCompositeOperation = 'source-over';

  return out.toDataURL('image/png');
}

export function TShirtDesigner() {
  const canvasEl = useRef(null);
  const fc = useRef(null);
  const initDone = useRef(false);
  const historyRef = useRef([]);
  const isRestoring = useRef(false);
  const nameCounter = useRef({ text: 0, rect: 0, circle: 0, triangle: 0, star: 0, line: 0, image: 0, qr: 0 });
  const frontState = useRef(null);
  const backState = useRef(null);
  const mockupImgRef = useRef(null);
  const tintedCanvasRef = useRef(null);

  const [tab, setTab] = useState('product');
  const [color, setColor] = useState('#ffffff');
  const [printMethod, setPrintMethod] = useState(PRINT_METHODS[0]);
  const [size, setSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [layers, setLayers] = useState([]);
  const [selId, setSelId] = useState(null);
  const [zoom, setZoom] = useState(100);
  const [view, setView] = useState('front');
  const [mockupSrc, setMockupSrc] = useState(null);
  const [tintedSrc, setTintedSrc] = useState(null);

  const [histIdx, setHistIdx] = useState(-1);
  const [fontFamily, setFontFamily] = useState('Inter');
  const [fontSize, setFontSize] = useState(20);
  const [fontColor, setFontColor] = useState('#000000');
  const [textAlign, setTextAlign] = useState('left');
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [qrUrl, setQrUrl] = useState('');

  const canvas = () => fc.current;

  const refreshLayers = useCallback(() => {
    const c = fc.current; if (!c) return;
    const objs = c.getObjects().map((o, i) => ({
      idx: i, id: o._myId,
      name: o._myName || o.type,
      type: o.type,
      locked: !!(o.lockMovementX),
      visible: o.visible !== false,
    }));
    setLayers([...objs].reverse());
  }, []);

  const pushHistory = useCallback(() => {
    if (isRestoring.current) return;
    const c = fc.current; if (!c) return;
    const json = JSON.stringify(c.toJSON(['_myId', '_myName']));
    setHistIdx(prev => {
      const nextIdx = prev + 1;
      historyRef.current = historyRef.current.slice(0, nextIdx);
      historyRef.current.push(json);
      return nextIdx;
    });
  }, []);

  useEffect(() => {
    if (initDone.current) return;
    initDone.current = true;

    const c = new fabric.Canvas(canvasEl.current, {
      width: 200, height: 260, backgroundColor: 'transparent', preserveObjectStacking: true,
    });
    fc.current = c;

    const onModified = () => { pushHistory(); refreshLayers(); };
    c.on('object:added', onModified);
    c.on('object:removed', onModified);
    c.on('object:modified', onModified);
    c.on('selection:created', (e) => { setSelId(e.selected?.[0]?._myId ?? null); syncTextState(e.selected?.[0]); });
    c.on('selection:updated', (e) => { setSelId(e.selected?.[0]?._myId ?? null); syncTextState(e.selected?.[0]); });
    c.on('selection:cleared', () => setSelId(null));

    const json = JSON.stringify(c.toJSON(['_myId', '_myName']));
    historyRef.current = [json];
    setHistIdx(0);

    refreshLayers();

    return () => { c.dispose(); initDone.current = false; };
  }, []); // eslint-disable-line

  useEffect(() => {
    if (!mockupSrc) { setTintedSrc(null); return; }
    if (color === '#ffffff') { setTintedSrc(mockupSrc); return; }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      mockupImgRef.current = img;
      const tinted = tintImage(img, color);
      setTintedSrc(tinted);
    };
    img.src = mockupSrc;
  }, [mockupSrc, color]);

  const handleMockupUpload = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const url = await fileToDataUrl(file);
    setMockupSrc(url);
    e.target.value = '';
  };
  const removeMockup = () => { setMockupSrc(null); setTintedSrc(null); mockupImgRef.current = null; };

  const syncTextState = (obj) => {
    if (!obj || (obj.type !== 'i-text' && obj.type !== 'textbox')) return;
    setFontFamily(obj.fontFamily || 'Inter');
    setFontSize(obj.fontSize || 20);
    setFontColor(obj.fill || '#000000');
    setTextAlign(obj.textAlign || 'left');
    setBold(obj.fontWeight === 'bold');
    setItalic(obj.fontStyle === 'italic');
    setUnderline(!!obj.underline);
  };

  const canUndo = histIdx > 0;
  const canRedo = histIdx < historyRef.current.length - 1;

  const doUndo = async () => {
    if (!canUndo) return;
    const newIdx = histIdx - 1;
    isRestoring.current = true;
    const c = canvas(); if (!c) return;
    await c.loadFromJSON(historyRef.current[newIdx]);
    c.renderAll();
    isRestoring.current = false;
    setHistIdx(newIdx);
    refreshLayers();
  };

  const doRedo = async () => {
    if (!canRedo) return;
    const newIdx = histIdx + 1;
    isRestoring.current = true;
    const c = canvas(); if (!c) return;
    await c.loadFromJSON(historyRef.current[newIdx]);
    c.renderAll();
    isRestoring.current = false;
    setHistIdx(newIdx);
    refreshLayers();
  };

  const doZoom = (dir) => {
    const c = canvas(); if (!c) return;
    let z = zoom + dir * 10;
    z = Math.max(50, Math.min(200, z));
    setZoom(z);
    c.setZoom(z / 100);
    c.setDimensions({ width: 200 * z / 100, height: 260 * z / 100 });
    c.renderAll();
  };

  const doFlip = (axis) => {
    const obj = canvas()?.getActiveObject(); if (!obj) return;
    if (axis === 'x') obj.set('flipX', !obj.flipX);
    else obj.set('flipY', !obj.flipY);
    canvas().renderAll(); pushHistory();
  };

  const doCenter = () => {
    const c = canvas(); const obj = c?.getActiveObject(); if (!obj) return;
    c.centerObject(obj); obj.setCoords(); c.renderAll(); pushHistory();
  };

  const doDelete = () => {
    const c = canvas(); if (!c) return;
    const objs = c.getActiveObjects();
    c.remove(...objs); c.discardActiveObject(); c.renderAll(); refreshLayers();
  };

  const switchView = async (v) => {
    if (v === view) return;
    const c = canvas(); if (!c) return;
    const json = JSON.stringify(c.toJSON(['_myId', '_myName']));
    if (view === 'front') frontState.current = json; else backState.current = json;
    const target = v === 'front' ? frontState.current : backState.current;
    if (target) {
      isRestoring.current = true;
      await c.loadFromJSON(target);
      c.renderAll();
      isRestoring.current = false;
    } else {
      c.clear(); c.backgroundColor = 'transparent'; c.renderAll();
    }
    setView(v); refreshLayers();
  };

  const addText = () => {
    const c = canvas(); if (!c) return;
    nameCounter.current.text++;
    const t = new fabric.IText('Your Text', {
      left: 40, top: 60, fontFamily, fontSize, fill: fontColor,
      textAlign, fontWeight: bold ? 'bold' : 'normal',
      fontStyle: italic ? 'italic' : 'normal', underline,
    });
    t._myId = `text-${Date.now()}`;
    t._myName = `Text ${nameCounter.current.text}`;
    c.add(t); c.setActiveObject(t); c.renderAll();
  };

  const applyTextProp = (prop, val) => {
    const obj = canvas()?.getActiveObject();
    if (!obj || (obj.type !== 'i-text' && obj.type !== 'textbox')) return;
    obj.set(prop, val); canvas().renderAll(); pushHistory();
  };

  const addShape = (type) => {
    const c = canvas(); if (!c) return;
    let obj;
    const base = { left: 50, top: 80, fill: '#6b7280', stroke: '#000', strokeWidth: 0 };
    switch (type) {
      case 'rect':
        nameCounter.current.rect++;
        obj = new fabric.Rect({ ...base, width: 60, height: 60 });
        obj._myName = `Rectangle ${nameCounter.current.rect}`; break;
      case 'circle':
        nameCounter.current.circle++;
        obj = new fabric.Circle({ ...base, radius: 30 });
        obj._myName = `Circle ${nameCounter.current.circle}`; break;
      case 'triangle':
        nameCounter.current.triangle++;
        obj = new fabric.Triangle({ ...base, width: 60, height: 60 });
        obj._myName = `Triangle ${nameCounter.current.triangle}`; break;
      case 'line':
        nameCounter.current.line++;
        obj = new fabric.Line([20, 100, 180, 100], { stroke: '#6b7280', strokeWidth: 3 });
        obj._myName = `Line ${nameCounter.current.line}`; break;
      case 'star': {
        nameCounter.current.star++;
        const pts = starPoints(5, 30, 15);
        obj = new fabric.Polygon(pts, { ...base, left: 60, top: 80 });
        obj._myName = `Star ${nameCounter.current.star}`; break;
      }
      default: return;
    }
    obj._myId = `${type}-${Date.now()}`;
    c.add(obj); c.setActiveObject(obj); c.renderAll();
  };

  const starPoints = (spikes, outerR, innerR) => {
    const pts = []; const step = Math.PI / spikes;
    for (let i = 0; i < 2 * spikes; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      pts.push({ x: outerR + r * Math.cos(i * step - Math.PI / 2), y: outerR + r * Math.sin(i * step - Math.PI / 2) });
    }
    return pts;
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const c = canvas(); if (!c) return;
    const url = await fileToDataUrl(file);
    try {
      const img = await fabric.FabricImage.fromURL(url);
      img.scaleToWidth(120);
      nameCounter.current.image++;
      img._myId = `img-${Date.now()}`;
      img._myName = `Image ${nameCounter.current.image}`;
      c.add(img); c.centerObject(img); c.setActiveObject(img); c.renderAll();
    } catch (err) { console.error('Image load error', err); }
    e.target.value = '';
  };

  const fileToDataUrl = (file) => new Promise((res) => {
    const r = new FileReader(); r.onload = (e) => res(e.target.result); r.readAsDataURL(file);
  });

  const addQRCode = async () => {
    if (!qrUrl.trim()) return;
    const c = canvas(); if (!c) return;
    try {
      const dataUrl = await QRCode.toDataURL(qrUrl.trim(), { width: 200, margin: 1 });
      const img = await fabric.FabricImage.fromURL(dataUrl);
      img.scaleToWidth(80);
      nameCounter.current.qr++;
      img._myId = `qr-${Date.now()}`;
      img._myName = `QR Code ${nameCounter.current.qr}`;
      c.add(img); c.centerObject(img); c.setActiveObject(img); c.renderAll();
    } catch (err) { console.error('QR error', err); }
  };

  const selectLayer = (id) => {
    const c = canvas(); if (!c) return;
    const obj = c.getObjects().find(o => o._myId === id);
    if (obj) { c.setActiveObject(obj); c.renderAll(); setSelId(id); }
  };
  const toggleLock = (id) => {
    const c = canvas(); if (!c) return;
    const obj = c.getObjects().find(o => o._myId === id); if (!obj) return;
    const lock = !obj.lockMovementX;
    obj.set({ lockMovementX: lock, lockMovementY: lock, lockRotation: lock, lockScalingX: lock, lockScalingY: lock, hasControls: !lock });
    c.renderAll(); refreshLayers();
  };
  const toggleVisibility = (id) => {
    const c = canvas(); if (!c) return;
    const obj = c.getObjects().find(o => o._myId === id); if (!obj) return;
    obj.set('visible', !obj.visible); c.renderAll(); refreshLayers();
  };
  const moveLayer = (id, dir) => {
    const c = canvas(); if (!c) return;
    const obj = c.getObjects().find(o => o._myId === id); if (!obj) return;
    if (dir === 'up') c.bringObjectForward(obj); else c.sendObjectBackwards(obj);
    c.renderAll(); refreshLayers(); pushHistory();
  };
  const deleteLayer = (id) => {
    const c = canvas(); if (!c) return;
    const obj = c.getObjects().find(o => o._myId === id); if (!obj) return;
    c.remove(obj); c.renderAll(); refreshLayers();
  };

  const downloadDesign = async () => {
    const c = canvas(); if (!c) return;

    const MOCKUP_W = 460, MOCKUP_H = 560;

    const out = document.createElement('canvas');
    out.width = MOCKUP_W;
    out.height = MOCKUP_H;
    const ctx = out.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, MOCKUP_W, MOCKUP_H);

    const drawMockup = () => new Promise((resolve) => {
      if (!tintedSrc) return resolve();
      const img = new Image();
      img.onload = () => {
        const imgW = img.naturalWidth || img.width;
        const imgH = img.naturalHeight || img.height;
        const scale = Math.min(MOCKUP_W / imgW, MOCKUP_H / imgH);
        const w = imgW * scale;
        const h = imgH * scale;
        const x = (MOCKUP_W - w) / 2;
        const y = (MOCKUP_H - h) / 2;
        
        ctx.drawImage(img, x, y, w, h);
        resolve();
      };
      img.onerror = resolve;
      img.src = tintedSrc;
    });
    await drawMockup();

    const designX = (MOCKUP_W - 200) / 2;
    const designY = Math.round(MOCKUP_H * 0.28);

    const designDataUrl = c.toDataURL({ format: 'png', quality: 1, multiplier: 1 });
    await new Promise((resolve) => {
      const dImg = new Image();
      dImg.onload = () => {
        ctx.drawImage(dImg, designX, designY, 200, 260);
        resolve();
      };
      dImg.onerror = resolve;
      dImg.src = designDataUrl;
    });

    const a = document.createElement('a');
    a.href = out.toDataURL('image/png', 1.0);
    a.download = `design-${view}.png`;
    a.click();
  };

  const saveDesign = () => {
    const c = canvas(); if (!c) return;
    const json = JSON.stringify(c.toJSON(['_myId', '_myName']));
    localStorage.setItem('savedDesign', json);
    alert('Design saved!');
  };

  const addToCart = () => {
    useCartStore.getState().addItem({
      productId: `custom-tshirt-${Date.now()}`,
      name: `Custom Designed T-Shirt`,
      type: 'custom_tshirt',
      price: 25.00, // Base price for a custom t-shirt
      qty: qty,
      options: {
        color: color,
        printMethod: printMethod,
        size: size,
        designView: view
      },
      image: tintedSrc || mockupSrc || 'https://via.placeholder.com/400x400?text=Custom+TShirt',
    });
    toast.success('Custom T-Shirt added to cart!');
  };

  const layerIcon = (type) => {
    if (type === 'i-text' || type === 'textbox') return 'T';
    if (type === 'rect') return '■';
    if (type === 'circle') return '●';
    if (type === 'triangle') return '▲';
    if (type === 'polygon') return '★';
    if (type === 'line') return '—';
    if (type === 'image') return '🖼';
    return '◆';
  };

  return (
    <div className="app h-[calc(100vh-80px)]">
      <div className="toolbar border-b-2 border-black bg-surface">
        <div className="toolbar-group">
          <div className="brand font-bold text-on-surface">Fabric<span>Designer</span></div>
        </div>

        <div className="toolbar-group center">
          <button className="tb" onClick={doUndo} disabled={!canUndo} title="Undo">{ICO.undo} Undo</button>
          <button className="tb" onClick={doRedo} disabled={!canRedo} title="Redo">{ICO.redo} Redo</button>
          <div className="toolbar-divider" />
          <button className="tb" onClick={() => doZoom(1)} title="Zoom In">{ICO.zoomIn}</button>
          <button className="tb" onClick={() => doZoom(-1)} title="Zoom Out">{ICO.zoomOut}</button>
          <div className="toolbar-divider" />
          <button className="tb" onClick={() => doFlip('x')} title="Flip Horizontal">{ICO.flipH}</button>
          <button className="tb" onClick={() => doFlip('y')} title="Flip Vertical">{ICO.flipV}</button>
          <button className="tb" onClick={doCenter} title="Center Object">{ICO.centerH}</button>
          <div className="toolbar-divider" />
          <button className="tb danger" onClick={doDelete} title="Delete">{ICO.delete}</button>
          <div className="toolbar-divider" />
          <div className="view-toggle border-2 border-black rounded-lg">
            <button className={`tb ${view === 'front' ? 'bg-primary text-white' : ''}`} onClick={() => switchView('front')}>Front</button>
          </div>
        </div>

        <div className="toolbar-group flex items-center gap-3">
          <button className="btn-ghost py-2 px-4 text-sm font-bold flex items-center gap-2" onClick={saveDesign} title="Save">{ICO.save} Save</button>
          <button className="btn-primary py-2 px-6 text-sm font-bold flex items-center gap-2" onClick={addToCart}>{ICO.cart} Add to Cart</button>
          <button className="btn-secondary py-2 px-6 text-sm font-bold flex items-center gap-2" onClick={downloadDesign}>{ICO.download} Download</button>
        </div>
      </div>

      <div className="main bg-background h-full">
        <div className="sidebar border-r-2 border-black bg-white">
          <div className="sidebar-nav border-b-2 border-black">
            {TABS.map(t => (
              <button key={t} className={`font-label uppercase font-bold text-xs p-3 hover:bg-surface-container ${tab === t ? 'border-b-4 border-primary text-primary' : 'text-on-surface'}`} onClick={() => setTab(t)}>
                {t === 'product' ? 'Product' : t === 'text' ? 'Text' : t === 'graphics' ? 'Graphics' : 'QR Code'}
              </button>
            ))}
          </div>

          <div className="sidebar-body p-4 overflow-y-auto">
            {tab === 'product' && (<>
              <div className="mb-4">
                <div className="section-title">Product Image</div>
                <input type="file" accept="image/*" className="hidden-input" id="mockup-upload" onChange={handleMockupUpload} />
                <label htmlFor="mockup-upload" className="btn-secondary w-full text-center block" style={{ cursor: 'pointer' }}>📷 Upload Product Image</label>
                {mockupSrc && <button className="btn-danger w-full text-center block mt-2" onClick={removeMockup}>✕ Remove Image</button>}
              </div>
              <div className="mb-4">
                <div className="section-title">Color</div>
                <div className="color-palette flex gap-2 flex-wrap mb-2">
                  {COLORS.map(c => (
                    <div key={c} className={`w-8 h-8 rounded-full border-2 border-black cursor-pointer shadow-brutal-sm ${color === c ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                      data-color={c} style={{ backgroundColor: c }} onClick={() => setColor(c)} />
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <div className="section-title">Printing Technique</div>
                <select className="input-field" value={printMethod} onChange={e => setPrintMethod(e.target.value)}>
                  {PRINT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <div className="section-title">Size</div>
                <div className="size-chips flex gap-2 flex-wrap">
                  {SIZES.map(s => (
                    <button key={s} className={`border-2 border-black rounded-lg px-3 py-1 font-bold ${size === s ? 'bg-primary text-white shadow-brutal-sm' : 'bg-white hover:bg-surface'}`} onClick={() => setSize(s)}>{s}</button>
                  ))}
                </div>
              </div>
            </>)}

            {tab === 'text' && (<>
              <button className="btn-primary w-full block mb-4" onClick={addText}>+ Add Text</button>
              <div className="mb-4">
                <div className="section-title">Font Family</div>
                <select className="input-field" value={fontFamily} onChange={e => { setFontFamily(e.target.value); applyTextProp('fontFamily', e.target.value); }}>
                  {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <div className="section-title">Font Size</div>
                <select className="input-field" value={fontSize} onChange={e => { const v = +e.target.value; setFontSize(v); applyTextProp('fontSize', v); }}>
                  {FONT_SIZES.map(s => <option key={s} value={s}>{s}px</option>)}
                </select>
              </div>
              <div className="mb-4">
                <div className="section-title">Text Color</div>
                <input type="color" className="input-field h-12 p-1" value={fontColor} onChange={e => { setFontColor(e.target.value); applyTextProp('fill', e.target.value); }} />
              </div>
            </>)}

            {tab === 'graphics' && (<>
              <div className="mb-4">
                <div className="section-title">Shapes</div>
                <div className="shapes-grid grid grid-cols-4 gap-2">
                  <button className="border-2 border-black rounded-lg bg-white p-2 hover:bg-surface shadow-brutal-sm" onClick={() => addShape('rect')} title="Rectangle">■</button>
                  <button className="border-2 border-black rounded-lg bg-white p-2 hover:bg-surface shadow-brutal-sm" onClick={() => addShape('circle')} title="Circle">●</button>
                  <button className="border-2 border-black rounded-lg bg-white p-2 hover:bg-surface shadow-brutal-sm" onClick={() => addShape('triangle')} title="Triangle">▲</button>
                  <button className="border-2 border-black rounded-lg bg-white p-2 hover:bg-surface shadow-brutal-sm" onClick={() => addShape('star')} title="Star">★</button>
                </div>
              </div>
              <div className="mb-4">
                <div className="section-title">Upload Image</div>
                <input type="file" accept="image/*" className="hidden-input" id="img-upload" onChange={handleImageUpload} />
                <label htmlFor="img-upload" className="btn-secondary w-full block text-center" style={{ cursor: 'pointer' }}>📁 Choose File</label>
              </div>
            </>)}

            {tab === 'qrcode' && (<>
              <div className="mb-4">
                <div className="section-title">Enter URL or Text</div>
                <input className="input-field" placeholder="e.g. https://google.com" value={qrUrl} onChange={e => setQrUrl(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addQRCode()} />
              </div>
              <button className="btn-primary w-full block" onClick={addQRCode}>Generate QR Code</button>
            </>)}
          </div>
        </div>

        <div className="canvas-area flex-1 flex items-center justify-center bg-surface-container relative">
          <div className="mockup-container w-[460px] h-[560px] bg-white border-4 border-black rounded-2xl relative shadow-brutal overflow-hidden">
            {tintedSrc ? (
              <img src={tintedSrc} alt="Product" className="mockup-img absolute inset-0 w-full h-full object-contain pointer-events-none mix-blend-multiply opacity-95 z-10" />
            ) : !mockupSrc ? (
              <div className="mockup-placeholder flex flex-col items-center justify-center h-full text-center">
                <div className="text-4xl mb-2">📷</div>
                <p className="font-bold text-on-surface">Upload a product image</p>
              </div>
            ) : null}

            <div className="canvas-wrapper absolute top-[28%] left-[50%] -translate-x-1/2 w-[200px] h-[260px] border-2 border-dashed border-primary z-20">
              <canvas ref={canvasEl} />
            </div>

            <div className="color-badge absolute bottom-4 left-4 bg-white border-2 border-black rounded-full px-3 py-1 font-bold text-sm flex items-center gap-2 z-30 shadow-brutal-sm">
              <span className="w-3 h-3 rounded-full border border-black" style={{ backgroundColor: color }} />
              {color}
            </div>
          </div>
          <div className="zoom-indicator absolute bottom-4 right-4 bg-white border-2 border-black font-bold px-3 py-1 rounded-full shadow-brutal-sm">{zoom}%</div>
        </div>

        <div className="right-panel w-64 bg-white border-l-2 border-black flex flex-col">
          <div className="right-panel-header p-4 border-b-2 border-black font-bold">Manage Layers</div>
          <div className="flex-1 overflow-y-auto p-2">
            {layers.length === 0 ? (
              <div className="text-center text-on-surface-variant text-sm mt-10">No elements yet.</div>
            ) : (
              <div className="layers-list flex flex-col gap-2">
                {layers.map(l => (
                  <div key={l.id} className={`layer-item p-2 border-2 border-black rounded-lg flex items-center gap-2 cursor-pointer ${selId === l.id ? 'bg-surface-low' : 'bg-white'}`} onClick={() => selectLayer(l.id)}>
                    <div className="layer-icon w-6 h-6 flex items-center justify-center bg-surface border border-black rounded">{layerIcon(l.type)}</div>
                    <div className="layer-info flex-1 overflow-hidden text-sm whitespace-nowrap text-ellipsis">
                      <div className="font-bold">{l.name}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DesignerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'fabric' ? 'fabric' : 'tshirt';
  const [appMode, setAppMode] = useState(initialMode);

  const handleModeChange = (mode) => {
    setAppMode(mode);
    setSearchParams({ mode });
  };

  return (
    <div className="designer-page-wrapper mt-4 mb-10 max-w-[1400px] mx-auto px-4 lg:px-8 h-[calc(100vh-100px)] flex flex-col border-4 border-black rounded-3xl overflow-hidden shadow-brutal-lg">
      <div className="bg-surface-low border-b-4 border-black p-4 flex gap-4 items-center">
         <div className="font-black text-xl mr-4 uppercase tracking-wider">Designer Studio</div>
         <button 
            className={`font-label uppercase font-bold text-sm px-4 py-2 rounded-full border-2 border-black transition-all ${appMode === 'tshirt' ? 'bg-primary text-black shadow-brutal-sm translate-y-[-2px]' : 'bg-white hover:bg-surface-container text-on-surface'}`}
            onClick={() => handleModeChange('tshirt')}
         >
            T-Shirt Designer
         </button>
         <button 
            className={`font-label uppercase font-bold text-sm px-4 py-2 rounded-full border-2 border-black transition-all ${appMode === 'fabric' ? 'bg-primary text-black shadow-brutal-sm translate-y-[-2px]' : 'bg-white hover:bg-surface-container text-on-surface'}`}
            onClick={() => handleModeChange('fabric')}
         >
            Fabric Catalog
         </button>
      </div>
      <div className="flex-1 overflow-hidden relative">
         {appMode === 'tshirt' ? <TShirtDesigner /> : <FabricCatalog />}
      </div>
    </div>
  );
}
