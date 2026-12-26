import { useEffect, useRef, useState } from 'react';

// Orthographic sphere. Latitude and longitude are in radians.
const tau = Math.PI * 2;
const grid = [
  ...Array.from({length: 8}, (_, i) => t => [i*tau/8, (t-.5)*Math.PI]),
  ...Array.from({length: 7}, (_, i) => t => [t*tau, (i-3)*Math.PI/8]),
];
const position = (i,n) => [i*Math.PI*(3-Math.sqrt(5)), Math.asin(1-(2*i+1)/n)];

export default function SkillGlobe({skills,selectedId,onSelect}) {
  const root = useRef(null);
  const rotation = useRef({yaw:0,pitch:0});
  const focused = useRef(-1);
  const drag = useRef(null);
  const [hover, setHover] = useState('');
  const [moving, setMoving] = useState(false);
  const index = skills.findIndex(s => s.id === selectedId);
  useEffect(() => {
    const host = root.current;
    if(moving && index !== focused.current){setMoving(false);return;}
    const lines = host.querySelectorAll('path');
    const dots = host.querySelectorAll('button');
    const angles = skills.map((_,i) => position(i,skills.length));
    const [lon,lat] = angles[index];
    const r = rotation.current;
    const center = focused.current !== index;
    focused.current = index;
    const turn = Math.atan2(Math.sin(-lon-r.yaw), Math.cos(-lon-r.yaw));
    const start = {...r};
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame, last, begin, visible = false;
    function draw() {
      const c = Math.cos(r.pitch), s = Math.sin(r.pitch);
      function project([longitude,latitude]) {
        const a = longitude+r.yaw, h = Math.cos(latitude);
        const y = Math.sin(latitude), z = h*Math.cos(a);
        return [100+90*h*Math.sin(a),100-90*(y*c-z*s),z*c+y*s];
      }
      lines.forEach((line,i) => {
        let path = '';
        for(let k=0;k<=56;k++) {
          const [x,y] = project(grid[i](k/56));
          path += (k?'L':'M') + x.toFixed(2)+' '+y.toFixed(2);
        }
        line.setAttribute('d',path);
      });
      dots.forEach((dot,i) => {
        const [x,y,z] = project(angles[i]);
        dot.style.left = x/2+'%';
        dot.style.top = y/2+'%';
        dot.style.opacity = z<0 ? .15 : .62+.38*z;
        dot.style.zIndex = Math.round(100+z*100);
        dot.style.pointerEvents = z<0 ? 'none':'auto';
        dot.tabIndex = z<0 ? -1:0;
      });
    }
    function step(now) {
      if(!visible) return;
      begin ??= now;
      const t = reduced || moving ? 1 : Math.min(1,(now-begin)/550);
      if (moving) r.yaw += Math.min(40,now-(last??now))*.0003;
      else if (center && !drag.current) {
        const ease = 1-(1-t)**3;
        r.yaw = start.yaw+turn*ease;
        r.pitch = start.pitch+(lat-start.pitch)*ease;
      }
      last=now;
      draw();
      if(moving || (center && t<1)) frame=requestAnimationFrame(step);
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      cancelAnimationFrame(frame);
      if(visible) frame=requestAnimationFrame(step);
    });
    draw();
    observer.observe(host);
    host.onpointerdown=e=>{
      if(!e.isPrimary) return;
      focused.current=index;
      setMoving(false);
      setHover('');
      drag.current={x:e.clientX,y:e.clientY,yaw:r.yaw,pitch:r.pitch,node:e.target.closest('button')};
      host.setPointerCapture(e.pointerId);
    };
    host.onpointermove=e=>{
      const d=drag.current;
      if(!d || !e.isPrimary) return;
      const dx=e.clientX-d.x, dy=e.clientY-d.y;
      if(Math.hypot(dx,dy)<5 && !d.moved) return;
      d.moved=true;
      cancelAnimationFrame(frame);
      r.yaw=d.yaw+dx*.016;
      r.pitch=Math.max(-1.57,Math.min(1.57,d.pitch+dy*.014));
      draw();
    };
    host.onpointerup=e=>{
      const d=drag.current;
      if(!d || !e.isPrimary) return;
      drag.current=null;
      if(!d.moved && d.node) onSelect(d.node.dataset.id);
    };
    host.onpointercancel=()=>{drag.current=null};
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      if(!last) focused.current=-1;
      host.onpointerdown=host.onpointermove=host.onpointerup=host.onpointercancel=null;
    };
  },[skills,index,moving,onSelect]);

  return <div className="sphere">
    <div ref={root} className="sphere-field" role="group" aria-label="3D skills globe">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="90" />
        {grid.map((_,i)=><path key={i}/>)}
      </svg>
      {skills.map(item=><button type="button" key={item.id} data-id={item.id}
        aria-label={'Globe: '+item.label} aria-pressed={item.id===selectedId}
        onMouseEnter={()=>setHover(item.label)} onMouseLeave={()=>setHover('')}
        onFocus={()=>setHover(item.label)} onBlur={()=>setHover('')}
        onClick={e=>{if(!e.detail){setMoving(false);onSelect(item.id)}}} />)}
    </div>
    <div className="sphere-tools">
      <span>{hover || 'Drag to rotate · Tap a point'}</span>
      <button type="button" onClick={()=>setMoving(!moving)}>{moving?'Pause':'Spin'}</button>
    </div>
  </div>;
}
