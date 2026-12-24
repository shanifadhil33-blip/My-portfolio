"use client";

import { useEffect, useRef } from "react";

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;uniform vec2 r;uniform float t,k;
float f(float a,float w){return 1.-sqrt(a*a+w)/sqrt(1.+w);}
float h(vec2 p){vec2 q=p+vec2(.34*sin(p.y*.9+t*.10)+.10*sin(p.y*2.3-t*.07),.25*sin(p.x*.8-t*.08));
 float a=sin(q.x*2.1+q.y*.75+t*.05);float b=sin(q.x*3.7-q.y*.5+1.3-.6*sin(q.y*.8)-t*.04);float c=sin(q.x*.9+q.y*1.9+.6);
 return .60*f(a,.10)+.24*f(b,.14)+.16*c;}
void main(){vec2 u=gl_FragCoord.xy/k;vec2 p=u/430.;float e=.012;
 float z=h(p);vec3 n=normalize(vec3((z-h(p+vec2(e,0.)))/e,(z-h(p+vec2(0.,e)))/e,2.3));
 vec3 l=normalize(vec3(-.5,.62,.75));float d=dot(n,l);
 float s=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),9.);
 float w=sin((u.x*.92+u.y*1.7)*1.55);float w2=sin((u.x*2.1-u.y*.6)*1.3);
 vec3 c=mix(vec3(.055,.102,.225),vec3(.178,.312,.585),smoothstep(.2,.98,d));
 c+=vec3(.30,.40,.56)*s*.17;c*=1.+.055*w+.03*w2;gl_FragColor=vec4(c,1.);}`;

/** Blue cloth with soft folds and light drifting across it. Decoration only: without WebGL the flat weave shows. */
export default function Cloth() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;
    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VS));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const size = gl.getUniformLocation(program, "r");
    const time = gl.getUniformLocation(program, "t");
    const scale = gl.getUniformLocation(program, "k");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;
    let visible = false;

    const draw = (ms: number) => {
      const k = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * k);
      const h = Math.round(canvas.clientHeight * k);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(size, w, h);
      gl.uniform1f(time, still ? 9 : 9 + ms / 1000);
      gl.uniform1f(scale, k);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    };
    const loop = (ms: number) => {
      // About 30 frames a second is enough for light this slow.
      if (ms - last > 32) {
        last = ms;
        draw(ms);
      }
      if (visible && !still) frame = requestAnimationFrame(loop);
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    seen.observe(canvas);
    const resized = new ResizeObserver(() => { if (still) draw(0); });
    resized.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="cloth-canvas" />;
}
