// WebGL layer: moving velvet and the rose-gold foil logo
import velvetSrc from '../assets/velvet-wine.webp';
import { logoSVG } from './logo.js';

const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D tV,tL;uniform vec2 R,M,LS;uniform float T,Fd,In,Sw,LY;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){
 vec2 px=vec2(v.x,1.-v.y)*R;float as=R.x/R.y;
 vec2 tu=(vec2(v.x,1.-v.y)-.5);tu*=as>1.777?vec2(1.,1.777/as):vec2(as/1.777,1.);tu+=.5;
 vec2 q=vec2(v.x*as,v.y)*1.7;
 vec2 w=vec2(fbm(q+T*.035),fbm(q.yx-T*.028))-.5;
 vec3 base=texture2D(tV,tu+w*.05).rgb;
 float folds=fbm(q*1.35+w*2.2);
 vec2 d=(px-M*R)/R.y;float lamp=exp(-dot(d,d)*3.2);
 vec3 col=base*(.42+folds*.42)+base*lamp*.5+vec3(.035,.0,.008)*lamp*folds;
 col+=(h(px+fract(T))-.5)*.028;
 col*=1.-.55*pow(length((v-.5)*vec2(1.,1.05))*1.25,2.2);
 /* logo */
 vec2 lu=(px-vec2(R.x*.5,R.y*LY))/LS+.5;
 if(lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){
  vec2 e=1.6/LS;
  vec4 c=texture2D(tL,lu);
  float a=c.r,b=c.g;
  float gx=texture2D(tL,lu+vec2(e.x,0.)).g-texture2D(tL,lu-vec2(e.x,0.)).g;
  float gy=texture2D(tL,lu+vec2(0.,e.y)).g-texture2D(tL,lu-vec2(0.,e.y)).g;
  vec3 N=normalize(vec3(-gx*2.6,-gy*2.6,1.));
  vec3 L=normalize(vec3((M-vec2(.5,.42))*vec2(as,1.)*1.7,.75));
  float dif=max(dot(N,L),0.),spec=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),26.);
  float brush=n(vec2(px.x*.9,px.y*.12))*.5+n(px*.55)*.5;
  float band=sin((lu.x*1.5+lu.y*.9)*4.2-M.x*7.-M.y*3.-T*.45)*.5+.5;
  vec3 foil=mix(vec3(.72,.51,.44),vec3(.88,.68,.60),smoothstep(0.,.62,band));
  foil=mix(foil,vec3(1.,.89,.83),smoothstep(.66,1.,band));
  foil*=.94+dif*.12+(brush-.5)*.16;foil+=spec*.5+smoothstep(.86,1.,band)*brush*.16;
  float sweep=smoothstep(.0,.35,Sw*1.9-lu.x*.55-lu.y*.35);
  col*=1.-b*.38*Fd*sweep*(1.-a);
  col=mix(col,foil,a*Fd*sweep);
 }
 gl_FragColor=vec4(col*smoothstep(0.,.5,In),1.);
}`;

const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

export function createVelvet(canvas, onFail) {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  const U = {};
  let ready = false;

  function texture(unit, source) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
  }

  async function init() {
    if (!gl) throw new Error('no webgl');
    const shader = (type, src) => {
      const o = gl.createShader(type);
      gl.shaderSource(o, src); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      return o;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['tV', 'tL', 'R', 'M', 'LS', 'T', 'Fd', 'In', 'Sw', 'LY']) U[n] = gl.getUniformLocation(prog, n);

    const [velvet, logo] = await Promise.all([load(velvetSrc), load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(logoSVG))]);
    // red channel: sharp mask, green channel: soft mask used for the emboss
    const W = 2048, H = Math.round(W * 345 / 604);
    const make = (w = W, h = H) => Object.assign(document.createElement('canvas'), { width: w, height: h });
    const sharp = make(), sharpCtx = sharp.getContext('2d');
    sharpCtx.drawImage(logo, 0, 0, W, H);
    const small = make(W / 4, Math.round(H / 4));
    small.getContext('2d').drawImage(sharp, 0, 0, small.width, small.height);
    const soft = make(), softCtx = soft.getContext('2d', { willReadFrequently: true });
    softCtx.imageSmoothingQuality = 'high';
    softCtx.drawImage(small, 0, 0, W, H);
    const a = sharpCtx.getImageData(0, 0, W, H).data, b = softCtx.getImageData(0, 0, W, H).data;
    const out = new ImageData(W, H);
    for (let i = 0; i < out.data.length; i += 4) { out.data[i] = a[i + 3]; out.data[i + 1] = b[i + 3]; out.data[i + 3] = 255; }
    const mask = make();
    mask.getContext('2d').putImageData(out, 0, 0);
    texture(0, velvet); texture(1, mask);
    gl.uniform1i(U.tV, 0); gl.uniform1i(U.tL, 1);
    ready = true;
  }
  const loaded = init().catch(onFail);
  canvas.addEventListener('webglcontextlost', () => { ready = false; onFail(); });

  return {
    loaded,
    draw(s) {
      if (!ready) return;
      const d = Math.min(devicePixelRatio || 1, 1.6);
      const w = Math.round(s.width * d), h = Math.round(s.height * d);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(U.R, s.width, s.height); gl.uniform2f(U.M, s.mx, s.my);
      gl.uniform2f(U.LS, s.logoW, s.logoH); gl.uniform1f(U.LY, s.logoY);
      gl.uniform1f(U.T, s.time); gl.uniform1f(U.In, s.fade); gl.uniform1f(U.Sw, s.sweep); gl.uniform1f(U.Fd, s.foil);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
