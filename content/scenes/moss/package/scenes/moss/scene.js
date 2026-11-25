class oe{constructor(e,t,n,r,i="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement("div"),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),oe.nextNameID=oe.nextNameID||0,this.$name.id="lil-gui-name-"+ ++oe.nextNameID,this.$widget=document.createElement(i),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.innerHTML=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.object[this.property]=e,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Or extends oe{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Yt(s){let e,t;return(e=s.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=s.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=s.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),!!t&&"#"+t}const Gr={isPrimitive:!0,match:s=>typeof s=="string",fromHexString:Yt,toHexString:Yt},We={isPrimitive:!0,match:s=>typeof s=="number",fromHexString:s=>parseInt(s.substring(1),16),toHexString:s=>"#"+s.toString(16).padStart(6,0)},Vr={isPrimitive:!1,match:Array.isArray,fromHexString(s,e,t=1){const n=We.fromHexString(s);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(255&n)/255*t},toHexString:([s,e,t],n=1)=>We.toHexString(s*(n=255/n)<<16^e*n<<8^t*n<<0)},Nr={isPrimitive:!1,match:s=>Object(s)===s,fromHexString(s,e,t=1){const n=We.fromHexString(s);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(255&n)/255*t},toHexString:({r:s,g:e,b:t},n=1)=>We.toHexString(s*(n=255/n)<<16^e*n<<8^t*n<<0)},qr=[Gr,We,Vr,Nr];class Hr extends oe{constructor(e,t,n,r){var i;super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=(i=this.initialValue,qr.find(o=>o.match(i))),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const o=Yt(this.$text.value);o&&this._setValueFromHexString(o)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Ot extends oe{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object)}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class jr extends oe{constructor(e,t,n,r,i,o){super(e,t,n,"number"),this._initInput(),this.min(r),this.max(i);const l=o!==void 0;this.step(l?o:this._getImplicitStep(),l),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=100*t+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=u=>{const h=parseFloat(this.$input.value);isNaN(h)||(this._snapClampSetValue(h+u),this.$input.value=this.getValue())};let t,n,r,i,o,l=!1;const c=u=>{if(l){const h=u.clientX-t,d=u.clientY-n;Math.abs(d)>5?(u.preventDefault(),this.$input.blur(),l=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(h)>5&&a()}if(!l){const h=u.clientY-r;o-=h*this._step*this._arrowKeyMultiplier(u),i+o>this._max?o=this._max-i:i+o<this._min&&(o=this._min-i),this._snapClampSetValue(i+o)}r=u.clientY},a=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",c),window.removeEventListener("mouseup",a)};this.$input.addEventListener("input",()=>{let u=parseFloat(this.$input.value);isNaN(u)||(this._stepExplicit&&(u=this._snap(u)),this.setValue(this._clamp(u)))}),this.$input.addEventListener("keydown",u=>{u.code==="Enter"&&this.$input.blur(),u.code==="ArrowUp"&&(u.preventDefault(),e(this._step*this._arrowKeyMultiplier(u))),u.code==="ArrowDown"&&(u.preventDefault(),e(this._step*this._arrowKeyMultiplier(u)*-1))}),this.$input.addEventListener("wheel",u=>{this._inputFocused&&(u.preventDefault(),e(this._step*this._normalizeMouseWheel(u)))},{passive:!1}),this.$input.addEventListener("mousedown",u=>{t=u.clientX,n=r=u.clientY,l=!0,i=this.getValue(),o=0,window.addEventListener("mousemove",c),window.addEventListener("mouseup",a)}),this.$input.addEventListener("focus",()=>{this._inputFocused=!0}),this.$input.addEventListener("blur",()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=d=>{const f=this.$slider.getBoundingClientRect();let p=(w=d,v=f.left,g=f.right,_=this._min,z=this._max,(w-v)/(g-v)*(z-_)+_);var w,v,g,_,z;this._snapClampSetValue(p)},t=d=>{e(d.clientX)},n=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",t),window.removeEventListener("mouseup",n)};let r,i,o=!1;const l=d=>{d.preventDefault(),this._setDraggingStyle(!0),e(d.touches[0].clientX),o=!1},c=d=>{if(o){const f=d.touches[0].clientX-r,p=d.touches[0].clientY-i;Math.abs(f)>Math.abs(p)?l(d):(window.removeEventListener("touchmove",c),window.removeEventListener("touchend",a))}else d.preventDefault(),e(d.touches[0].clientX)},a=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",c),window.removeEventListener("touchend",a)},u=this._callOnFinishChange.bind(this);let h;this.$slider.addEventListener("mousedown",d=>{this._setDraggingStyle(!0),e(d.clientX),window.addEventListener("mousemove",t),window.addEventListener("mouseup",n)}),this.$slider.addEventListener("touchstart",d=>{d.touches.length>1||(this._hasScrollBar?(r=d.touches[0].clientX,i=d.touches[0].clientY,o=!0):l(d),window.addEventListener("touchmove",c,{passive:!1}),window.addEventListener("touchend",a))},{passive:!1}),this.$slider.addEventListener("wheel",d=>{if(Math.abs(d.deltaX)<Math.abs(d.deltaY)&&this._hasScrollBar)return;d.preventDefault();const f=this._normalizeMouseWheel(d)*this._step;this._snapClampSetValue(this.getValue()+f),this.$input.value=this.getValue(),clearTimeout(h),h=setTimeout(u,400)},{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle("lil-gui-"+t,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){const t=Math.round(e/this._step)*this._step;return parseFloat(t.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Yr extends oe{constructor(e,t,n,r){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this._values=Array.isArray(r)?r:Object.values(r),this._names=Array.isArray(r)?r:Object.keys(r),this._names.forEach(i=>{const o=document.createElement("option");o.innerHTML=i,this.$select.appendChild(o)}),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.updateDisplay()}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.innerHTML=t===-1?e:this._names[t],this}}class Xr extends oe{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}let Un=!1;class wt{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i="Controls",injectStyles:o=!0,touchStyles:l=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("div"),this.$title.classList.add("title"),this.$title.setAttribute("role","button"),this.$title.setAttribute("aria-expanded",!0),this.$title.setAttribute("tabindex",0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("keydown",c=>{c.code!=="Enter"&&c.code!=="Space"||(c.preventDefault(),this.$title.click())}),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),l&&this.domElement.classList.add("allow-touch-styles"),this.parent)return this.parent.children.push(this),this.parent.folders.push(this),void this.parent.$children.appendChild(this.domElement);this.domElement.classList.add("root"),!Un&&o&&((function(c){const a=document.createElement("style");a.innerHTML=c;const u=document.querySelector("head link[rel=stylesheet], head style");u?document.head.insertBefore(a,u):document.head.appendChild(a)})('.lil-gui{--background-color:#1f1f1f;--text-color:#ebebeb;--title-background-color:#111;--title-text-color:#ebebeb;--widget-color:#424242;--hover-color:#4f4f4f;--focus-color:#595959;--number-color:#2cc9ff;--string-color:#a2db3c;--font-size:11px;--input-font-size:11px;--font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--font-family-mono:Menlo,Monaco,Consolas,"Droid Sans Mono",monospace;--padding:4px;--spacing:4px;--widget-height:20px;--name-width:45%;--slider-knob-width:2px;--slider-input-width:27%;--color-input-width:27%;--slider-input-min-width:45px;--color-input-min-width:45px;--folder-indent:7px;--widget-padding:0 0 0 3px;--widget-border-radius:2px;--checkbox-size:calc(var(--widget-height)*0.75);--scrollbar-width:5px;background-color:var(--background-color);color:var(--text-color);font-family:var(--font-family);font-size:var(--font-size);font-style:normal;font-weight:400;line-height:1;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lil-gui,.lil-gui *{box-sizing:border-box;margin:0;padding:0}.lil-gui.root{display:flex;flex-direction:column;width:var(--width,245px)}.lil-gui.root>.title{background:var(--title-background-color);color:var(--title-text-color)}.lil-gui.root>.children{overflow-x:hidden;overflow-y:auto}.lil-gui.root>.children::-webkit-scrollbar{background:var(--background-color);height:var(--scrollbar-width);width:var(--scrollbar-width)}.lil-gui.root>.children::-webkit-scrollbar-thumb{background:var(--focus-color);border-radius:var(--scrollbar-width)}.lil-gui.force-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}.lil-gui.autoPlace{max-height:100%;position:fixed;right:15px;top:0;z-index:1001}.lil-gui .controller{align-items:center;display:flex;margin:var(--spacing) 0;padding:0 var(--padding)}.lil-gui .controller.disabled{opacity:.5}.lil-gui .controller.disabled,.lil-gui .controller.disabled *{pointer-events:none!important}.lil-gui .controller>.name{flex-shrink:0;line-height:var(--widget-height);min-width:var(--name-width);padding-right:var(--spacing);white-space:pre}.lil-gui .controller .widget{align-items:center;display:flex;min-height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.string input{color:var(--string-color)}.lil-gui .controller.boolean .widget{cursor:pointer}.lil-gui .controller.color .display{border-radius:var(--widget-border-radius);height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.color input[type=color]{cursor:pointer;height:100%;opacity:0;width:100%}.lil-gui .controller.color input[type=text]{flex-shrink:0;font-family:var(--font-family-mono);margin-left:var(--spacing);min-width:var(--color-input-min-width);width:var(--color-input-width)}.lil-gui .controller.option select{max-width:100%;opacity:0;position:absolute;width:100%}.lil-gui .controller.option .display{background:var(--widget-color);border-radius:var(--widget-border-radius);height:var(--widget-height);line-height:var(--widget-height);max-width:100%;overflow:hidden;padding-left:.55em;padding-right:1.75em;pointer-events:none;position:relative;word-break:break-all}.lil-gui .controller.option .display.active{background:var(--focus-color)}.lil-gui .controller.option .display:after{bottom:0;content:"↕";font-family:lil-gui;padding-right:.375em;position:absolute;right:0;top:0}.lil-gui .controller.option .widget,.lil-gui .controller.option select{cursor:pointer}.lil-gui .controller.number input{color:var(--number-color)}.lil-gui .controller.number.hasSlider input{flex-shrink:0;margin-left:var(--spacing);min-width:var(--slider-input-min-width);width:var(--slider-input-width)}.lil-gui .controller.number .slider{background-color:var(--widget-color);border-radius:var(--widget-border-radius);cursor:ew-resize;height:var(--widget-height);overflow:hidden;padding-right:var(--slider-knob-width);touch-action:pan-y;width:100%}.lil-gui .controller.number .slider.active{background-color:var(--focus-color)}.lil-gui .controller.number .slider.active .fill{opacity:.95}.lil-gui .controller.number .fill{border-right:var(--slider-knob-width) solid var(--number-color);box-sizing:content-box;height:100%}.lil-gui-dragging .lil-gui{--hover-color:var(--widget-color)}.lil-gui-dragging *{cursor:ew-resize!important}.lil-gui-dragging.lil-gui-vertical *{cursor:ns-resize!important}.lil-gui .title{--title-height:calc(var(--widget-height) + var(--spacing)*1.25);-webkit-tap-highlight-color:transparent;text-decoration-skip:objects;cursor:pointer;font-weight:600;height:var(--title-height);line-height:calc(var(--title-height) - 4px);outline:none;padding:0 var(--padding)}.lil-gui .title:before{content:"▾";display:inline-block;font-family:lil-gui;padding-right:2px}.lil-gui .title:active{background:var(--title-background-color);opacity:.75}.lil-gui.root>.title:focus{text-decoration:none!important}.lil-gui.closed>.title:before{content:"▸"}.lil-gui.closed>.children{opacity:0;transform:translateY(-7px)}.lil-gui.closed:not(.transition)>.children{display:none}.lil-gui.transition>.children{overflow:hidden;pointer-events:none;transition-duration:.3s;transition-property:height,opacity,transform;transition-timing-function:cubic-bezier(.2,.6,.35,1)}.lil-gui .children:empty:before{content:"Empty";display:block;font-style:italic;height:var(--widget-height);line-height:var(--widget-height);margin:var(--spacing) 0;opacity:.5;padding:0 var(--padding)}.lil-gui.root>.children>.lil-gui>.title{border-width:0;border-bottom:1px solid var(--widget-color);border-left:0 solid var(--widget-color);border-right:0 solid var(--widget-color);border-top:1px solid var(--widget-color);transition:border-color .3s}.lil-gui.root>.children>.lil-gui.closed>.title{border-bottom-color:transparent}.lil-gui+.controller{border-top:1px solid var(--widget-color);margin-top:0;padding-top:var(--spacing)}.lil-gui .lil-gui .lil-gui>.title{border:none}.lil-gui .lil-gui .lil-gui>.children{border:none;border-left:2px solid var(--widget-color);margin-left:var(--folder-indent)}.lil-gui .lil-gui .controller{border:none}.lil-gui input{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:0;border-radius:var(--widget-border-radius);color:var(--text-color);font-family:var(--font-family);font-size:var(--input-font-size);height:var(--widget-height);outline:none;width:100%}.lil-gui input:disabled{opacity:1}.lil-gui input[type=number],.lil-gui input[type=text]{padding:var(--widget-padding)}.lil-gui input[type=number]:focus,.lil-gui input[type=text]:focus{background:var(--focus-color)}.lil-gui input::-webkit-inner-spin-button,.lil-gui input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.lil-gui input[type=number]{-moz-appearance:textfield}.lil-gui input[type=checkbox]{appearance:none;-webkit-appearance:none;border-radius:var(--widget-border-radius);cursor:pointer;height:var(--checkbox-size);text-align:center;width:var(--checkbox-size)}.lil-gui input[type=checkbox]:checked:before{content:"✓";font-family:lil-gui;font-size:var(--checkbox-size);line-height:var(--checkbox-size)}.lil-gui button{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:1px solid var(--widget-color);border-radius:var(--widget-border-radius);color:var(--text-color);cursor:pointer;font-family:var(--font-family);font-size:var(--font-size);height:var(--widget-height);line-height:calc(var(--widget-height) - 4px);outline:none;text-align:center;text-transform:none;width:100%}.lil-gui button:active{background:var(--focus-color)}@font-face{font-family:lil-gui;src:url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff")}@media (pointer:coarse){.lil-gui.allow-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}}@media (hover:hover){.lil-gui .controller.color .display:hover:before{border:1px solid #fff9;border-radius:var(--widget-border-radius);bottom:0;content:" ";display:block;left:0;position:absolute;right:0;top:0}.lil-gui .controller.option .display.focus{background:var(--focus-color)}.lil-gui .controller.option .widget:hover .display{background:var(--hover-color)}.lil-gui .controller.number .slider:hover{background-color:var(--hover-color)}body:not(.lil-gui-dragging) .lil-gui .title:hover{background:var(--title-background-color);opacity:.85}.lil-gui .title:focus{text-decoration:underline var(--focus-color)}.lil-gui input:hover{background:var(--hover-color)}.lil-gui input:active{background:var(--focus-color)}.lil-gui input[type=checkbox]:focus{box-shadow:inset 0 0 0 1px var(--focus-color)}.lil-gui button:hover{background:var(--hover-color);border-color:var(--hover-color)}.lil-gui button:focus{border-color:var(--focus-color)}}'),Un=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this.domElement.addEventListener("keydown",c=>c.stopPropagation()),this.domElement.addEventListener("keyup",c=>c.stopPropagation())}add(e,t,n,r,i){if(Object(n)===n)return new Yr(this,e,t,n);const o=e[t];switch(typeof o){case"number":return new jr(this,e,t,n,r,i);case"boolean":return new Or(this,e,t);case"string":return new Xr(this,e,t);case"function":return new Ot(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,n=1){return new Hr(this,e,t,n)}addFolder(e){return new wt({parent:this,title:e})}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof Ot||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof Ot)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=i=>{i.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.innerHTML=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(t=>t.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}const Zt=1,bt=["music","noise","mix","master"],Wr=["level","bands","spectrum","waveform"],Zr=bt,Kr=["level","bands"],Jr=512;function _e(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function Jn(s){return typeof s=="string"&&bt.includes(s)}function Qr(s){return typeof s=="string"&&Wr.includes(s)}function ue(s){return typeof s=="number"&&Number.isFinite(s)&&s>=0&&s<=1}function Xt(s){return typeof s=="number"&&Number.isInteger(s)&&s>=0&&s<=Number.MAX_SAFE_INTEGER}function Dn(s){return Array.isArray(s)&&s.length>0&&s.length<=Jr&&s.every(ue)}function es(s){return _e(s)&&ue(s.rms)&&ue(s.peak)&&ue(s.normalized)}function ts(s){return _e(s)&&ue(s.bass)&&ue(s.lowMid)&&ue(s.mid)&&ue(s.highMid)&&ue(s.treble)}function Qn(s){return!(!_e(s)||s.protocol!==Zt||!Xt(s.timestamp)||!Xt(s.sequence)||!Jn(s.source)||typeof s.active!="boolean"||!es(s.level)||!ts(s.bands)||s.spectrum!==void 0&&!Dn(s.spectrum)||s.waveform!==void 0&&!Dn(s.waveform))}function Rn(s){if(!_e(s)||s.protocol!==Zt||!Xt(s.timestamp)||!_e(s.sources))return!1;for(const e of bt){const t=s.sources[e];if(t!=null&&(!Qn(t)||t.source!==e))return!1}return!0}function In(s){if(!_e(s)||typeof s.available!="boolean"||!_e(s.sources))return!1;for(const e of bt)if(typeof s.sources[e]!="boolean")return!1;if(s.reason!==void 0){const e=s.reason;if(e!=="not-authorized"&&e!=="not-supported"&&e!=="suspended"&&e!=="inactive")return!1}return!0}function Gt(s=0){return{protocol:Zt,timestamp:s,sources:{music:null,noise:null,mix:null,master:null}}}function On(s){return{available:!1,sources:{music:!1,noise:!1,mix:!1,master:!1},reason:s}}function ns(s,e=Zr){if(!s)return[...e];const t=[];for(const n of s)Jn(n)&&!t.includes(n)&&t.push(n);return t}function rs(s,e=Kr){if(!s)return[...e];const t=[];for(const n of s)Qr(n)&&!t.includes(n)&&t.push(n);return t}const se=1;function ie(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function Gn(s){return ie(s)&&typeof s.x=="number"&&typeof s.y=="number"&&typeof s.w=="number"&&typeof s.h=="number"}function ss(s){return ie(s)&&typeof s.x=="number"&&Number.isFinite(s.x)&&typeof s.y=="number"&&Number.isFinite(s.y)&&typeof s.inside=="boolean"&&typeof s.moving=="boolean"}function Vn(s){return!(!ie(s)||s.mode!=="mirror"&&s.mode!=="independent"&&s.mode!=="span"||s.layout!=="viewport"&&s.layout!=="canvas"||!ie(s.sync)||typeof s.sync.enabled!="boolean"||!ie(s.viewport)||typeof s.viewport.w!="number"||typeof s.viewport.h!="number"||typeof s.viewport.dpr!="number"||s.canvas!==null&&!Gn(s.canvas)||s.view!==null&&!Gn(s.view)||typeof s.dpr!="number"||!ie(s.params)||typeof s.reducedMotion!="boolean")}function er(s){if(!ie(s)||s.v!==se)return!1;switch(s.type){case"audio.init":return Rn(s.snapshot)&&In(s.status);case"audio.frame":return Array.isArray(s.frames)&&s.frames.every(Qn);case"audio.status":return In(s.status);case"audio.snapshot":return typeof s.requestId=="string"&&s.requestId.length>0&&s.requestId.length<=64&&Rn(s.snapshot);default:return!1}}function is(s){if(!ie(s)||s.v!==se)return!1;if(er(s))return!0;if(s.type==="environment.targets"){const e=s.snapshot;return ie(e)&&ie(e.targets)&&Object.values(e.targets).every(t=>typeof t=="number"&&Number.isFinite(t)&&t>=0&&t<=1)&&typeof e.timestamp=="number"&&Number.isFinite(e.timestamp)&&typeof e.revision=="number"&&Number.isSafeInteger(e.revision)&&e.revision>=0}return s.type==="init"?s.protocol===se&&typeof s.hostApi=="number"&&typeof s.id=="string"&&typeof s.visible=="boolean"&&Vn(s.frame):s.type==="frame"?Vn(s.frame):s.type==="pointer"?ss(s.pointer):s.type==="visibility"?typeof s.visible=="boolean":!1}const os=1e3,as=5;function ls(s){let e=!1,t=On("inactive"),n=null;const r=new Set,i=new Set,o=new Map;let l=0,c=!1;const a=()=>s.hostApi()>=as,u=()=>{for(const g of[...i])g(t)},h=()=>{(t.available||t.reason!=="not-supported")&&(t=On("not-supported"),u())},d=g=>{for(const[_,z]of[...o])clearTimeout(z.timer),o.delete(_),z.resolve(g)},f=()=>{if(e||!a())return;if(r.size===0){s.send({v:se,type:"audio.unsubscribe"});return}const g=new Set,_=new Set;for(const z of r){for(const E of z.sources)g.add(E);for(const E of z.features)_.add(E)}s.send({v:se,type:"audio.subscribe",options:{sources:[...g],features:[..._]}})},p=()=>{c||(c=!0,queueMicrotask(()=>{c=!1,f()}))},w=g=>{if(g.length===0)return;let _=n;const z=[];for(const E of g){if(_&&E.timestamp<_.timestamp)continue;z.push(E);const C=_?{..._.sources}:{music:null,noise:null,mix:null,master:null};C[E.source]=E,_={protocol:E.protocol,timestamp:E.timestamp,sources:C}}n=_;for(const E of z)for(const C of[...r])C.sources.has(E.source)&&C.callback(E)};return{getSnapshot(){if(e||!a())return a()||h(),Promise.resolve(n??Gt());if(n)return Promise.resolve(n);const g=`audio-${++l}`;return new Promise(_=>{const z=setTimeout(()=>{o.delete(g),_(Gt())},os);o.set(g,{resolve:_,timer:z}),s.send({v:se,type:"audio.requestSnapshot",requestId:g})})},onData(g,_){if(e)return()=>{};const z=ns(_?.sources),E=rs(_?.features),C={callback:g,sources:new Set(z),features:new Set(E)};if(r.add(C),!a())return h(),()=>{r.delete(C)};if(p(),n)for(const T of z){const A=n.sources[T];A&&g(A)}return()=>{r.delete(C)&&p()}},onStatus(g){return i.add(g),g(t),()=>{i.delete(g)}},destroy(){if(!e){e=!0,r.clear(),i.clear();for(const[g,_]of[...o])clearTimeout(_.timer),o.delete(g),_.resolve(Gt())}},handleMessage(g){if(e)return;if(g.type==="audio.init"){n=g.snapshot,t=g.status,d(g.snapshot),u();return}if(g.type==="audio.frame"){w(g.frames);return}if(g.type==="audio.status"){t=g.status,u();return}const _=o.get(g.requestId);_&&(clearTimeout(_.timer),o.delete(g.requestId),n=g.snapshot,_.resolve(g.snapshot))}}}class Kt extends Error{code;constructor(e,t){super(t),this.name="LullSceneError",this.code=e}}function cs(s){return{send(e){s.postMessage(e,"*")},listen(e){const t=n=>{n.source===s&&is(n.data)&&e(n.data)};return window.addEventListener("message",t),()=>window.removeEventListener("message",t)}}}let qe=null;function hs(s){return{x:s.x,y:s.y,inside:s.inside,moving:s.moving}}function us(s={}){return qe||(qe=ds(s).catch(t=>{throw qe=null,t}),qe)}function ds(s={}){return new Promise((e,t)=>{let n;try{n=s.transport??fs()}catch(x){t(x);return}const r=s.timeoutMs??1e4,i=new Set,o=new Set,l=new Set,c=new Set,a=new Set;let u=null,h=null,d=null,f=null,p=!0,w=!1,v=!1,g=null,_=null;const z=ls({send:x=>n.send(x),hostApi:()=>h?.hostApi??0}),E=()=>{g&&(clearTimeout(g),g=null)},C=()=>{E(),_?.(),_=null},T=()=>{if(d){for(const x of[...i])x(d);for(const x of[...o])x(d.params)}},A={get id(){return h?.id??""},get hostApi(){return h?.hostApi??0},get protocol(){return se},get frame(){return d},get params(){return d?.params??{}},get visible(){return p},get pointer(){return f},get audio(){return z},get environment(){return u},onEnvironment(x){return a.add(x),u&&x(u),()=>{a.delete(x)}},onFrame(x){return i.add(x),d&&x(d),()=>{i.delete(x)}},onParams(x){return o.add(x),d&&x(d.params),()=>{o.delete(x)}},onVisibility(x){return l.add(x),x(p),()=>{l.delete(x)}},onPointer(x){return c.add(x),f&&x(f),()=>{c.delete(x)}},log(x,$="log"){w||n.send({v:se,type:"log",level:$,message:x})},destroy(){w||(w=!0,C(),z.destroy(),i.clear(),o.clear(),l.clear(),c.clear(),a.clear(),u=null,f=null)}},B=x=>{if(!w){if(er(x)){if(!h)return;z.handleMessage(x);return}if(x.type==="environment.targets"){if(!h||u&&x.snapshot.revision<u.revision)return;u={...x.snapshot,targets:{...x.snapshot.targets}};for(const $ of[...a])$(u);return}if(x.type==="init"){h=x,d=x.frame,f=null,p=x.visible,v||(v=!0,E(),e(A)),T();for(const $ of[...l])$(p);return}if(x.type==="frame"){d=x.frame,T();return}if(x.type==="pointer"){if(!h)return;f=hs(x.pointer);for(const $ of[...c])$(f);return}p=x.visible;for(const $ of[...l])$(p)}};_=n.listen(B),g=setTimeout(()=>{v||(v=!0,C(),t(new Kt("init-timeout",`宿主未在 ${r}ms 内发送 scene init。`)))},r),n.send({v:se,type:"ready",protocol:se})})}function fs(){if(typeof window>"u"||window.parent===window)throw new Kt("not-embedded","当前页面不在 Lull 壁纸场景 iframe 中；请从壁纸窗口运行，或注入自定义 transport。");return cs(window.parent)}let Fe=null;function tr(s){if(typeof document>"u")return;const e=document.querySelector("#loader");if(e){e.classList.add("failed"),e.classList.remove("done");const t=e.querySelector("p, span");t?t.textContent=s:e.textContent=s;return}Fe||(Fe=document.createElement("div"),Fe.id="lull-error",Fe.style.cssText=["position:fixed","inset:0","z-index:2147483647","display:flex","align-items:center","justify-content:center","padding:24px","box-sizing:border-box","background:rgba(8,10,12,.92)","color:#e8edf2","font:400 14px/1.6 system-ui,-apple-system,'Segoe UI','Microsoft YaHei',sans-serif","text-align:center","white-space:pre-wrap"].join(";"),document.body.appendChild(Fe)),Fe.textContent=s}function ps(s,e=typeof location>"u"?"":location.search){const t=new URLSearchParams(e),n={};for(const l of s.params??[]){const c=t.get(l.key);if(c===null){n[l.key]=l.default;continue}if(l.type==="number"){const a=Number(c);n[l.key]=Number.isFinite(a)?a:l.default}else l.type==="boolean"?n[l.key]=c==="true"||c==="1":n[l.key]=c}const r=Math.max(1,window.innerWidth||1280),i=Math.max(1,window.innerHeight||720),o=Math.max(.5,window.devicePixelRatio||1);return{mode:"mirror",layout:"viewport",sync:{enabled:!1,epochMs:0},viewport:{w:r,h:i,dpr:o},canvas:null,view:null,dpr:o,params:n,reducedMotion:window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1,performance:s.performance?.tier?{tier:s.performance.tier,targetFps:s.performance.targetFps}:null}}const Nn=Symbol.for("lull.gui.patched"),qn=Symbol.for("lull.gui.roots");function ms(s){const e=s.prototype;if(!e[Nn]){const n=new Set,r=e.add,i=e.addFolder,o=e.addColor,l=c=>{const a=c.root??c;n.add(a)};e.add=function(...a){return l(this),r.apply(this,a)},e.addFolder=function(...a){return l(this),i.apply(this,a)},typeof o=="function"&&(e.addColor=function(...a){return l(this),o.apply(this,a)}),Object.defineProperty(e,qn,{value:n}),Object.defineProperty(e,Nn,{value:!0})}const t=e[qn]??new Set;return{roots:t,controllers:()=>gs(t)}}function gs(s){const e=[],t=new Set,n=(r,i)=>{for(const o of r.controllers??[]){const l=String(o._name??""),c=String(o._property??o.property??""),a=i?`${i}/${l}`:l;t.has(a)||(t.add(a),e.push({path:a,name:l,property:c,controller:o}))}for(const o of r.folders??[]){const l=String(o._title??"");n(o,i?`${i}/${l}`:l)}};for(const r of s)n(r,"");return e}const ys=200;function ws(s,e,t){const n=s.controllers();return(e.params??[]).map(i=>{const o=i.binding;let l=[];if(o?.property)l=n.filter(c=>c.property===o.property);else if(o?.gui){const c=o.gui;l=n.filter(a=>a.path===c||a.name===c),l.length===0&&c.includes("/")&&(l=n.filter(a=>a.path.endsWith(`/${c}`)))}if(l.length===0)return t?.(`param "${i.key}" has no matching GUI controller (${JSON.stringify(o)})`,"warn"),{spec:i};if(l.length>1){const c=o?.gui?l.filter(a=>a.path===o.gui):[];c.length===1?l=c:(t?.(`param "${i.key}" matched ${l.length} controllers; using "${l[0].path}"`,"warn"),l=[l[0]])}return{spec:i,entry:l[0]}})}function bs(s,e={}){const t=new Map,n=new Map;return{apply:(o,l={})=>{const c=l.force??e.force??!1,a=l.log??e.log;for(const u of s){const{spec:h,entry:d}=u;if(!d)continue;const f=o[h.key]===void 0?h.default:o[h.key],p=vs(h,f);if(p===void 0){a?.(`param "${h.key}" has an invalid value: ${String(f)}`,"warn");continue}const w=t.get(h.key);if(!c&&xs(w,p))continue;t.set(h.key,p);const v=()=>{_s(d,h,p,h.apply==="finish"),n.delete(h.key)},g=n.get(h.key);g!==void 0&&clearTimeout(g),c||h.apply!=="finish"?v():n.set(h.key,setTimeout(v,ys))}},dispose:()=>{for(const o of n.values())clearTimeout(o);n.clear()}}}function vs(s,e){switch(s.type){case"number":{const t=typeof e=="number"?e:Number(e);if(!Number.isFinite(t))return;let n=t;return typeof s.min=="number"&&(n=Math.max(s.min,n)),typeof s.max=="number"&&(n=Math.min(s.max,n)),n}case"boolean":return typeof e=="boolean"?e:e==="true"||e===1||e==="1"?!0:e==="false"||e===0||e==="0"?!1:void 0;case"color":{const t=String(e);return/^#[0-9a-f]{6}$/i.test(t)?t:void 0}case"enum":{const t=s.map?.value?.[String(e)]??e;return typeof t!="string"&&typeof t!="number"?void 0:t}case"string":case"text":return typeof e=="string"?e:String(e);default:return}}function xs(s,e){return s===void 0?!1:typeof s=="number"&&typeof e=="number"?Math.abs(s-e)<1e-9:s===e}function _s(s,e,t,n){const r=s.controller;!n&&e.type!=="color"&&typeof r.setValue=="function"?r.setValue(t):typeof r.load=="function"?r.load(t):typeof r.setValue=="function"&&r.setValue(t),r.updateDisplay?.()}const Vt=Symbol.for("lull.raf.gate");function nr(){const s=globalThis,e=s[Vt];if(e)return e;const t=s.requestAnimationFrame.bind(s),n=s.cancelAnimationFrame.bind(s),r=new Map;let i=!0,o=1;const l={setVisible(c){if(c===i||(i=c,!c))return;const a=Array.from(r.values());r.clear();for(const u of a)t(u)},dispose(){s.requestAnimationFrame=t,s.cancelAnimationFrame=n,r.clear(),delete s[Vt]}};return s.requestAnimationFrame=c=>{if(i)return t(c);const a=o++;return r.set(a,c),a},s.cancelAnimationFrame=c=>{r.delete(c)||n(c)},Object.defineProperty(s,Vt,{value:l}),l}function As(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){const t=s.get(String(e));return t===void 0?null:t},key(e){return Array.from(s.keys())[e]??null},removeItem(e){s.delete(String(e))},setItem(e,t){s.set(String(e),String(t))}}}function zs(){const s=As(),e=globalThis;return e.__LULL_STORAGE__=s,s}function ks(s,e){return zs(),Cs(),nr(),e.requires?.includes("webgpu")&&!Ms()&&tr(`这个场景需要 WebGPU。
请确认 Lull 使用的 WebView2 已启用 WebGPU，然后重新加载壁纸。`),ms(s)}async function Ss(s){const{config:e,probe:t}=s;await Es(t);const n=window.parent===window;n&&Ps(e);let r,i=(d,f)=>{console[f==="error"?"error":f==="warn"?"warn":"log"](`[lull] ${d}`)};if(!n)try{r=await us({timeoutMs:1e4}),i=(d,f)=>r?.log(d,f==="info"?"log":f??"log")}catch(d){i(`scene bridge unavailable: ${rr(d)}`,d instanceof Kt&&d.code==="not-embedded"?"info":"warn")}const o=ws(t,e,i),l=bs(o,{log:i}),c=nr();let a=!0,u=!1;const h=d=>{let f=d.params;if(d.reducedMotion!==u){u=d.reducedMotion,u&&e.reducedMotion&&(f={...f,[e.reducedMotion.param]:e.reducedMotion.value}),l.apply(f,{force:!0,log:i}),a=!1;return}l.apply(f,{force:a,log:i}),a=!1};if(r)r.onFrame(h),r.onVisibility(d=>c.setVisible(d)),c.setVisible(r.visible),i(`ready (hostApi ${r.hostApi}, protocol ${r.protocol}, ${o.length} params)`);else{const d=ps(e);c.setVisible(!0),h(d),i(`preview frame (${window.innerWidth}x${window.innerHeight})`)}window.addEventListener("pagehide",()=>{r?.destroy(),l.dispose(),c.dispose()},{once:!0})}function Ms(){const s=navigator;return typeof s.gpu<"u"&&s.gpu!==null}async function Es(s){const e=performance.now();let t=0;for(;performance.now()-e<2e4;){const n=document.querySelector("canvas")!==null;if(n&&t===0&&(t=performance.now()),n&&s.controllers().length>0||n&&performance.now()-t>2e3)return;await new Promise(r=>setTimeout(r,100))}console.warn("[lull] timed out waiting for canvas/GUI; continuing")}function Cs(){const s=e=>{console.error("[lull] unhandled scene error",e),document.querySelector("canvas")!==null||tr(rr(e))};window.addEventListener("error",e=>s(e.error??e.message)),window.addEventListener("unhandledrejection",e=>s(e.reason))}function Ps(s){const e=document.createElement("div");e.id="lull-preview-badge",e.textContent=`Lull preview · ${s.id} · 参数可用 ?key=value 覆盖`,e.style.cssText=["position:fixed","left:10px","bottom:10px","z-index:2147483646","padding:6px 9px","border-radius:5px","background:rgba(0,0,0,.55)","color:#e9eef3","font:11px/1.3 ui-monospace,Consolas,monospace","pointer-events:none","opacity:.8"].join(";"),document.body.appendChild(e)}function rr(s){return s instanceof Error?s.message:String(s)}const Ls=1,Fs=!0,Ts="codevember.moss",$s="moss",Bs="Moss",Us="1.0.0",Ds="Moss grows over a stone in hops, then recedes.",Rs="Yuri Artiukh",Is="CC-BY-4.0",Os={html:"index.html",module:"src/triangle/index.ts"},Gs="lull/entry.ts",Vs={background:"#0c0f0a"},Ns=["wallpaper.viewport","wallpaper.params","wallpaper.script"],qs={tier:"medium",targetFps:60},Hs={hostApi:1,platforms:["windows"]},js=["webgpu"],Ys=[],Xs=[".lil-gui","#stats",".pages",".balls",".hud","#other","#hint","#forms","#loading"],Ws="ok",Zs=[{key:"height",type:"number",label:"高度 / Height",default:1,min:.3,max:2.5,step:.01,binding:{property:"height"}},{key:"density",type:"number",label:"密度 / Density",default:.5,min:.1,max:1,step:.01,binding:{property:"density"}},{key:"growth",type:"number",label:"生长速度 / Growth",default:.3,min:.3,max:3,step:.01,binding:{property:"growth"}},{key:"life",type:"number",label:"寿命 / Life",default:7.224,min:3,max:8.6,step:.01,binding:{property:"life"}},{key:"glow",type:"number",label:"透光 / Glow",default:1,min:0,max:3,step:.01,binding:{property:"glow"}}],sr={schemaVersion:Ls,enabled:Fs,id:Ts,slug:$s,name:Bs,version:Us,description:Ds,author:Rs,license:Is,source:Os,entry:Gs,theme:Vs,capabilities:Ns,performance:qs,compatibility:Hs,requires:js,assets:Ys,hide:Xs,assetsLicense:Ws,params:Zs},Ks=ks(wt,sr);const ir="182",dt=2e3,Hn=2001;function or(...s){const e="THREE."+s.shift();console.warn(e,...s)}function he(s,e,t){return Math.max(e,Math.min(t,s))}class Js{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,o,l){let c=n[r+0],a=n[r+1],u=n[r+2],h=n[r+3],d=i[o+0],f=i[o+1],p=i[o+2],w=i[o+3];if(l<=0){e[t+0]=c,e[t+1]=a,e[t+2]=u,e[t+3]=h;return}if(l>=1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=w;return}if(h!==w||c!==d||a!==f||u!==p){let v=c*d+a*f+u*p+h*w;v<0&&(d=-d,f=-f,p=-p,w=-w,v=-v);let g=1-l;if(v<.9995){const _=Math.acos(v),z=Math.sin(_);g=Math.sin(g*_)/z,l=Math.sin(l*_)/z,c=c*g+d*l,a=a*g+f*l,u=u*g+p*l,h=h*g+w*l}else{c=c*g+d*l,a=a*g+f*l,u=u*g+p*l,h=h*g+w*l;const _=1/Math.sqrt(c*c+a*a+u*u+h*h);c*=_,a*=_,u*=_,h*=_}}e[t]=c,e[t+1]=a,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,i,o){const l=n[r],c=n[r+1],a=n[r+2],u=n[r+3],h=i[o],d=i[o+1],f=i[o+2],p=i[o+3];return e[t]=l*p+u*h+c*f-a*d,e[t+1]=c*p+u*d+a*h-l*f,e[t+2]=a*p+u*f+l*d-c*h,e[t+3]=u*p-l*h-c*d-a*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,i=e._z,o=e._order,l=Math.cos,c=Math.sin,a=l(n/2),u=l(r/2),h=l(i/2),d=c(n/2),f=c(r/2),p=c(i/2);switch(o){case"XYZ":this._x=d*u*h+a*f*p,this._y=a*f*h-d*u*p,this._z=a*u*p+d*f*h,this._w=a*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+a*f*p,this._y=a*f*h-d*u*p,this._z=a*u*p-d*f*h,this._w=a*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-a*f*p,this._y=a*f*h+d*u*p,this._z=a*u*p+d*f*h,this._w=a*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-a*f*p,this._y=a*f*h+d*u*p,this._z=a*u*p-d*f*h,this._w=a*u*h+d*f*p;break;case"YZX":this._x=d*u*h+a*f*p,this._y=a*f*h+d*u*p,this._z=a*u*p-d*f*h,this._w=a*u*h-d*f*p;break;case"XZY":this._x=d*u*h-a*f*p,this._y=a*f*h-d*u*p,this._z=a*u*p+d*f*h,this._w=a*u*h+d*f*p;break;default:or("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],i=t[8],o=t[1],l=t[5],c=t[9],a=t[2],u=t[6],h=t[10],d=n+l+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(i-a)*f,this._z=(o-r)*f}else if(n>l&&n>h){const f=2*Math.sqrt(1+n-l-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(i+a)/f}else if(l>h){const f=2*Math.sqrt(1+l-n-h);this._w=(i-a)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-l);this._w=(o-r)/f,this._x=(i+a)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(he(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,i=e._z,o=e._w,l=t._x,c=t._y,a=t._z,u=t._w;return this._x=n*u+o*l+r*a-i*c,this._y=r*u+o*c+i*l-n*a,this._z=i*u+o*a+n*c-r*l,this._w=o*u-n*l-r*c-i*a,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,i=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,i=-i,o=-o,l=-l);let c=1-t;if(l<.9995){const a=Math.acos(l),u=Math.sin(a);c=Math.sin(c*a)/u,t=Math.sin(t*a)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+i*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+i*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,n=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jn.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,i=e.elements,o=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*o,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*o,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,i=e.x,o=e.y,l=e.z,c=e.w,a=2*(o*r-l*n),u=2*(l*t-i*r),h=2*(i*n-o*t);return this.x=t+c*a+o*h-l*u,this.y=n+c*u+l*a-i*h,this.z=r+c*h+i*u-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=he(this.x,e.x,t.x),this.y=he(this.y,e.y,t.y),this.z=he(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=he(this.x,e,t),this.y=he(this.y,e,t),this.z=he(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,i=e.z,o=t.x,l=t.y,c=t.z;return this.x=r*c-i*l,this.y=i*o-n*c,this.z=n*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nt.copy(this).projectOnVector(e),this.sub(Nt)}reflect(e){return this.sub(Nt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(he(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nt=new G,jn=new Js;class xe{constructor(e,t,n,r,i,o,l,c,a,u,h,d,f,p,w,v){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,o,l,c,a,u,h,d,f,p,w,v)}set(e,t,n,r,i,o,l,c,a,u,h,d,f,p,w,v){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=o,g[9]=l,g[13]=c,g[2]=a,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=w,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Te.setFromMatrixColumn(e,0).length(),i=1/Te.setFromMatrixColumn(e,1).length(),o=1/Te.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,i=e.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),a=Math.sin(r),u=Math.cos(i),h=Math.sin(i);if(e.order==="XYZ"){const d=o*u,f=o*h,p=l*u,w=l*h;t[0]=c*u,t[4]=-c*h,t[8]=a,t[1]=f+p*a,t[5]=d-w*a,t[9]=-l*c,t[2]=w-d*a,t[6]=p+f*a,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,p=a*u,w=a*h;t[0]=d+w*l,t[4]=p*l-f,t[8]=o*a,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=f*l-p,t[6]=w+d*l,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,p=a*u,w=a*h;t[0]=d-w*l,t[4]=-o*h,t[8]=p+f*l,t[1]=f+p*l,t[5]=o*u,t[9]=w-d*l,t[2]=-o*a,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,p=l*u,w=l*h;t[0]=c*u,t[4]=p*a-f,t[8]=d*a+w,t[1]=c*h,t[5]=w*a+d,t[9]=f*a-p,t[2]=-a,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*a,p=l*c,w=l*a;t[0]=c*u,t[4]=w-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-a*u,t[6]=f*h+p,t[10]=d-w*h}else if(e.order==="XZY"){const d=o*c,f=o*a,p=l*c,w=l*a;t[0]=c*u,t[4]=-h,t[8]=a*u,t[1]=d*h+w,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=l*u,t[10]=w*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qs,e,ei)}lookAt(e,t,n){const r=this.elements;return Z.subVectors(e,t),Z.lengthSq()===0&&(Z.z=1),Z.normalize(),ge.crossVectors(n,Z),ge.lengthSq()===0&&(Math.abs(n.z)===1?Z.x+=1e-4:Z.z+=1e-4,Z.normalize(),ge.crossVectors(n,Z)),ge.normalize(),ft.crossVectors(Z,ge),r[0]=ge.x,r[4]=ft.x,r[8]=Z.x,r[1]=ge.y,r[5]=ft.y,r[9]=Z.y,r[2]=ge.z,r[6]=ft.z,r[10]=Z.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,i=this.elements,o=n[0],l=n[4],c=n[8],a=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],w=n[6],v=n[10],g=n[14],_=n[3],z=n[7],E=n[11],C=n[15],T=r[0],A=r[4],B=r[8],x=r[12],$=r[1],H=r[5],F=r[9],U=r[13],V=r[2],I=r[6],N=r[10],X=r[14],J=r[3],W=r[7],de=r[11],Ae=r[15];return i[0]=o*T+l*$+c*V+a*J,i[4]=o*A+l*H+c*I+a*W,i[8]=o*B+l*F+c*N+a*de,i[12]=o*x+l*U+c*X+a*Ae,i[1]=u*T+h*$+d*V+f*J,i[5]=u*A+h*H+d*I+f*W,i[9]=u*B+h*F+d*N+f*de,i[13]=u*x+h*U+d*X+f*Ae,i[2]=p*T+w*$+v*V+g*J,i[6]=p*A+w*H+v*I+g*W,i[10]=p*B+w*F+v*N+g*de,i[14]=p*x+w*U+v*X+g*Ae,i[3]=_*T+z*$+E*V+C*J,i[7]=_*A+z*H+E*I+C*W,i[11]=_*B+z*F+E*N+C*de,i[15]=_*x+z*U+E*X+C*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],o=e[1],l=e[5],c=e[9],a=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],w=e[7],v=e[11],g=e[15],_=c*f-a*d,z=l*f-a*h,E=l*d-c*h,C=o*f-a*u,T=o*d-c*u,A=o*h-l*u;return t*(w*_-v*z+g*E)-n*(p*_-v*C+g*T)+r*(p*z-w*C+g*A)-i*(p*E-w*T+v*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],o=e[4],l=e[5],c=e[6],a=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],w=e[13],v=e[14],g=e[15],_=h*v*a-w*d*a+w*c*f-l*v*f-h*c*g+l*d*g,z=p*d*a-u*v*a-p*c*f+o*v*f+u*c*g-o*d*g,E=u*w*a-p*h*a+p*l*f-o*w*f-u*l*g+o*h*g,C=p*h*c-u*w*c-p*l*d+o*w*d+u*l*v-o*h*v,T=t*_+n*z+r*E+i*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=_*A,e[1]=(w*d*i-h*v*i-w*r*f+n*v*f+h*r*g-n*d*g)*A,e[2]=(l*v*i-w*c*i+w*r*a-n*v*a-l*r*g+n*c*g)*A,e[3]=(h*c*i-l*d*i-h*r*a+n*d*a+l*r*f-n*c*f)*A,e[4]=z*A,e[5]=(u*v*i-p*d*i+p*r*f-t*v*f-u*r*g+t*d*g)*A,e[6]=(p*c*i-o*v*i-p*r*a+t*v*a+o*r*g-t*c*g)*A,e[7]=(o*d*i-u*c*i+u*r*a-t*d*a-o*r*f+t*c*f)*A,e[8]=E*A,e[9]=(p*h*i-u*w*i-p*n*f+t*w*f+u*n*g-t*h*g)*A,e[10]=(o*w*i-p*l*i+p*n*a-t*w*a-o*n*g+t*l*g)*A,e[11]=(u*l*i-o*h*i-u*n*a+t*h*a+o*n*f-t*l*f)*A,e[12]=C*A,e[13]=(u*w*r-p*h*r+p*n*d-t*w*d-u*n*v+t*h*v)*A,e[14]=(p*l*r-o*w*r-p*n*c+t*w*c+o*n*v-t*l*v)*A,e[15]=(o*h*r-u*l*r+u*n*c-t*h*c-o*n*d+t*l*d)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),i=1-n,o=e.x,l=e.y,c=e.z,a=i*o,u=i*l;return this.set(a*o+n,a*l-r*c,a*c+r*l,0,a*l+r*c,u*l+n,u*c-r*o,0,a*c-r*l,u*c+r*o,i*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,o){return this.set(1,n,i,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,i=t._x,o=t._y,l=t._z,c=t._w,a=i+i,u=o+o,h=l+l,d=i*a,f=i*u,p=i*h,w=o*u,v=o*h,g=l*h,_=c*a,z=c*u,E=c*h,C=n.x,T=n.y,A=n.z;return r[0]=(1-(w+g))*C,r[1]=(f+E)*C,r[2]=(p-z)*C,r[3]=0,r[4]=(f-E)*T,r[5]=(1-(d+g))*T,r[6]=(v+_)*T,r[7]=0,r[8]=(p+z)*A,r[9]=(v-_)*A,r[10]=(1-(d+w))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;if(e.x=r[12],e.y=r[13],e.z=r[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let i=Te.set(r[0],r[1],r[2]).length();const o=Te.set(r[4],r[5],r[6]).length(),l=Te.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),Q.copy(this);const a=1/i,u=1/o,h=1/l;return Q.elements[0]*=a,Q.elements[1]*=a,Q.elements[2]*=a,Q.elements[4]*=u,Q.elements[5]*=u,Q.elements[6]*=u,Q.elements[8]*=h,Q.elements[9]*=h,Q.elements[10]*=h,t.setFromRotationMatrix(Q),n.x=i,n.y=o,n.z=l,this}makePerspective(e,t,n,r,i,o,l=dt,c=!1){const a=this.elements,u=2*i/(t-e),h=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let p,w;if(c)p=i/(o-i),w=o*i/(o-i);else if(l===dt)p=-(o+i)/(o-i),w=-2*o*i/(o-i);else if(l===Hn)p=-o/(o-i),w=-o*i/(o-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=u,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=h,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=w,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,r,i,o,l=dt,c=!1){const a=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let p,w;if(c)p=1/(o-i),w=o/(o-i);else if(l===dt)p=-2/(o-i),w=-(o+i)/(o-i);else if(l===Hn)p=-1/(o-i),w=-i/(o-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=u,a[4]=0,a[8]=0,a[12]=d,a[1]=0,a[5]=h,a[9]=0,a[13]=f,a[2]=0,a[6]=0,a[10]=p,a[14]=w,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Te=new G,Q=new xe,Qs=new G(0,0,0),ei=new G(1,1,1),ge=new G,ft=new G,Z=new G;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ir}}));typeof window<"u"&&(window.__THREE__?or("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ir);const re=`// Shared by every shader: the frame's uniforms, noise, and the box the form lives in.\r
\r
const PI = 3.14159265359;\r
/** half the side of the cube that holds the form */\r
const DOM = 1.45;\r
const GROUND = -1.0;\r
\r
struct Frame {\r
  viewProj: mat4x4f,\r
  invViewProj: mat4x4f,\r
  eye: vec4f,      // xyz, w seconds\r
  sun: vec4f,      // xyz towards the sun, w pixels per unit at distance 1\r
  sunColor: vec4f, // rgb, w shoots in use\r
  skyTop: vec4f,   // rgb, w focus distance\r
  skyLow: vec4f,   // rgb, w aperture\r
  size: vec4f,     // w, h, 1/w, 1/h\r
  light: vec4f,    // the sun in screen terms: x right, y down, z away from the camera. w how big the dew is\r
  leaf: vec4f,     // on top of each kind's own: x size, y width, z how open, w added curl\r
  tint: vec4f,     // x warmth, y saturation, z brightness, w how much sun comes through a leaf\r
};\r
\r
fn toVolume(p: vec3f) -> vec3f {\r
  return p / (2.0 * DOM) + 0.5;\r
}\r
\r
fn pcg3(v0: vec3u) -> vec3u {\r
  var v = v0 * 1664525u + 1013904223u;\r
  v.x += v.y * v.z;\r
  v.y += v.z * v.x;\r
  v.z += v.x * v.y;\r
  v ^= v >> vec3u(16u);\r
  v.x += v.y * v.z;\r
  v.y += v.z * v.x;\r
  v.z += v.x * v.y;\r
  return v;\r
}\r
\r
fn hash33(p: vec3f) -> vec3f {\r
  let q = pcg3(bitcast<vec3u>(vec3i(floor(p))));\r
  return vec3f(q) * (1.0 / 4294967295.0);\r
}\r
\r
fn hash1(n: u32) -> f32 {\r
  return f32(pcg3(vec3u(n, 7u, 13u)).x) * (1.0 / 4294967295.0);\r
}\r
\r
/** value noise, 0 to 1 */\r
fn noise(p: vec3f) -> f32 {\r
  let i = floor(p);\r
  let f = p - i;\r
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);\r
  let a = mix(mix(mix(hash33(i).x, hash33(i + vec3f(1, 0, 0)).x, u.x),\r
                  mix(hash33(i + vec3f(0, 1, 0)).x, hash33(i + vec3f(1, 1, 0)).x, u.x), u.y),\r
              mix(mix(hash33(i + vec3f(0, 0, 1)).x, hash33(i + vec3f(1, 0, 1)).x, u.x),\r
                  mix(hash33(i + vec3f(0, 1, 1)).x, hash33(i + vec3f(1, 1, 1)).x, u.x), u.y), u.z);\r
  return a;\r
}\r
\r
fn fbm(p0: vec3f, octaves: i32) -> f32 {\r
  var p = p0;\r
  var sum = 0.0;\r
  var amp = 0.5;\r
  var norm = 0.0;\r
  for (var i = 0; i < octaves; i++) {\r
    sum += amp * noise(p);\r
    norm += amp;\r
    amp *= 0.5;\r
    p = p * 2.03 + vec3f(17.1, 3.7, 9.2);\r
  }\r
  return sum / norm;\r
}\r
\r
struct Cell {\r
  /** distance to the nearest point, in cells */\r
  d: f32,\r
  /** distance to the second nearest */\r
  d2: f32,\r
  /** from here to the nearest point */\r
  to: vec3f,\r
  /** a number that belongs to the nearest cell */\r
  id: f32,\r
};\r
\r
fn worley(p: vec3f) -> Cell {\r
  let base = floor(p);\r
  var c = Cell(9.0, 9.0, vec3f(0.0), 0.0);\r
  for (var z = -1; z <= 1; z++) {\r
    for (var y = -1; y <= 1; y++) {\r
      for (var x = -1; x <= 1; x++) {\r
        let cell = base + vec3f(f32(x), f32(y), f32(z));\r
        let h = hash33(cell);\r
        let to = cell + h - p;\r
        let d = length(to);\r
        if (d < c.d) {\r
          c.d2 = c.d;\r
          c.d = d;\r
          c.to = to;\r
          c.id = hash33(cell + 31.0).y;\r
        } else if (d < c.d2) {\r
          c.d2 = d;\r
        }\r
      }\r
    }\r
  }\r
  return c;\r
}\r
\r
/** where a ray enters the box that holds the form */\r
fn enterBox(p: vec3f, d: vec3f) -> f32 {\r
  let inv = 1.0 / d;\r
  let a = (vec3f(-DOM) - p) * inv;\r
  let b = (vec3f(DOM) - p) * inv;\r
  let near = min(a, b);\r
  return max(max(near.x, near.y), near.z);\r
}\r
\r
/** what the air looks like in a direction: a dark wood with light caught high in the canopy */\r
fn sky(dir: vec3f, frame: Frame) -> vec3f {\r
  let up = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);\r
  return mix(frame.skyLow.rgb, frame.skyTop.rgb, up * up);\r
}\r
\r
/**\r
 * A fragment's two outputs. A scene of separate things measures depth from each thing's own middle,\r
 * so depths can only be compared within one thing, and \`layer\` says which one this is: 1 and up, and\r
 * 0 for nothing at all. A number and not a distance, as a stone can be drawn at two distances at once.\r
 */\r
struct Picture {\r
  @location(0) color: vec4f,\r
  @location(1) layer: f32,\r
};\r
`,pt=1.45,ti=s=>()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function ni(s,e){const t=2*pt/e,n=(h,d,f)=>s[(f*e+d)*e+h],r=[1,e,e*e],i=new Int32Array(e*e*e).fill(-1),o=[],l=[],c=[],a=new Float32Array(8),u=t*2.5;for(let h=0;h<e-1;h++)for(let d=0;d<e-1;d++)for(let f=0;f<e-1;f++){const p=(h*e+d)*e+f;if(Math.abs(s[p])>u)continue;let w=0;for(let F=0;F<8;F++){const U=s[p+(F&1)+(F>>1&1)*e+(F>>2)*e*e];a[F]=U,U<0&&(w|=1<<F)}if(w===0||w===255)continue;let v=0,g=0,_=0,z=0;for(let F=0;F<8;F++)for(let U=0;U<3;U++){const V=1<<U;if(F&V)continue;const I=a[F],N=a[F|V];if(I<0==N<0)continue;const X=I/(I-N);v+=(F&1)+(U===0?X:0),g+=(F>>1&1)+(U===1?X:0),_+=(F>>2)+(U===2?X:0),z++}const E=f+v/z,C=d+g/z,T=h+_/z;i[p]=o.length/3,o.push((E+.5)*t-pt,(C+.5)*t-pt,(T+.5)*t-pt);const A=n(Math.min(f+2,e-1),d,h)-n(Math.max(f-1,0),d,h),B=n(f,Math.min(d+2,e-1),h)-n(f,Math.max(d-1,0),h),x=n(f,d,Math.min(h+2,e-1))-n(f,d,Math.max(h-1,0)),$=Math.hypot(A,B,x)||1;l.push(A/$,B/$,x/$);const H=[f,d,h];for(let F=0;F<3;F++){const U=w&1;if(U===(w>>(1<<F)&1))continue;const V=(F+1)%3,I=(F+2)%3;if(H[V]===0||H[I]===0)continue;const N=i[p],X=i[p-r[V]],J=i[p-r[I]],W=i[p-r[V]-r[I]];X<0||J<0||W<0||(U?c.push(N,X,W,N,W,J):c.push(N,W,X,N,J,W))}}return{positions:new Float32Array(o),normals:new Float32Array(l),indices:new Uint32Array(c)}}function ri({positions:s,normals:e,indices:t},n,r,i=!1){const o=ti(5),l=[];let c=0;for(let d=0;d<t.length;d+=3){const f=t[d]*3,p=t[d+1]*3,w=t[d+2]*3,v=s[p]-s[f],g=s[p+1]-s[f+1],_=s[p+2]-s[f+2],z=s[w]-s[f],E=s[w+1]-s[f+1],C=s[w+2]-s[f+2],T=.5*Math.hypot(g*C-_*E,_*z-v*C,v*E-g*z);for(c+=T*n*(i?o()*2:1);c>=1;){c-=1;let A=o(),B=o();A+B>1&&(A=1-A,B=1-B);const x=1-A-B,$=x*s[f]+A*s[p]+B*s[w],H=x*s[f+2]+A*s[p+2]+B*s[w+2];if(Math.hypot($,H)>r)continue;l.push($,x*s[f+1]+A*s[p+1]+B*s[w+1],H,0);const F=x*e[f]+A*e[p]+B*e[w],U=x*e[f+1]+A*e[p+1]+B*e[w+1],V=x*e[f+2]+A*e[p+2]+B*e[w+2],I=Math.hypot(F,U,V)||1;l.push(F/I,U/I,V/I,0)}}const a=new Float32Array(l),u=a.length/8,h=new Float32Array(8);for(let d=u-1;d>0;d--){const f=Math.floor(o()*(d+1));h.set(a.subarray(d*8,d*8+8)),a.copyWithin(d*8,f*8,f*8+8),a.set(h,f*8)}return{roots:a,count:u}}function si(){const s=[],e=[],t=(n,r,i,o)=>{const l=s.length/4;for(let c=0;c<=n;c++){const a=c/n;for(let u=0;u<r;u++)s.push(a,u/r*Math.PI*2,i(a),o)}for(let c=0;c<n;c++)for(let a=0;a<r;a++){const u=l+c*r+a,h=l+c*r+(a+1)%r;e.push(u,h,u+r,h,h+r,u+r)}};return t(5,3,()=>1,0),t(6,7,n=>Math.pow(Math.sin(Math.PI*Math.pow(n,.8)),.6)*(1-.25*n)+.02,1),{vertices:new Float32Array(s),indices:new Uint32Array(e)}}function Yn(s=7,e=10){const t=[],n=[];for(let r=0;r<=s;r++){const i=r/s*Math.PI;for(let o=0;o<e;o++){const l=o/e*Math.PI*2;t.push(Math.sin(i)*Math.cos(l),Math.cos(i),Math.sin(i)*Math.sin(l),0)}}for(let r=0;r<s;r++)for(let i=0;i<e;i++){const o=r*e+i,l=r*e+(i+1)%e;n.push(o,l,o+e,l,l+e,o+e)}return{vertices:new Float32Array(t),indices:new Uint32Array(n)}}const ii={1:[[.36,1]],2:[[.3,1],[.66,.62]],4:[[.14,.62],[.34,1],[.58,.86],[.8,.46]]};function Xn({leaves:s,rows:e,widen:t,stem:n}){const r=[],i=[];for(let o=0;o<s;o++){const l=.1+.9*Math.pow((o+.5)/s,.85),c=o*2.399963,a=r.length/4;r.push(l,c,0,0);const u=ii[e];for(const[f,p]of u)r.push(l,c,f,-p*t),r.push(l,c,f,p*t);r.push(l,c,1,0);const h=f=>a+1+f*2,d=h(u.length);i.push(a,h(0),h(0)+1);for(let f=0;f+1<u.length;f++)i.push(h(f),h(f+1),h(f)+1,h(f)+1,h(f+1),h(f+1)+1);i.push(h(u.length-1),d,h(u.length-1)+1)}return{vertices:new Float32Array(r),indices:new Uint32Array(i)}}const Wn=`// One shoot: a stem curving from its root to where it leans, with leaves wound up it at the golden\r
// angle. The mesh only says which leaf and where along it; everything else is worked out here.\r
\r
struct Level {\r
  base: u32,\r
};\r
\r
@group(0) @binding(0) var<uniform> frame: Frame;\r
@group(0) @binding(1) var<storage, read> shoots: array<Shoot>;\r
@group(0) @binding(2) var<storage, read> list: array<u32>;\r
@group(0) @binding(3) var<storage, read> grown: array<vec2f>; // the shoot, its fruit\r
@group(1) @binding(0) var<uniform> level: Level;\r
\r
/** the alpha channel: distance from the plane of focus, or from a stone's middle if the scene asks */\r
fn depthOf(world: vec3f, base: f32) -> f32 {\r
  return length(frame.eye.xyz - world) - select(frame.skyTop.w, base, LOCAL_DEPTH);\r
}\r
\r
/**\r
 * A young shoot starts at a fifth of its height with half-sized leaves, so that it reads as a shoot. In\r
 * a scene where moss dies that would leave it there and then blink it out, so below SHRINK of its\r
 * life everything about it goes on down to nothing.\r
 */\r
fn vanish(g: f32) -> f32 {\r
  if (SHRINK == 0.0) { return 1.0; }\r
  return smoothstep(0.0, max(SHRINK, 0.01), g);\r
}\r
\r
fn stature(g: f32) -> f32 {\r
  return (0.2 + 0.8 * g) * vanish(g);\r
}\r
\r
/** how much of its full height a shoot's tip is at, for what sits on it */\r
fn tipAt(g: f32) -> f32 {\r
  return select(1.0, stature(g), SHRINK > 0.0);\r
}\r
\r
struct Kind {\r
  size: f32,   // leaf length, the same whatever height the shoot reaches\r
  width: f32,  // leaf width against its length\r
  open: f32,   // radians from the stem, at the bottom\r
  closed: f32, // and at the tip\r
  curl: f32,   // how far leaves bend back\r
};\r
\r
fn kindOf(k: f32) -> Kind {\r
  if (k >= 2.0) {\r
    return Kind(0.012 * LEAF, 0.36, 1.0, 0.55, -0.1);\r
  }\r
  if (k >= 1.0) {\r
    return Kind(0.02 * LEAF, 0.13, 1.1, 0.45, 0.3);\r
  }\r
  return Kind(0.0165 * LEAF, 0.27, 0.9, 0.3, 0.24);\r
}\r
\r
struct Out {\r
  @builtin(position) clip: vec4f,\r
  @location(0) world: vec3f,\r
  @location(1) normal: vec3f,\r
  @location(2) up: vec3f,\r
  @location(3) along: vec4f, // up the stem, along the leaf, across the leaf, kind\r
  @location(4) tone: vec4f,  // seed, sun, openness, age\r
  @location(5) leaf: f32,    // a number for this leaf alone\r
  @location(6) base: f32,    // what depth is measured from, for a scene that wants it local\r
  @location(7) @interpolate(flat) layer: f32,\r
};\r
\r
@vertex\r
fn vs(@location(0) a: vec4f, @builtin(instance_index) instance: u32) -> Out {\r
  let id = list[level.base + instance];\r
  let s = shoots[id];\r
  let g = grown[id].x;\r
  let seed = s.look.x;\r
  let kindNo = floor(s.look.y % 4.0);\r
  var kind = kindOf(kindNo);\r
  kind.size *= frame.leaf.x;\r
  kind.width *= frame.leaf.y;\r
  kind.open *= frame.leaf.z;\r
  kind.closed *= frame.leaf.z;\r
  kind.curl += frame.leaf.w;\r
\r
  let t = a.x;\r
  let phi = a.y + seed * 40.0;\r
  let v = a.z;\r
  let u = a.w;\r
\r
  let full = s.root.w;\r
  let h = full * stature(g);\r
\r
  let p0 = s.root.xyz;\r
  let p1 = p0 + s.up.xyz * h * 0.55;\r
  let p2 = p1 + s.lean.xyz * h * 0.6;\r
  // leaves crowd the top of the shoot; what is below is bare stem in the dark\r
  let crown = min(0.95, kind.size * CROWN / h);\r
  let onStem = select(1.0 - (1.0 - t) * crown, t, v < 0.0);\r
  let stem = mix(mix(p0, p1, onStem), mix(p1, p2, onStem), onStem);\r
  let tangent = normalize(mix(p1 - p0, p2 - p1, onStem));\r
\r
  let ref1 = select(vec3f(1, 0, 0), vec3f(0, 0, 1), abs(tangent.x) > 0.7);\r
  let b1 = normalize(cross(tangent, ref1));\r
  let b2 = cross(tangent, b1);\r
\r
  var pos: vec3f;\r
  var normal: vec3f;\r
  if (v < 0.0) {\r
    // the stem, a thin strip\r
    let side = normalize(cross(tangent, frame.eye.xyz - stem));\r
    pos = stem + side * u * 0.0011 * LEAF;\r
    normal = normalize(cross(side, tangent));\r
  } else {\r
    let r = cos(phi) * b1 + sin(phi) * b2;\r
    let side = normalize(cross(tangent, r));\r
\r
    // leaves are longest a little above the middle, and the youngest at the tip are still folded\r
    let profile = 0.5 + 0.5 * sin(PI * pow(t, 0.75) * 0.92);\r
    let len = kind.size * profile * (0.5 + 0.5 * g) * (0.85 + 0.3 * seed) * vanish(g);\r
    let open = mix(kind.open, kind.closed, t * t) * (0.45 + 0.55 * g);\r
\r
    let d = tangent * cos(open) + r * sin(open);\r
    let out = r * cos(open) - tangent * sin(open);\r
    let curl = kind.curl + (seed - 0.5) * 0.3;\r
\r
    // along the leaf it arcs outward; across it, it is creased down the middle\r
    let w = u * len * kind.width;\r
    let crease = abs(u) * len * kind.width * 0.4;\r
    pos = stem + (d * v + out * curl * v * v) * len + side * w + out * -crease;\r
\r
    let slope = normalize(d + out * (curl * 2.0 * v));\r
    let face = normalize(cross(side, slope));\r
    normal = normalize(face + side * sign(u) * 0.45 * min(abs(u) * 3.0, 1.0));\r
  }\r
\r
  var o: Out;\r
  o.clip = frame.viewProj * vec4f(pos, 1.0);\r
  o.world = pos;\r
  o.normal = normal;\r
  o.up = normalize(s.up.xyz + s.lean.xyz);\r
  o.along = vec4f(t, max(v, 0.0), u, kindNo);\r
  o.tone = vec4f(seed, s.lean.w, s.look.z, g);\r
  o.leaf = fract(a.y * 0.731 + seed * 9.1);\r
  o.base = s.up.w;\r
  o.layer = s.look.w;\r
  return o;\r
}\r
\r
fn palette(kind: f32, seed: f32) -> vec3f {\r
  if (kind >= 2.0) {\r
    return mix(vec3f(0.16, 0.15, 0.045), vec3f(0.22, 0.185, 0.05), seed);\r
  }\r
  if (kind >= 1.0) {\r
    return mix(vec3f(0.038, 0.072, 0.024), vec3f(0.07, 0.11, 0.032), seed);\r
  }\r
  return mix(vec3f(0.085, 0.125, 0.03), vec3f(0.15, 0.18, 0.04), seed);\r
}\r
\r
@fragment\r
fn fs(i: Out, @builtin(front_facing) front: bool) -> Picture {\r
  let view = normalize(frame.eye.xyz - i.world);\r
  var n = normalize(i.normal);\r
  if (!front) { n = -n; }\r
  let sun = frame.sun.xyz;\r
\r
  let t = i.along.x;\r
  let v = i.along.y;\r
  let seed = i.tone.x;\r
  let reach = i.tone.y;\r
  let open = i.tone.z;\r
  let age = i.tone.w;\r
\r
  // light dies quickly going down into the mat: the top of a shoot is nearly all you see\r
  let depth = smoothstep(0.0, 0.9, t * 0.85 + v * 0.15);\r
  let occl = mix(0.04, 1.0, depth * depth) * open;\r
\r
  var albedo = palette(i.along.w, seed);\r
  albedo *= 1.0 + (fract(seed * 13.7) - 0.5) * 0.7 * VARY;\r
  // no two leaves agree: some are younger, some drier, some turned a little away\r
  albedo *= 1.0 + (i.leaf - 0.5) * 0.56 * VARY;\r
  albedo = mix(albedo, albedo * vec3f(1.2, 1.02, 0.7), smoothstep(0.7, 1.0, i.leaf) * 0.7);\r
  let tips = smoothstep(0.6, 1.0, t);\r
  albedo = mix(albedo, albedo * vec3f(1.4, 1.35, 0.95), tips * 0.5);\r
  // old leaves low down go brown\r
  let brown = vec3f(0.06, 0.042, 0.02);\r
  albedo = mix(brown, albedo, smoothstep(0.05, 0.55, t));\r
  // the midrib\r
  albedo *= 0.8 + 0.2 * smoothstep(0.0, 0.25, abs(i.along.z));\r
  // young growth is pale\r
  albedo = mix(albedo * vec3f(1.3, 1.3, 0.85), albedo, age);\r
\r
  // the scene's grade on all of that\r
  let tint = frame.tint;\r
  albedo = mix(vec3f(dot(albedo, vec3f(0.3, 0.6, 0.1))), albedo, tint.y) * tint.z * vec3f(1.0 + tint.x, 1.0, 1.0 - tint.x);\r
\r
  let mound = normalize(i.up);\r
  let nl = dot(normalize(mix(n, mound, 0.4)), sun);\r
  let wrap = clamp((nl + 0.3) / 1.3, 0.0, 1.0);\r
  let lit = reach * mix(0.1, 1.0, depth) * mix(0.45, 1.0, open);\r
\r
  // sun through the blade: leaves are one cell thick, so a lit one glows on its far side\r
  let through = clamp(-dot(n, sun), 0.0, 1.0) * (0.45 + 0.55 * pow(clamp(dot(-view, sun), 0.0, 1.0), 3.0));\r
  let glow = vec3f(0.75, 0.9, 0.16) * albedo * 2.0 * tint.w;\r
\r
  let hemi = sky(normalize(n + mound), frame);\r
  var color = albedo * hemi * occl * 1.6;\r
  color += albedo * frame.sunColor.rgb * wrap * lit;\r
  color += glow * frame.sunColor.rgb * through * lit * 0.8;\r
\r
  // a waxy shine, with a broad sheen off the sky at a glancing angle\r
  let hv = normalize(sun + view);\r
  let spec = pow(clamp(dot(n, hv), 0.0, 1.0), 60.0) * 0.55;\r
  color += frame.sunColor.rgb * spec * lit;\r
  let glance = pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 4.0);\r
  color += sky(reflect(-view, n), frame) * glance * 0.35 * occl;\r
\r
  return Picture(vec4f(color, depthOf(i.world, i.base)), i.layer);\r
}\r
\r
// ---- sporophytes: a wire of a stalk, a nodding capsule ----\r
\r
struct Fruit {\r
  @builtin(position) clip: vec4f,\r
  @location(0) world: vec3f,\r
  @location(1) normal: vec3f,\r
  @location(2) part: vec3f, // along, is capsule, reach\r
  @location(3) base: f32,\r
  @location(4) @interpolate(flat) layer: f32,\r
};\r
\r
@vertex\r
fn fruitVs(@location(0) a: vec4f, @builtin(instance_index) instance: u32) -> Fruit {\r
  let id = list[level.base + instance];\r
  let s = shoots[id];\r
  let rise = grown[id].y;\r
  let seed = s.look.x;\r
  let t = a.x;\r
  let phi = a.y;\r
  let radius = a.z;\r
  let capsule = a.w;\r
\r
  let full = s.root.w * tipAt(grown[id].x);\r
  let tip = s.root.xyz + s.up.xyz * full * 0.75 + s.lean.xyz * full * 0.3;\r
  let dir = normalize(s.up.xyz * 0.9 + s.lean.xyz * 0.35 + vec3f(0.0, 0.3, 0.0));\r
  let tall = (0.04 + 0.045 * fract(seed * 7.1)) * LEAF * smoothstep(0.0, 0.8, rise);\r
  let sway = normalize(cross(dir, vec3f(0.31, 0.2, 0.93)) + vec3f(seed - 0.5, 0.0, 0.5 - fract(seed * 3.0))) * 0.2;\r
  let top = tip + (dir + sway * 0.5) * tall;\r
\r
  let dist = length(frame.eye.xyz - top);\r
  // a stalk is thinner than a pixel from here, and a thread that breaks up looks worse than a thick one\r
  let wire = max(0.0007 * LEAF, 0.42 * dist / frame.sun.w);\r
  var pos: vec3f;\r
  var normal: vec3f;\r
  if (capsule < 0.5) {\r
    let c = tip + (dir + sway * t * t) * tall * t;\r
    let tangent = normalize(dir + sway * 2.0 * t);\r
    let b1 = normalize(cross(tangent, vec3f(0.3, 0.9, 0.2)));\r
    let b2 = cross(tangent, b1);\r
    normal = cos(phi) * b1 + sin(phi) * b2;\r
    pos = c + normal * wire;\r
  } else {\r
    // capsules swell last and nod over at the top of the stalk\r
    let swell = smoothstep(0.45, 1.0, rise);\r
    let axis = normalize(dir * 0.55 + sway * 3.0 - vec3f(0.0, 0.25, 0.0));\r
    let b1 = normalize(cross(axis, vec3f(0.3, 0.9, 0.2)));\r
    let b2 = cross(axis, b1);\r
    let ring = cos(phi) * b1 + sin(phi) * b2;\r
    let size = (0.009 + 0.006 * fract(seed * 11.0)) * swell * LEAF;\r
    pos = top + axis * t * size * 1.9 + ring * radius * size * 0.55;\r
    normal = normalize(ring + axis * (0.5 - t));\r
  }\r
\r
  var o: Fruit;\r
  o.clip = frame.viewProj * vec4f(pos, 1.0);\r
  o.world = pos;\r
  o.normal = normal;\r
  o.part = vec3f(t, capsule, s.lean.w);\r
  o.base = s.up.w;\r
  o.layer = s.look.w;\r
  return o;\r
}\r
\r
@fragment\r
fn fruitFs(i: Fruit, @builtin(front_facing) front: bool) -> Picture {\r
  let view = normalize(frame.eye.xyz - i.world);\r
  var n = normalize(i.normal);\r
  if (!front) { n = -n; }\r
  let sun = frame.sun.xyz;\r
  let t = i.part.x;\r
  var albedo = mix(vec3f(0.1, 0.03, 0.014), vec3f(0.16, 0.06, 0.02), t);\r
  if (i.part.y > 0.5) {\r
    albedo = mix(vec3f(0.12, 0.115, 0.04), vec3f(0.16, 0.066, 0.024), smoothstep(0.1, 0.9, t));\r
  }\r
  let wrap = clamp((dot(n, sun) + 0.4) / 1.4, 0.0, 1.0);\r
  let rim = pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 3.0) * clamp(-dot(view, sun) + 0.4, 0.0, 1.0);\r
  var color = albedo * sky(n, frame) * 1.3 + albedo * frame.sunColor.rgb * wrap * i.part.z;\r
  color += frame.sunColor.rgb * albedo * rim * 1.2 * i.part.z;\r
  let hv = normalize(sun + view);\r
  color += frame.sunColor.rgb * pow(clamp(dot(n, hv), 0.0, 1.0), 50.0) * 0.5 * i.part.z;\r
  return Picture(vec4f(color, depthOf(i.world, i.base)), i.layer);\r
}\r
\r
// ---- dew: a bead on the crown of a shoot, with the world upside down inside it ----\r
\r
struct Drop {\r
  @builtin(position) clip: vec4f,\r
  @location(0) world: vec3f,\r
  @location(1) normal: vec3f,\r
  @location(2) reach: f32,\r
  @location(3) base: f32,\r
  @location(4) @interpolate(flat) layer: f32,\r
};\r
\r
@vertex\r
fn dropVs(@location(0) a: vec4f, @builtin(instance_index) instance: u32) -> Drop {\r
  let id = list[level.base + instance];\r
  let s = shoots[id];\r
  let seed = s.look.x;\r
  let g = grown[id].x;\r
  let full = s.root.w * tipAt(g);\r
  let tip = s.root.xyz + s.up.xyz * full * 0.55 + s.lean.xyz * full * 0.62;\r
  // a bead only shows on moss that is thriving: where that can end, it dries up rather than going out\r
  let dries = select(1.0, smoothstep(0.8, 0.95, g), SHRINK > 0.0);\r
  let size = (0.0022 + 0.0065 * pow(fract(seed * 91.7), 3.0)) * frame.light.w * LEAF * dries;\r
  // water sags a little under its own weight\r
  let squash = vec3f(1.0, 0.86, 1.0);\r
  let pos = tip + a.xyz * squash * size;\r
  var o: Drop;\r
  o.clip = frame.viewProj * vec4f(pos, 1.0);\r
  o.world = pos;\r
  o.normal = a.xyz;\r
  o.reach = s.lean.w;\r
  o.base = s.up.w;\r
  o.layer = s.look.w;\r
  return o;\r
}\r
\r
@fragment\r
fn dropFs(i: Drop) -> Picture {\r
  let view = normalize(frame.eye.xyz - i.world);\r
  let n = normalize(i.normal);\r
  let sun = frame.sun.xyz;\r
  let inside = refract(-view, n, 0.75);\r
  // a drop is a lens: the sky lands in its lower half, and the moss in its upper\r
  let lensed = mix(vec3f(0.05, 0.08, 0.02), vec3f(0.42, 0.52, 0.26), smoothstep(-0.3, -0.85, inside.y));\r
  let fresnel = 0.02 + 0.98 * pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 5.0);\r
  let mirror = reflect(-view, n);\r
  var color = mix(lensed, sky(mirror, frame) * 0.7, fresnel);\r
  // the sun, small and hot enough to open into a disc when the lens throws it out of focus\r
  color += frame.sunColor.rgb * (pow(clamp(dot(mirror, sun), 0.0, 1.0), 900.0) * 42.0 + pow(clamp(dot(mirror, sun), 0.0, 1.0), 60.0) * 0.5) * i.reach;\r
  // and the same sun gathered on the far side of the bead\r
  color += vec3f(0.9, 0.95, 0.5) * frame.sunColor.rgb * pow(clamp(dot(inside, sun), 0.0, 1.0), 30.0) * 1.1 * i.reach;\r
  return Picture(vec4f(color, depthOf(i.world, i.base)), i.layer);\r
}\r
`,oi=`// A macro lens: everything is drawn sharp, then blurred by how far it lies from the focus.\r
\r
@group(0) @binding(0) var<uniform> frame: Frame;\r
@group(0) @binding(1) var scene: texture_2d<f32>;\r
@group(0) @binding(2) var clampLinear: sampler;\r
\r
struct Screen {\r
  @builtin(position) clip: vec4f,\r
  @location(0) uv: vec2f,\r
};\r
\r
@vertex\r
fn vs(@builtin(vertex_index) i: u32) -> Screen {\r
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u));\r
  var o: Screen;\r
  o.clip = vec4f(c * 2.0 - 1.0, 0.0, 1.0);\r
  o.uv = vec2f(c.x, 1.0 - c.y);\r
  return o;\r
}\r
\r
/** the alpha channel holds distance from the plane of focus: half floats are finest near zero, where sharpness gets decided */\r
fn blurOf(offset: f32, widest: f32) -> f32 {\r
  let focus = frame.skyTop.w;\r
  let aperture = frame.skyLow.w;\r
  return clamp(abs(offset) / (offset + focus) * aperture * frame.size.y, 0.0, widest);\r
}\r
\r
// Troy Sobotka's AgX, fitted by Benjamin Wrensch\r
fn agxContrast(x: vec3f) -> vec3f {\r
  let x2 = x * x;\r
  let x4 = x2 * x2;\r
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;\r
}\r
\r
fn agx(c: vec3f) -> vec3f {\r
  let inMat = mat3x3f(0.842479062253094, 0.0423282422610123, 0.0423756549057051,\r
                      0.0784335999999992, 0.878468636469772, 0.0784336,\r
                      0.0792237451477643, 0.0791661274605434, 0.879142973793104);\r
  let outMat = mat3x3f(1.19687900512017, -0.0528968517574562, -0.0529716355144438,\r
                       -0.0980208811401368, 1.15190312990417, -0.0980434501171241,\r
                       -0.0990297440797205, -0.0989611768448433, 1.15107367264116);\r
  var v = inMat * max(c, vec3f(1e-10));\r
  v = clamp(log2(v), vec3f(-12.47393), vec3f(4.026069));\r
  v = (v + 12.47393) / 16.5;\r
  v = agxContrast(v);\r
  // punch: a little more contrast and colour than the base look\r
  let luma = dot(v, vec3f(0.2126, 0.7152, 0.0722));\r
  v = pow(v, vec3f(1.22));\r
  v = luma + 1.1 * (v - luma);\r
  v = outMat * v;\r
  return clamp(v, vec3f(0.0), vec3f(1.0));\r
}\r
\r
@fragment\r
fn fs(i: Screen) -> @location(0) vec4f {\r
  let texel = frame.size.zw;\r
  let center = textureSampleLevel(scene, clampLinear, i.uv, 0.0);\r
  let widest = frame.size.y * 0.028;\r
  let radius0 = blurOf(center.a, widest);\r
\r
  var sum = center.rgb;\r
  var seen = 1.0;\r
  var radius = 0.75;\r
  var angle = fract(sin(dot(i.clip.xy, vec2f(12.9898, 78.233))) * 43758.5453) * 6.28;\r
  // a spiral that widens as it goes, in the spirit of Dennis Gustafsson's one pass bokeh\r
  // a sharp pixel only looks a little way around: it misses a very blurred leaf drifting across it\r
  // from far off, which nobody will notice, and it is most of the screen and all of the backdrop\r
  let look = min(widest, max(radius0 * 1.6, frame.size.y * 0.004));\r
  for (var k = 0; k < 80; k++) {\r
    if (radius > look) { break; }\r
    angle += 2.39996;\r
    let at = i.uv + vec2f(cos(angle), sin(angle)) * radius * texel;\r
    let s = textureSampleLevel(scene, clampLinear, at, 0.0);\r
    var size = blurOf(s.a, widest);\r
    // what is behind the pixel can't bleed over it\r
    if (s.a > center.a) { size = min(size, radius0 * 2.0); }\r
    let m = smoothstep(radius - 0.5, radius + 0.5, size);\r
    sum += mix(sum / seen, s.rgb, m);\r
    seen += 1.0;\r
    radius += 1.1 * 1.0 / radius * max(1.0, widest / 18.0) + 0.1;\r
  }\r
  var color = sum / seen;\r
\r
  let c = i.uv - 0.5;\r
  let vignette = 1.0 - dot(c, c) * 0.9;\r
  color *= vignette * vignette;\r
\r
  var out = agx(color * 1.55);\r
  // a trace of grain, so the darks aren't plastic\r
  let grain = fract(sin(dot(i.clip.xy + frame.eye.w, vec2f(91.17, 47.31))) * 24634.63) - 0.5;\r
  out += grain * 0.012;\r
  return vec4f(out, 1.0);\r
}\r
`,ai=`// Moss is mostly leaves shading other leaves, far too small for the distance field to know about.\r
// This looks at the finished picture instead: how buried each pixel is among its neighbours, and\r
// whether something stands between it and the sun.\r
\r
@group(0) @binding(0) var<uniform> frame: Frame;\r
@group(0) @binding(1) var scene: texture_2d<f32>;\r
\r
struct Screen {\r
  @builtin(position) clip: vec4f,\r
};\r
\r
@vertex\r
fn vs(@builtin(vertex_index) i: u32) -> Screen {\r
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u));\r
  var o: Screen;\r
  o.clip = vec4f(c * 2.0 - 1.0, 0.0, 1.0);\r
  return o;\r
}\r
\r
fn pixel(at: vec2f) -> vec2i {\r
  return clamp(vec2i(at), vec2i(0), vec2i(frame.size.xy) - 1);\r
}\r
\r
fn tap(at: vec2f) -> f32 {\r
  return textureLoad(scene, pixel(at), 0).a;\r
}\r
\r
/** the thing a pixel shows. One on an edge holds an average of two, so it goes with the nearer neighbour */\r
fn layerHere(at: vec2f) -> f32 {\r
  let here = layerAt(pixel(at));\r
  var best = here;\r
  var gap = 1e9;\r
  var around = array(vec2f(-1.0, 0.0), vec2f(1.0, 0.0), vec2f(0.0, -1.0), vec2f(0.0, 1.0));\r
  for (var k = 0; k < 4; k++) {\r
    let other = layerAt(pixel(at + around[k]));\r
    if (other > 0.0 && abs(other - here) < gap) {\r
      gap = abs(other - here);\r
      best = other;\r
    }\r
  }\r
  return best;\r
}\r
\r
/** depths only compare within one thing: across two, a difference between them means nothing */\r
fn sameThing(at: vec2f, layer: f32) -> bool {\r
  return abs(layerAt(pixel(at)) - layer) < 0.25;\r
}\r
\r
@fragment\r
fn fs(i: Screen) -> @location(0) vec4f {\r
  let center = textureLoad(scene, vec2i(i.clip.xy), 0);\r
  // the backdrop reports exactly zero, and has nothing to shade\r
  if (center.a == 0.0) { return center; }\r
\r
  let px = frame.sun.w / (center.a + frame.skyTop.w); // pixels per unit, this far from the camera\r
  let spin = fract(sin(dot(i.clip.xy, vec2f(12.9898, 78.233))) * 43758.5453);\r
  let layer = layerHere(i.clip.xy);\r
\r
  // buried: taps in opposite pairs, so a slanted surface cancels out and only a real hollow is left\r
  let reach = 0.03 * SHADE;\r
  var buried = 0.0;\r
  for (var k = 0; k < 6; k++) {\r
    let a = (f32(k) + spin) * 2.39996;\r
    let r = (0.15 + 0.85 * sqrt((f32(k) + 0.5) / 6.0)) * reach;\r
    let step = vec2f(cos(a), sin(a)) * max(r * px, 1.0);\r
    // a pair only cancels a slope if both of it count, so it goes as a pair\r
    if (!sameThing(i.clip.xy + step, layer) || !sameThing(i.clip.xy - step, layer)) { continue; }\r
    let one = center.a - tap(i.clip.xy + step);\r
    let two = center.a - tap(i.clip.xy - step);\r
    // a neighbour far nearer than this is something else passing in front\r
    let near = (1.0 - smoothstep(reach * 1.5, reach * 3.0, max(one, two)));\r
    buried += clamp((one + two) / (reach * 0.5), 0.0, 1.0) * near;\r
  }\r
  buried /= 6.0;\r
\r
  // shadowed: walk towards the sun, and see if the picture ever gets in front of the walk\r
  let light = frame.light.xyz;\r
  var shadow = 0.0;\r
  for (var k = 0; k < 9; k++) {\r
    let s = (f32(k) + spin + 0.4) / 9.0;\r
    let along = (s * s * 0.07 + 0.003) * SHADE;\r
    let at = i.clip.xy + light.xy * along * px;\r
    if (!sameThing(at, layer)) { continue; }\r
    let height = center.a + light.z * along;\r
    let gap = height - tap(at);\r
    shadow = max(shadow, smoothstep(0.002 * SHADE, 0.009 * SHADE, gap) * (1.0 - smoothstep(0.05 * SHADE, 0.11 * SHADE, gap)));\r
  }\r
\r
  // ground running off to the horizon changes depth so fast from pixel to pixel that it looks like\r
  // occlusion, and there is no leaf-sized detail out there to shade anyway\r
  let close = 1.0 - smoothstep(2.0, 4.0, center.a);\r
  let ambient = 1.0 - 0.72 * smoothstep(0.02, 0.6, buried) * close;\r
  return vec4f(center.rgb * ambient * (1.0 - 0.55 * shadow * close), center.a);\r
}\r
`,He=`// The population, shared by plan.wgsl (once per form, what each shoot will be when grown), cull.wgsl\r
// (every frame, which are alive and in view) and moss.wgsl (drawing them).\r
\r
struct Shoot {\r
  root: vec4f, // xyz, w full height\r
  up: vec4f,   // xyz surface normal, w rank among its neighbours, 0 to 1\r
  lean: vec4f, // xyz where the tip points, w sun reaching it\r
  look: vec4f, // x seed, y species 0 to 2 plus 4 if it fruits, z openness, w moss level it waits for, or once live on a stone its layer\r
};\r
\r
// three kinds grow side by side. The choice mostly belongs to the cushion, so that borders run round\r
// domes, and a little to the tuft, so that near a border the kinds pick their way into each other\r
fn kindAt(p: vec3f, cushion: f32, tuft: f32) -> f32 {\r
  let a = (fbm(p * 1.9 + 40.0, 3) - 0.5) * 3.4 + (cushion - 0.5) * 0.9 + (tuft - 0.5) * 0.8;\r
  let b = (fbm(p * 2.6 + 90.0, 3) - 0.5) * 3.6 + (fract(cushion * 7.3) - 0.5) * 0.7 + (fract(tuft * 5.1) - 0.5) * 0.7;\r
  if (b > 0.42) { return 2.0; }\r
  return select(0.0, 1.0, a > 0.12);\r
}\r
`,li=`// The moss ball: long strands with nothing to remember. Each frame they are worked out whole, from\r
// where the ball is and how far behind it their tips have been left: see \`strands\` in index.ts.\r
\r
@group(0) @binding(0) var<uniform> frame: Frame;\r
@group(0) @binding(1) var<storage, read_write> draws: array<atomic<u32>>;\r
@group(0) @binding(2) var<storage, read_write> list: array<u32>;\r
@group(0) @binding(3) var<storage, read_write> live: array<Shoot>;\r
@group(0) @binding(4) var<storage, read_write> grown: array<vec2f>;\r
@group(0) @binding(5) var<uniform> scene: Scene;\r
\r
/** somewhere along the path that is always near the ball, for finding stones on the right lap */\r
const NEAR_BALL = 1.25;\r
\r
/** a strand goes round a stone, not through it */\r
fn clearOf(p: vec3f) -> vec3f {\r
  var q = p;\r
  for (var j = 0u; j < 9u; j++) {\r
    let c = stoneNear(j, NEAR_BALL);\r
    let d = boxDistance(q - c, vec3f(STONE), 0.14);\r
    if (d < 0.05) {\r
      let a = abs(q - c);\r
      let s = sign(q - c);\r
      let out = select(select(vec3f(0.0, 0.0, s.z), vec3f(0.0, s.y, 0.0), a.y >= a.z), vec3f(s.x, 0.0, 0.0), a.x >= a.y && a.x >= a.z);\r
      q += out * (0.05 - d);\r
    }\r
  }\r
  return q;\r
}\r
\r
/** a strand can lie flat against the ball, but not go into it */\r
fn offBall(dir: vec3f, n: vec3f, least: f32) -> vec3f {\r
  return normalize(dir + n * max(least - dot(dir, n), 0.0));\r
}\r
\r
@compute @workgroup_size(64)\r
fn ball(@builtin(global_invocation_id) gid: vec3u) {\r
  let count = arrayLength(&list) / 2u;\r
  let i = gid.x;\r
  if (i >= count) { return; }\r
  let hair = scene.hair[3]; // length, core, share of strands that grow\r
  if (hash1(i + 911u) > hair.z) { return; }\r
\r
  // evenly over a sphere, and only the side that shows, with a little over for what sticks out round it\r
  let y = 1.0 - 2.0 * (f32(i) + 0.5) / f32(count);\r
  let ring = sqrt(max(1.0 - y * y, 0.0));\r
  let around = f32(i) * 2.399963;\r
  let n = vec3f(cos(around) * ring, y, sin(around) * ring);\r
  if (dot(n, normalize(frame.eye.xyz - scene.ball.xyz)) < -0.3) { return; }\r
\r
  let seed = hash1(i);\r
  let seed2 = hash1(i + 7919u);\r
  let rank = hash1(i + 104729u);\r
\r
  // the strands of a clump lean in together, into locks, and it is the locks that show as it moves\r
  let c = worley(n * 2.3 + 4.0);\r
  let dome = 1.0 - smoothstep(0.15, 0.95, c.d);\r
  let height = hair.x * (0.55 + 0.45 * dome) * (0.8 + 0.4 * rank);\r
  // gold on a ball is a stripe, so it keeps to the odd strand rather than a whole clump\r
  let pick = fract(c.id * 5.7);\r
  let kind = select(select(0.0, 1.0, pick < scene.moss[3].y), 2.0, rank > 1.0 - scene.moss[3].x * 0.4);\r
\r
  // long strands are slow ones, and which of the three a strand follows varies a little anyway\r
  let slow = clamp(1.0 - height / hair.x + (seed2 - 0.5) * 0.7, 0.0, 1.0) * 2.0;\r
  let q = select(mix(scene.hair[1].xyz, scene.hair[2].xyz, slow - 1.0), mix(scene.hair[0].xyz, scene.hair[1].xyz, slow), slow < 1.0);\r
  let bend = q / hair.x;\r
\r
  var inward = c.to - n * dot(c.to, n);\r
  inward = inward * 0.55 + (hash33(vec3f(f32(i), 5.0, 2.0)) - 0.5) * 0.5;\r
  let squash = vec3f(scene.shape.y, scene.shape.x, scene.shape.y);\r
\r
  // near the root it hardly bends: the tip does nearly all the trailing\r
  let start = scene.ball.xyz + n * hair.y * squash;\r
  let knee = clearOf(start + offBall(n + bend * 0.3, n, 0.3) * height * 0.55);\r
  let tip = clearOf(knee + offBall(n + inward + bend * (0.7 + 0.5 * height / hair.x), n, 0.08) * height * 0.6);\r
  let up = normalize(knee - start);\r
  let lean = normalize(tip - knee);\r
\r
  let sun = frame.sun.xyz;\r
  let facing = smoothstep(-0.45, 0.5, dot(n, sun));\r
  let reach = facing * sunOn(start + n * height * 0.6, NEAR_BALL, sun, vec4f(scene.ball.xyz, -99.0));\r
  let open = (0.4 + 0.6 * pow(dome, 0.5)) * (0.5 + 0.5 * rank);\r
\r
  for (var side = 0u; side < 2u; side++) {\r
    let middle = scene.balls[side];\r
    let at = middle.xyz + n * hair.y * squash;\r
    let x = ((frame.viewProj * vec4f(at, 1.0)).x * 0.5 + 0.5) * frame.size.x;\r
    let past = (x - scene.line.x) * select(1.0, -1.0, side == 1u);\r
    if (past > (height * 1.3 + 0.12 * frame.leaf.x) * frame.sun.w / frame.skyTop.w + scene.line.y) { continue; }\r
\r
    let id = i + side * count;\r
    live[id] = Shoot(vec4f(at, height), vec4f(up, middle.w), vec4f(lean, reach), vec4f(seed, kind + seed2 * 0.999, open, BALL_LAYER));\r
    grown[id] = vec2f(1.0, 0.0);\r
    let slot = atomicAdd(&draws[side * 5u + 1u], 1u);\r
    list[side * count + slot] = id;\r
  }\r
}\r
`,ci=`// One old stone: a cube whose faces have bowed a little, with worn edges and chips out of them.\r
\r
struct Bake {\r
  n: u32,\r
  seed: f32,\r
};\r
\r
@group(0) @binding(0) var<uniform> bake: Bake;\r
@group(0) @binding(1) var<storage, read_write> sdf: array<f32>;\r
\r
fn block(p: vec3f, seed: f32) -> f32 {\r
  let bow = vec3f(fbm(p * 0.75 + seed, 2), fbm(p * 0.75 + seed + 7.0, 2), fbm(p * 0.75 + seed + 13.0, 2)) - 0.5;\r
  let q = p + bow * 0.2;\r
  let box = boxDistance(q, vec3f(STONE), 0.2);\r
\r
  // how much of an edge this is: the second largest coordinate is high only near one\r
  let a = abs(q);\r
  let middle = max(min(a.x, a.y), min(max(a.x, a.y), a.z));\r
  let edge = smoothstep(0.62, 0.96, middle);\r
  let chips = max(fbm(q * 2.6 + seed + 3.0, 3) - 0.5, 0.0) * 0.42 * edge;\r
\r
  let wear = fbm(q * 2.9 + seed, 3) - 0.5;\r
  let pits = fbm(q * 11.0 + seed + 9.0, 3) - 0.5;\r
  return box - wear * 0.05 - pits * 0.004 + chips;\r
}\r
\r
@compute @workgroup_size(4, 4, 4)\r
fn distance(@builtin(global_invocation_id) id: vec3u) {\r
  if (any(id >= vec3u(bake.n))) { return; }\r
  let p = (vec3f(id) + 0.5) / f32(bake.n) * 2.0 * DOM - DOM;\r
  sdf[(id.z * bake.n + id.y) * bake.n + id.x] = block(p, bake.seed);\r
}\r
`,hi=`// Every frame: which shoots are alive, and where. ../moss.wgsl draws from world space, so each live\r
// shoot is written out where it stands right now, once for each side of the line that it falls on.\r
\r
const SIDES = 2u;\r
const DEW = 2u;\r
const FRUIT = 4u;\r
\r
@group(0) @binding(0) var<uniform> frame: Frame;\r
@group(0) @binding(1) var<storage, read> shoots: array<Shoot>;\r
@group(0) @binding(2) var<storage, read> fates: array<vec4f>;\r
@group(0) @binding(3) var<storage, read_write> draws: array<atomic<u32>>; // moss by side, then dew by side\r
@group(0) @binding(4) var<storage, read_write> list: array<u32>;\r
@group(0) @binding(5) var<storage, read_write> live: array<Shoot>;\r
@group(0) @binding(6) var<storage, read_write> grown: array<vec2f>;\r
@group(0) @binding(7) var<uniform> scene: Scene;\r
\r
@compute @workgroup_size(128)\r
fn cull(@builtin(global_invocation_id) gid: vec3u) {\r
  let i = gid.x;\r
  let count = arrayLength(&shoots);\r
  if (i >= count) { return; }\r
  let fate = fates[i];\r
  let stone = u32(fate.z);\r
  let life = scene.lives[stone];\r
  // the page plants more shoots than it uses, and the panel says how many of them come up\r
  if (hash1(i + 555u) > scene.moss[1].w) { return; }\r
  let g = alive(life.y, fate.x, fate.y, scene.rise.x);\r
  if (g < 0.02) { return; }\r
\r
  let s = shoots[i];\r
  let real = onPath(life.x) + s.root.xyz + s.up.xyz * s.root.w;\r
  let reach = sunOn(real, life.x, frame.sun.xyz, scene.ball);\r
  // a stone going by close presses the moss flat, instead of the moss passing through it\r
  let pressed = mix(0.3, 1.0, smoothstep(0.0, 0.34, roomAt(real, life.x)));\r
\r
  // as far as any part of it gets from its root, in pixels. A shoot is drawn on both sides of the line\r
  // if it could cross it, or the line would cut it off: a leaf past its tip, or a spore stalk further\r
  let beyond = 0.12 * frame.leaf.x + select(0.0, 0.42, fate.w > 0.5);\r
  let spread = (s.root.w * pressed * 1.2 + beyond) * frame.sun.w / frame.skyTop.w + scene.line.y;\r
\r
  for (var side = 0u; side < SIDES; side++) {\r
    let middle = scene.stones[side * 9u + stone];\r
    let at = middle.xyz + s.root.xyz;\r
    let x = ((frame.viewProj * vec4f(at, 1.0)).x * 0.5 + 0.5) * frame.size.x;\r
    let past = (x - scene.line.x) * select(1.0, -1.0, side == 1u);\r
    if (past > spread) { continue; }\r
\r
    let id = i + side * count;\r
    // tips are left behind when a stone sets off, and swing past it when it stops\r
    let lean = normalize(s.lean.xyz + scene.sways[stone].xyz * scene.moss[3].z);\r
    live[id] = Shoot(vec4f(at, s.root.w * pressed), vec4f(s.up.xyz, middle.w), vec4f(lean, reach), vec4f(s.look.xyz, f32(stone + 1u)));\r
    // sporophytes rise from moss that has settled, and go with it\r
    let rise = smoothstep(0.9, 2.4, life.y) * smoothstep(0.1, 0.6, g);\r
    grown[id] = vec2f(g, rise);\r
    let slot = atomicAdd(&draws[side * 5u + 1u], 1u);\r
    list[side * count + slot] = id;\r
\r
    if (g > 0.8 && fract(s.look.x * 57.3) < 0.03) {\r
      let drop = atomicAdd(&draws[(DEW + side) * 5u + 1u], 1u);\r
      list[(DEW + side) * count + drop] = id;\r
    }\r
    if (fate.w > 0.5 && rise > 0.01) {\r
      let fruit = atomicAdd(&draws[(FRUIT + side) * 5u + 1u], 1u);\r
      list[(FRUIT + side) * count + fruit] = id;\r
    }\r
  }\r
}\r
`,$e=`// Reutersvärd's triangle, as a helix. Three runs along x, z and y add up to a move straight at the\r
// viewer, so seen along that line the path closes on itself while really climbing for ever.\r
\r
const STEP = 3.2;\r
const TURN = 9.0;\r
/** half a stone's side */\r
const STONE = 0.94;\r
\r
fn onPath(u: f32) -> vec3f {\r
  let wind = floor(u / TURN);\r
  let v = u - wind * TURN;\r
  let run = vec3f(min(v, 3.0), clamp(v - 6.0, 0.0, 3.0), clamp(v - 3.0, 0.0, 3.0));\r
  return (run + wind * 3.0) * STEP;\r
}\r
\r
fn boxDistance(p: vec3f, b: vec3f, r: f32) -> f32 {\r
  let q = abs(p) - b + r;\r
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r;\r
}\r
\r
/** how a place on a stone is doing, \`phi\` hops after the ball landed: it comes at \`first\` over \`rise\`, gone by \`last\` */\r
fn alive(phi: f32, first: f32, last: f32, rise: f32) -> f32 {\r
  return smoothstep(first, first + rise, phi) * (1.0 - smoothstep(last - 1.8, last, phi));\r
}\r
`,ui=`// What each shoot will be. As in ../plan.wgsl it belongs to a cushion and a tuft, but it also has a\r
// fate here: when the moss reaches it after a landing, and when it gives out again.\r
\r
@group(0) @binding(0) var<uniform> frame: Frame;\r
@group(0) @binding(1) var<storage, read> roots: array<vec4f>; // position and stone, then normal\r
@group(0) @binding(2) var<storage, read_write> shoots: array<Shoot>;\r
@group(0) @binding(3) var<storage, read_write> fates: array<vec4f>; // first, last, stone, rank\r
@group(0) @binding(4) var<uniform> scene: Scene;\r
\r
@compute @workgroup_size(128)\r
fn plan(@builtin(global_invocation_id) gid: vec3u) {\r
  let i = gid.x;\r
  if (i >= arrayLength(&shoots)) { return; }\r
  let p = roots[i * 2u].xyz;\r
  let stone = roots[i * 2u].w;\r
  let n = roots[i * 2u + 1u].xyz;\r
  let stoneSeed = scene.lives[u32(stone)].z;\r
  let seed = hash1(i);\r
  let seed2 = hash1(i + 7919u);\r
  let rank = hash1(i + 104729u);\r
\r
  let here = patchAt(p, stoneSeed);\r
  let dome = here.dome;\r
  let moss = scene.moss;\r
\r
  // each tuft is one kind\r
  let pick = fract(here.id * 5.7);\r
  let kind = select(select(0.0, 1.0, pick < moss[3].x + moss[3].y), 2.0, pick < moss[3].x);\r
\r
  // shoots stand tallest in the middle of a tuft, which is the whole of its shape\r
  var height = (0.13 + pow(dome, 0.8) * 0.3) * moss[0].x;\r
  // the stones have to stay cubes, or there is no triangle: moss piles up on the tops, and on the\r
  // sides and over the edges it stays low and hugs the stone\r
  let side = 1.0 - smoothstep(0.35, 0.8, n.y);\r
  let a = abs(p);\r
  let edge = smoothstep(0.62, 0.9, max(min(a.x, a.y), min(max(a.x, a.y), a.z)));\r
  height *= mix(1.0, moss[1].x, side) * (1.0 - 0.45 * edge);\r
  height *= select(select(1.0, 1.25, kind > 0.5), 0.62, kind > 1.5);\r
  height *= 0.84 + 0.3 * rank;\r
\r
  var out = here.out * (0.12 + 0.8 * (1.0 - dome)) * moss[1].y;\r
  out -= n * dot(out, n);\r
  let wander = (hash33(vec3f(f32(i), 3.0, 1.0)) - 0.5) * 0.28 * moss[1].z;\r
  let bend = select(1.0, 1.9, kind > 1.5);\r
  let lean = normalize(n + (out + wander) * bend + vec3f(0.0, 0.3 + 0.7 * side, 0.0));\r
\r
  // deep in a tuft is dark, and a shoot among taller ones is darker\r
  let open = (0.42 + 0.58 * pow(dome, 0.5)) * (0.5 + 0.5 * rank);\r
\r
  shoots[i].root = vec4f(p, height);\r
  shoots[i].up = vec4f(n, rank);\r
  shoots[i].lean = vec4f(lean, 1.0);\r
\r
  // fruit comes from the tallest shoots of the upright kinds\r
  let fruits = dome > 0.35 && kind < 1.5 && rank > 0.55 && hash1(i + 31337u) < 0.008 * moss[2].w && here.id > 0.35;\r
  shoots[i].look = vec4f(seed, kind + seed2 * 0.999 + select(0.0, 4.0, fruits), open, 0.0);\r
\r
  fates[i] = vec4f(here.first + seed2 * 0.1, min(here.last + (rank - 0.5) * 0.5, 8.6), stone, select(0.0, 1.0, fruits));\r
}\r
`,je=`// What moves, worked out on the CPU each frame. There are two of everything drawn, one for each side\r
// of the line down the screen: see \`sides\` in index.ts.\r
\r
struct Scene {\r
  stones: array<vec4f, 18>, // [side * 9 + stone] where it is drawn, w distance from the eye\r
  lives: array<vec4f, 9>,   // x along the path, y hops since the ball landed, z its seed\r
  balls: array<vec4f, 2>,   // [side] where it is drawn, w distance from the eye\r
  ball: vec4f,              // where it really is, w radius\r
  shape: vec4f,             // x height, y width of the squashed ball, z 1 if it is moss, w radius of what is solid\r
  line: vec4f,              // x the pixel column between the sides, y pixels of margin\r
  sways: array<vec4f, 9>,   // how far behind its stone a shoot's tip is being left\r
  moss: array<vec4f, 4>,    // the panel: see \`mossData\` in index.ts\r
  hair: array<vec4f, 4>,    // how far a strand's tip is left behind, fast to slow, then x length, y core, z share\r
  rise: vec4f,              // x hops a place takes to grow\r
};\r
\r
/** stones are layers 1 to 9: see Picture in common.wgsl */\r
const BALL_LAYER = 10.0;\r
\r
/** where another stone really is, on the lap nearest the stone at u */\r
fn stoneNear(j: u32, u: f32) -> vec3f {\r
  let other = scene.lives[j].x;\r
  return onPath(other + round((u - other) / TURN) * TURN);\r
}\r
\r
/**\r
 * Sun on a point of the stone at u: the other stones, and the ball. Stones are taken from where they\r
 * really are, because their moves are staggered. Each is tried at three places along the ray, which\r
 * are held at the point itself rather than dropped once they fall behind it: dropping a caster is a\r
 * hard edge, and it sweeps across a stone whenever another goes by close.\r
 */\r
fn sunOn(p: vec3f, u: f32, sun: vec3f, ball: vec4f) -> f32 {\r
  var lit = 1.0;\r
  for (var j = 0u; j < 9u; j++) {\r
    if (scene.lives[j].x == u) { continue; }\r
    let c = stoneNear(j, u);\r
    let along = dot(c - p, sun);\r
    for (var k = -1; k <= 1; k++) {\r
      let t = max(along + f32(k), 0.0);\r
      let d = boxDistance(p + sun * t - c, vec3f(STONE), 0.14);\r
      lit = min(lit, smoothstep(-0.12, 0.1 + 0.075 * t, d));\r
    }\r
  }\r
  let t = max(dot(ball.xyz - p, sun), 0.0);\r
  lit = min(lit, smoothstep(-0.1, 0.05 + 0.09 * t, length(p + sun * t - ball.xyz) - ball.w));\r
  return lit;\r
}\r
\r
/** how much room a shoot's tip has before it meets another stone */\r
fn roomAt(p: vec3f, u: f32) -> f32 {\r
  var room = 9.0;\r
  for (var j = 0u; j < 9u; j++) {\r
    if (scene.lives[j].x == u) { continue; }\r
    room = min(room, boxDistance(p - stoneNear(j, u), vec3f(STONE), 0.14));\r
  }\r
  return room;\r
}\r
\r
struct Patch {\r
  /** 1 in the middle of a clump, 0 at its rim and on the bare stone between clumps */\r
  dome: f32,\r
  /** hops after the landing that it arrives, and that it has gone */\r
  first: f32,\r
  last: f32,\r
  /** away from the clump's middle, and a number that belongs to the clump */\r
  out: vec3f,\r
  id: f32,\r
};\r
\r
/**\r
 * Moss on a stone this small is a few separate tufts, not a coat. Everything about a place follows\r
 * from the tuft it is in: they rise one at a time outward from the landing, and each dies back from\r
 * its rim to its middle. The stone's own colour reads this too, so the stains sit under the tufts.\r
 */\r
fn patchAt(p: vec3f, seed: f32) -> Patch {\r
  let q = p + seed;\r
  let wob = (vec3f(fbm(q * 0.9, 2), fbm(q * 0.9 + 9.0, 2), fbm(q * 0.9 + 19.0, 2)) - 0.5) * 0.9;\r
  let many = 1.45 * scene.moss[0].y;\r
  let c = worley(q * many + wob);\r
  let middle = p + c.to / many;\r
\r
  // tops are nearly covered, and the sides have gaps that let the stone show\r
  let cover = select(scene.moss[0].w, scene.moss[0].z, p.y > 0.7);\r
  let there = step(1.0 - cover, fract(c.id * 3.7));\r
  let dome = (1.0 - smoothstep(0.2, 0.92, c.d)) * there;\r
\r
  let away = length(middle - vec3f(0.0, 1.0, 0.0));\r
  // nothing comes up under the ball while it is still there\r
  let slowly = 0.16 + (away * 0.34 + c.id * 0.16 + (1.0 - dome) * 0.3) / scene.moss[2].x;\r
  // or it bursts out from the blow, round the ball, and only what the ball is on has to wait for it to leave\r
  let bursts = max((max(away - 0.5, 0.0) * 0.1 + c.id * 0.05 + (1.0 - dome) * 0.08) / scene.moss[2].x, (1.0 - smoothstep(0.4, 0.75, away)) * 0.34);\r
  let first = select(99.0, select(slowly, bursts, scene.moss[3].w > 0.5), there > 0.5);\r
  let life = scene.moss[2].y;\r
  let last = mix(life * 0.58, life, fract(c.id * 11.3)) - (1.0 - dome) * scene.moss[2].z;\r
  return Patch(dome, first, last, -c.to / max(length(c.to), 1e-4), c.id);\r
}\r
`,di=`// A stone never changes, so all the noise that makes its surface is worked out once per vertex here.\r
// The mesh is dense enough that this looks the same as doing it per pixel, at a fraction of the cost.\r
\r
@group(0) @binding(0) var<storage, read> positions: array<f32>;\r
@group(0) @binding(1) var<storage, read> normals: array<f32>;\r
@group(0) @binding(2) var<storage, read> owners: array<f32>;\r
@group(0) @binding(3) var<storage, read_write> shape: array<vec4f>; // normal, then first\r
@group(0) @binding(4) var<storage, read_write> tone: array<vec4f>;  // albedo, then last\r
@group(0) @binding(5) var<uniform> scene: Scene;\r
\r
fn bump(p: vec3f, n: vec3f, scale: f32, amount: f32) -> vec3f {\r
  let e = 0.5 / scale;\r
  let c = fbm(p * scale, 3);\r
  let g = vec3f(fbm((p + vec3f(e, 0, 0)) * scale, 3), fbm((p + vec3f(0, e, 0)) * scale, 3), fbm((p + vec3f(0, 0, e)) * scale, 3)) - c;\r
  return normalize(n - (g - n * dot(g, n)) * amount / e);\r
}\r
\r
@compute @workgroup_size(128)\r
fn surface(@builtin(global_invocation_id) gid: vec3u) {\r
  let i = gid.x;\r
  if (i >= arrayLength(&owners)) { return; }\r
  let p = vec3f(positions[i * 3u], positions[i * 3u + 1u], positions[i * 3u + 2u]);\r
  let flat3 = vec3f(normals[i * 3u], normals[i * 3u + 1u], normals[i * 3u + 2u]);\r
  let seed = scene.lives[u32(owners[i] + 0.5)].z;\r
  let q = p + seed;\r
\r
  let n = bump(q, bump(q, normalize(flat3), 5.0, 0.05), 26.0, 0.02);\r
  let blotch = fbm(q * 1.9 + 5.0, 4);\r
  var albedo = mix(vec3f(0.135, 0.125, 0.11), vec3f(0.27, 0.25, 0.215), blotch);\r
  // water tracks down the faces\r
  let streak = fbm(q * vec3f(7.0, 0.8, 7.0), 3);\r
  albedo *= 1.0 - 0.36 * smoothstep(0.48, 0.74, streak);\r
\r
  let here = patchAt(p, seed);\r
  shape[i] = vec4f(n, here.first);\r
  tone[i] = vec4f(albedo, here.last);\r
}\r
`,fi=`// The stones, the ball, and the dark behind them.\r
\r
struct Side {\r
  index: u32,\r
};\r
\r
@group(0) @binding(0) var<uniform> frame: Frame;\r
@group(0) @binding(1) var<uniform> scene: Scene;\r
@group(1) @binding(0) var<uniform> side: Side;\r
\r
struct Solid {\r
  @builtin(position) clip: vec4f,\r
  @location(0) local: vec3f,\r
  @location(1) shape: vec4f,\r
  @location(2) tone: vec4f,\r
  @location(3) @interpolate(flat) stone: u32,\r
};\r
\r
@vertex\r
fn solidVs(@location(0) p: vec3f, @location(1) shape: vec4f, @location(2) stone: f32, @location(3) tone: vec4f) -> Solid {\r
  let id = u32(stone + 0.5);\r
  var o: Solid;\r
  o.clip = frame.viewProj * vec4f(scene.stones[side.index * 9u + id].xyz + p, 1.0);\r
  o.local = p;\r
  o.shape = shape;\r
  o.tone = tone;\r
  o.stone = id;\r
  return o;\r
}\r
\r
@fragment\r
fn solidFs(i: Solid) -> Picture {\r
  let life = scene.lives[i.stone];\r
  let p = i.local;\r
  let sun = frame.sun.xyz;\r
  let view = normalize(frame.eye.xyz);\r
  let n = normalize(i.shape.xyz);\r
  let first = i.shape.w;\r
  let last = i.tone.w;\r
\r
  // the one thing finer than the mesh\r
  var albedo = i.tone.rgb * (0.8 + 0.4 * noise((p + life.z) * 70.0));\r
\r
  // where moss is or has just been the stone is dark with wet, and it dries slower than the moss dies\r
  let moss = alive(life.y, first, last, scene.rise.x);\r
  let stain = alive(life.y, min(first, 90.0), min(last + 1.4, 8.95), scene.rise.x);\r
  albedo = mix(albedo, albedo * vec3f(0.42, 0.52, 0.3), stain * 0.8);\r
  albedo = mix(albedo, albedo * vec3f(0.12, 0.14, 0.08), smoothstep(0.1, 0.7, moss));\r
\r
  let real = onPath(life.x) + p;\r
  let lit = sunOn(real, life.x, sun, scene.ball);\r
  let nl = max(dot(n, sun), 0.0);\r
  // the ball's contact: a dark spot on the stone beneath it, whatever the sun is doing\r
  let under = length(real - scene.ball.xyz) - scene.ball.w;\r
  let touch = 0.45 + 0.55 * smoothstep(0.0, 1.1, under);\r
  var color = albedo * sky(n, frame) * 1.3 * touch + albedo * frame.sunColor.rgb * nl * lit;\r
  let hv = normalize(sun + view);\r
  color += frame.sunColor.rgb * pow(max(dot(n, hv), 0.0), 30.0) * 0.05 * lit * (1.0 - moss);\r
  return Picture(vec4f(color, dot(view, -p) + 0.0001), f32(i.stone + 1u));\r
}\r
\r
struct Round {\r
  @builtin(position) clip: vec4f,\r
  @location(0) normal: vec3f,\r
  @location(1) real: vec3f,\r
};\r
\r
@vertex\r
fn ballVs(@location(0) a: vec4f) -> Round {\r
  let r = scene.shape.w;\r
  let squash = vec3f(scene.shape.y, scene.shape.x, scene.shape.y);\r
  var o: Round;\r
  o.clip = frame.viewProj * vec4f(scene.balls[side.index].xyz + a.xyz * squash * r, 1.0);\r
  o.normal = normalize(a.xyz / squash);\r
  o.real = scene.ball.xyz + a.xyz * squash * r;\r
  return o;\r
}\r
\r
@fragment\r
fn ballFs(i: Round) -> Picture {\r
  let n = normalize(i.normal);\r
  let view = normalize(frame.eye.xyz);\r
  let sun = frame.sun.xyz;\r
  // under the strands it is only the dark they grow out of, and they shade it like anything else\r
  if (scene.shape.z > 0.5) {\r
    let core = vec3f(0.012, 0.016, 0.007) * (0.5 + max(dot(n, sun), 0.0));\r
    return Picture(vec4f(core, dot(view, scene.ball.xyz - i.real) + 0.0001), BALL_LAYER);\r
  }\r
  let albedo = vec3f(0.34, 0.052, 0.014);\r
  let nl = max(dot(n, sun), 0.0);\r
  let mirror = reflect(-view, n);\r
  let fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, view), 0.0), 5.0);\r
  // what it stands over: moss below, the dark above\r
  let bounce = mix(vec3f(0.05, 0.075, 0.025), sky(n, frame), smoothstep(-0.7, 0.4, n.y));\r
  var color = albedo * (bounce * 1.5 + frame.sunColor.rgb * nl);\r
  color += mix(vec3f(0.03, 0.05, 0.02), sky(mirror, frame) * 1.3, smoothstep(-0.3, 0.5, mirror.y)) * fresnel;\r
  color += frame.sunColor.rgb * pow(max(dot(mirror, sun), 0.0), 300.0) * 2.5;\r
  // exactly zero is how the backdrop says it has nothing for the leaf-sized shading to do: that pass\r
  // would read the curve as bumps, and mistake the stone behind the ball for something shading it\r
  return Picture(vec4f(color, 0.0), 0.0);\r
}\r
\r
struct Screen {\r
  @builtin(position) clip: vec4f,\r
  @location(0) uv: vec2f,\r
};\r
\r
@vertex\r
fn skyVs(@builtin(vertex_index) i: u32) -> Screen {\r
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0;\r
  var o: Screen;\r
  o.clip = vec4f(c, 1.0, 1.0);\r
  o.uv = c;\r
  return o;\r
}\r
\r
@fragment\r
fn skyFs(i: Screen) -> Picture {\r
  let aspect = frame.size.x * frame.size.w;\r
  let at = vec2f(i.uv.x * aspect, i.uv.y);\r
  // behind the figure's weight, which is what it has to look centred on\r
  let glow = exp(-dot(at - vec2f(0.0, 0.1), at - vec2f(0.0, 0.1)) * 1.2);\r
  let clouds = fbm(vec3f(at * 1.6, 3.0), 4);\r
  let color = mix(vec3f(0.006, 0.009, 0.005), vec3f(0.03, 0.05, 0.022), glow) * (0.75 + 0.5 * clouds);\r
  return Picture(vec4f(color, 0.0), 0.0);\r
}\r
`,Y=9,Wt=3.2,pi=.94,mi=.03,gi=1600,ye=128,mt=4,qt=1,Ht=.1,Be=.32,jt=.5,Ye=8e3,Xe=[1.35,1,.72],yi=2.7,wi=13,bi=.13,vi=4.8,xi=4,gt=400,K=new G(1,1,1).normalize(),yt=new G(-.45,.62,.64).normalize(),Ue=s=>{const e=Math.floor(s/Y),t=s-e*Y;return[Math.min(t,3),Math.min(Math.max(t-6,0),3),Math.min(Math.max(t-3,0),3)].map(r=>(r+e*3)*Wt)},_i=s=>s*s*s*(s*(s*6-15)+10),Ai=[0,.11,.22],zi=.78,Zn=(s,e)=>_i(Math.min(1,Math.max(0,(e-Ai[s%3])/zi))),ki=async()=>{const s=document.querySelector("#stage"),e={height:1,tuft:1,tops:.95,sides:.44,sideHeight:.5115,density:.5,arrive:2.015,life:7.224,rim:0,sway:1.5,onLanding:!0,growth:.3,gold:.42,dark:.435,fruit:5.85,dew:2.0375,splay:2.5,wander:1.455,leaf:1.134,width:1,open:1,curl:0,warmth:0,saturation:1,brightness:1,glow:1,seconds:1.5,jump:2.1,blur:.4,across:.6,mossBall:!0,strand:.572,strands:1,inertia:1.07,spring:1.5,damping:.3,drag:0},t="moss-triangle",r={...e,...(()=>{try{return JSON.parse(globalThis.__LULL_STORAGE__.getItem(t)??"{}")}catch{return{}}})()},i=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("this needs WebGPU");const o=await i.requestDevice({requiredLimits:{maxStorageBufferBindingSize:i.limits.maxStorageBufferBindingSize,maxBufferSize:i.limits.maxBufferSize,maxStorageBuffersPerShaderStage:8}});o.addEventListener("uncapturederror",m=>console.error("gpu:",m.error.message));const l=s.getContext("webgpu"),c=navigator.gpu.getPreferredCanvasFormat();l.configure({device:o,format:c,alphaMode:"opaque"});const a=(...m)=>o.createShaderModule({code:m.join(`
`)}),u=(m,b)=>o.createComputePipeline({layout:"auto",compute:{module:m,entryPoint:b}}),h=(m,b,y)=>o.createBindGroup({layout:m.getBindGroupLayout(b),entries:y.flatMap((k,S)=>k?[{binding:S,resource:k}]:[])}),d=(m,b)=>o.createBuffer({size:m,usage:b}),f=(m,b)=>{const y=d(Math.ceil(m.byteLength/4)*4,b|GPUBufferUsage.COPY_DST);return o.queue.writeBuffer(y,0,m),y},p=new Float32Array(72),w=d(288,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),v=new Float32Array(200),g=d(v.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),_=Array.from({length:Y},(m,b)=>3.1+b*7.3),z=u(a(re,$e,ci),"distance"),E=ye*ye*ye*4,C=d(E,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),T=d(E,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),A=d(16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),B=m=>{const b=m.normals,y=m.indices.filter((k,S,P)=>{const M=S-S%3;return[P[M],P[M+1],P[M+2]].some(D=>b[D*3]*K.x+b[D*3+1]*K.y+b[D*3+2]*K.z>-.3)});return{...m,indices:y}},x=[],$=[];for(let m=0;m<Y;m++){const b=new ArrayBuffer(16);new Uint32Array(b,0,1)[0]=ye,new Float32Array(b,4,1)[0]=_[m],o.queue.writeBuffer(A,0,b);const y=o.createCommandEncoder(),k=y.beginComputePass();k.setPipeline(z),k.setBindGroup(0,h(z,0,[{buffer:A},{buffer:C}])),k.dispatchWorkgroups(ye/4,ye/4,ye/4),k.end(),y.copyBufferToBuffer(C,0,T,0,E),o.queue.submit([y.finish()]),await T.mapAsync(GPUMapMode.READ);const S=new Float32Array(T.getMappedRange().slice(0));T.unmap();const P=B(ni(S,ye));x.push(P);const{roots:M,count:D}=ri(P,gi,9,!0),O=[];for(let j=0;j<D;j++)M[j*8+4]*K.x+M[j*8+5]*K.y+M[j*8+6]*K.z>.15&&(M[j*8+3]=m,O.push(...M.subarray(j*8,j*8+8)));$.push(new Float32Array(O))}C.destroy(),T.destroy();const H=(m,b)=>{const y=new b(m.reduce((S,P)=>S+P.length,0));let k=0;for(const S of m)y.set(S,k),k+=S.length;return y};let F=0;const U=x.map(m=>{const b=m.indices.map(y=>y+F);return F+=m.positions.length/3,b}),V=f(H(x.map(m=>m.positions),Float32Array),GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),I=f(H(x.map(m=>m.normals),Float32Array),GPUBufferUsage.STORAGE),N=H(x.map((m,b)=>new Float32Array(m.positions.length/3).fill(b)),Float32Array),X=f(N,GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),J=d(N.length*16,GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),W=d(N.length*16,GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),de=H(U,Uint32Array),Ae=f(de,GPUBufferUsage.INDEX),Jt=H($,Float32Array),ee=Jt.length/8,ar=f(Jt,GPUBufferUsage.STORAGE),De="rgba16float",vt="r16float",lr={count:mt},cr={format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"},ae=(m,b)=>({arrayStride:b*4,attributes:[{shaderLocation:m,offset:0,format:b===1?"float32":`float32x${b}`}]}),xt=a(re,$e,je,fi),we=(m,b,y,k,S={})=>o.createRenderPipeline({layout:"auto",vertex:{module:m,entryPoint:b,buffers:k},fragment:{module:m,entryPoint:y,targets:[{format:De},{format:vt}]},primitive:{topology:"triangle-list"},depthStencil:cr,multisample:lr,...S}),Qt=we(xt,"skyVs","skyFs",[],{depthStencil:{format:"depth32float",depthWriteEnabled:!1,depthCompare:"always"}}),_t=we(xt,"solidVs","solidFs",[ae(0,3),ae(1,4),ae(2,1),ae(3,4)]),At=we(xt,"ballVs","ballFs",[ae(0,4)],{primitive:{topology:"triangle-list",cullMode:"back"}}),zt=a(re,He,`const LEAF = ${vi};
const CROWN = ${xi};
const LOCAL_DEPTH = true;
const VARY = 0.7;
const SHRINK = 0.3;`,Wn),kt=we(zt,"vs","fs",[ae(0,4)]),St=we(zt,"dropVs","dropFs",[ae(0,4)],{primitive:{topology:"triangle-list",cullMode:"back"}}),Mt=we(zt,"fruitVs","fruitFs",[ae(0,4)]),en=u(a(re,He,$e,je,ui),"plan"),tn=u(a(re,$e,je,di),"surface"),nn=u(a(re,He,$e,je,hi),"cull"),rn=u(a(re,He,$e,je,li),"ball"),hr=a(re,He,`const LEAF = ${yi};
const CROWN = ${wi};
const LOCAL_DEPTH = true;
const VARY = 0.7;
const SHRINK = 0.3;`,Wn),Et=we(hr,"vs","fs",[ae(0,4)]),sn=(m,b)=>o.createRenderPipeline({layout:"auto",vertex:{module:m,entryPoint:"vs"},fragment:{module:m,entryPoint:"fs",targets:[{format:b}]},primitive:{topology:"triangle-list"}}),on=sn(a(re,`const SHADE = 3.0;
@group(0) @binding(2) var layers: texture_2d<f32>;
fn layerAt(at: vec2i) -> f32 { return textureLoad(layers, at, 0).r; }`,ai),De),an=sn(a(re,oi),c),ur=o.createSampler({magFilter:"linear",minFilter:"linear"}),be=Xn({leaves:18,rows:2,widen:1,stem:!1}),Re=Yn(10,14),Ct=si(),Pt=Yn(40,56),dr=new Float32Array([...be.vertices,...Re.vertices,...Ct.vertices]),fr=new Uint32Array([...be.indices,...Re.indices,...Ct.indices]),pr=f(dr,GPUBufferUsage.VERTEX),mr=f(fr,GPUBufferUsage.INDEX),Ze=Xn({leaves:30,rows:2,widen:1,stem:!1}),gr=f(Ze.vertices,GPUBufferUsage.VERTEX),yr=f(Ze.indices,GPUBufferUsage.INDEX),wr=f(Pt.vertices,GPUBufferUsage.VERTEX),br=f(Pt.indices,GPUBufferUsage.INDEX),Ie=(m,b,y)=>[m.indices.length,0,b,y,0],ln=Ie(be,0,0),cn=Ie(Re,be.indices.length,be.vertices.length/4),hn=Ie(Ct,be.indices.length+Re.indices.length,(be.vertices.length+Re.vertices.length)/4),Ke=new Uint32Array([...ln,...ln,...cn,...cn,...hn,...hn]),ze=d(Ke.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC),fe=GPUBufferUsage.STORAGE,un=d(ee*64,fe),dn=d(ee*16,fe),Je=d(ee*2*64,fe),Qe=d(ee*2*8,fe),et=d(ee*6*4,fe),fn=new Uint32Array([...Ie(Ze,0,0),...Ie(Ze,0,0)]),Lt=d(fn.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST),pn=d(Ye*2*64,fe),mn=d(Ye*2*8,fe),gn=d(Ye*2*4,fe),vr=h(rn,0,[{buffer:w},{buffer:Lt},{buffer:gn},{buffer:pn},{buffer:mn},{buffer:g}]),xr=h(Et,0,[{buffer:w},{buffer:pn},{buffer:gn},{buffer:mn}]),_r=[0,Ye].map(m=>h(Et,1,[{buffer:f(new Uint32Array([m,0,0,0]),GPUBufferUsage.UNIFORM)}])),Ar=h(nn,0,[{buffer:w},{buffer:un},{buffer:dn},{buffer:ze},{buffer:et},{buffer:Je},{buffer:Qe},{buffer:g}]),zr=h(kt,0,[{buffer:w},{buffer:Je},{buffer:et},{buffer:Qe}]),kr=h(St,0,[{buffer:w},{buffer:Je},{buffer:et},{buffer:Qe}]),Sr=h(Mt,0,[{buffer:w},{buffer:Je},{buffer:et},{buffer:Qe}]),Ft=[0,1,2,3,4,5].map(m=>f(new Uint32Array([m*ee,0,0,0]),GPUBufferUsage.UNIFORM)),Mr=[0,1].map(m=>h(kt,1,[{buffer:Ft[m]}])),Er=[2,3].map(m=>h(St,1,[{buffer:Ft[m]}])),Cr=[4,5].map(m=>h(Mt,1,[{buffer:Ft[m]}])),yn=[0,1].map(m=>f(new Uint32Array([m,0,0,0]),GPUBufferUsage.UNIFORM)),Pr=yn.map(m=>h(_t,1,[{buffer:m}])),Lr=yn.map(m=>h(At,1,[{buffer:m}])),Fr=h(_t,0,[{buffer:w},{buffer:g}]),Tr=h(At,0,[{buffer:w},{buffer:g}]),$r=h(Qt,0,[{buffer:w}]),wn=[0,3,6].map(m=>new G(...Ue(m))),bn=wn.reduce((m,b)=>m.add(b),new G).multiplyScalar(1/3),tt=new G(0,1,0).addScaledVector(K,-K.y).normalize(),ke=new G().crossVectors(tt,K).normalize(),vn=wn.map(m=>m.dot(ke)),Br=bn.clone().addScaledVector(ke,(Math.max(...vn)+Math.min(...vn))/2-bn.dot(ke)).addScaledVector(tt,.4),nt=new G,R={w:1,h:1,tall:1},te={ratio:2,frames:0,ms:16};let rt=new xe,Tt,st,$t,it,ot,Bt,xn,_n;const An=()=>{nt.copy(Br).addScaledVector(ke,-r.across).addScaledVector(K,gt);const m=new xe().makeBasis(ke,tt,K).setPosition(nt).invert(),b=R.tall/2,y=b*(R.w/R.h);rt=new xe().set(1/y,0,0,0,0,1/b,0,0,0,0,-1/(gt*1.5),-1/6,0,0,0,1).multiply(m)},Ut=()=>{const m=Math.min(devicePixelRatio,te.ratio,Math.sqrt(52e5/(s.clientWidth*s.clientHeight))),b=Math.max(2,Math.floor(s.clientWidth*m)),y=Math.max(2,Math.floor(s.clientHeight*m));R.w=s.width=b,R.h=s.height=y,R.tall=Math.max(14,14/(b/y)),An();for(const S of[Tt,st,$t,it,ot,Bt])S?.destroy();const k=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;Tt=o.createTexture({size:[b,y],format:De,sampleCount:mt,usage:GPUTextureUsage.RENDER_ATTACHMENT}),st=o.createTexture({size:[b,y],format:De,usage:k}),$t=o.createTexture({size:[b,y],format:vt,sampleCount:mt,usage:GPUTextureUsage.RENDER_ATTACHMENT}),it=o.createTexture({size:[b,y],format:vt,usage:k}),ot=o.createTexture({size:[b,y],format:De,usage:k}),Bt=o.createTexture({size:[b,y],format:"depth32float",sampleCount:mt,usage:GPUTextureUsage.RENDER_ATTACHMENT}),xn=h(on,0,[{buffer:w},st.createView(),it.createView()]),_n=h(an,0,[{buffer:w},ot.createView(),ur])};addEventListener("resize",Ut),Ut();const Dt=3*Wt;let zn=0;const Rt=()=>{const m=new G(...Ue(1.5)).applyMatrix4(rt);return Math.round((m.x*.5+.5)*R.w)+zn},It=m=>nt.distanceTo(new G(...m));let pe=0,kn=!1;const Sn=m=>-.11*Math.exp(-m*5)*Math.sin(Math.min(m/.42,1)*Math.PI),Mn=(m,b)=>{const y=b/r.seconds,k=Math.floor(y),S=((m+k)%Y+Y)%Y;return S+Zn(S,y-k)},at=.33,Ur=()=>r.mossBall?at+r.strand*.3:jt,Oe=m=>{const y=((m/r.seconds-Ht)%1+1)%1,k=Ue(qt),S=q=>Zn(qt,q+Ht)*Wt,P=Sn(y);let M,D,O;if(y<Be)M=S(y),D=0,O=1.14-.36*Math.sin(y/Be*Math.PI);else{const q=(y-Be)/(1-Be);M=S(Be)*(1-q),D=4*r.jump*q*(1-q),O=1+.14*(1-2*q)**2}r.mossBall&&(O=1+(O-1)*.4);const j=pi+mi+P;return{real:[k[0]+M,k[1]+j+Ur()*O+D,k[2]],tall:O}},En=m=>{const b=r.spring*2*Math.PI,y=r.damping,k=512,S=Math.min(5/(y*b*Xe[2]),3)/k,P=Oe(m).real,M=Xe.map(()=>[0,0,0]),D=Xe.map(()=>0);let O=Oe(m+S*.5).real;for(let q=0;q<k;q++){const le=(q+.5)*S,me=Oe(m-le).real,ce=O.map((Pe,Le)=>(Pe-me[Le])/S),Ce=r.drag*.06*Math.hypot(...ce);O=me,Xe.forEach((Pe,Le)=>{const $n=b*Pe,Bn=Math.exp(-y*$n*le)*Math.sin($n*Math.sqrt(1-y*y)*le);D[Le]+=Bn;for(let Ne=0;Ne<3;Ne++)M[Le][Ne]+=(r.inertia*me[Ne]-Ce*ce[Ne])*Bn})}const j=8*r.jump/((1-Be)*r.seconds)**2;return Xe.map((q,le)=>{const me=j/(b*q)**2;return P.map((ce,Ce)=>M[le][Ce]/D[le]-r.inertia*(ce+(Ce===1?me:0)))})},Cn=m=>{const b=m/r.seconds;for(let M=0;M<Y;M++){const D=Mn(M,m);let O=Mn(M,m-bi);O>D+Y/2&&(O-=Y);const j=Ue(O),q=Ue(D);v.set([j[0]-q[0],j[1]-q[1],j[2]-q[2],0],(32+M)*4);const le=((M+b-Ht-qt)%Y+Y)%Y,me=Ue(D);me[1]+=Sn(le);for(let ce=0;ce<2;ce++){const Ce=ce===0&&D<3?Dt:0,Pe=me.map(Le=>Le+Ce);v.set([...Pe,It(Pe)],(ce*Y+M)*4)}v.set([D,le,_[M],0],(18+M)*4)}const{real:y,tall:k}=Oe(m);v.set([...y.map(M=>M+Dt),It(y.map(M=>M+Dt))],108),v.set([...y,It(y)],112);const S=r.mossBall;v.set([...y,S?at+r.strand*.5:jt],116),v.set([k,1/Math.sqrt(k),S?1:0,S?at:jt],120),S&&(En(m).forEach((D,O)=>v.set([...D,0],(45+O)*4)),v.set([r.strand,at,r.strands,0],192)),v.set([Rt(),R.h*.012,0,0],124);const P=r;v.set([P.height,P.tuft,P.tops,P.sides,P.sideHeight,P.splay,P.wander,P.density,P.arrive,P.life,P.rim,P.fruit,P.gold,P.dark,P.sway,P.onLanding?1:0],164),v.set([(P.onLanding?.2:.42)/P.growth,0,0,0],196),o.queue.writeBuffer(g,0,v)},Pn=()=>{p.set(rt.elements,0),p.set(rt.clone().invert().elements,16),p.set([...nt.toArray(),kn?0:pe%1e3],32),p.set([...yt.toArray(),R.h/R.tall*gt],36),p.set([3,2.5,1.75,ee],40),p.set([.32,.36,.32,gt],44),p.set([.07,.08,.055,r.blur],48),p.set([R.w,R.h,1/R.w,1/R.h],52),p.set([yt.dot(ke),-yt.dot(tt),yt.dot(K)*-1,r.dew],56),p.set([r.leaf,r.width,r.open,r.curl],60),p.set([r.warmth,r.saturation,r.brightness,r.glow],64),o.queue.writeBuffer(w,0,p)},Dr=h(en,0,[null,{buffer:ar},{buffer:un},{buffer:dn},{buffer:g}]),Rr=h(tn,0,[{buffer:V},{buffer:I},{buffer:X},{buffer:J},{buffer:W},{buffer:g}]),Ln=()=>{Pn(),Cn(pe);const m=o.createCommandEncoder(),b=m.beginComputePass();b.setPipeline(en),b.setBindGroup(0,Dr),b.dispatchWorkgroups(Math.ceil(ee/128)),b.setPipeline(tn),b.setBindGroup(0,Rr),b.dispatchWorkgroups(Math.ceil(N.length/128)),b.end(),o.queue.submit([m.finish()])};Ln();const lt=()=>{Pn(),Cn(pe),o.queue.writeBuffer(ze,0,Ke),o.queue.writeBuffer(Lt,0,fn);const m=o.createCommandEncoder(),b=m.beginComputePass();b.setPipeline(nn),b.setBindGroup(0,Ar),b.dispatchWorkgroups(Math.ceil(ee/128)),r.mossBall&&(b.setPipeline(rn),b.setBindGroup(0,vr),b.dispatchWorkgroups(Math.ceil(Ye/64))),b.end();const y=m.beginRenderPass({colorAttachments:[{view:Tt.createView(),resolveTarget:st.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"discard"},{view:$t.createView(),resolveTarget:it.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"discard"}],depthStencilAttachment:{view:Bt.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard"}});y.setPipeline(Qt),y.setBindGroup(0,$r),y.draw(3);const k=Math.min(R.w,Math.max(0,Rt()));for(let M=0;M<2;M++)M===0?y.setScissorRect(0,0,k,R.h):y.setScissorRect(k,0,R.w-k,R.h),y.setPipeline(_t),y.setBindGroup(0,Fr),y.setBindGroup(1,Pr[M]),y.setVertexBuffer(0,V),y.setVertexBuffer(1,J),y.setVertexBuffer(2,X),y.setVertexBuffer(3,W),y.setIndexBuffer(Ae,"uint32"),y.drawIndexed(de.length),y.setPipeline(At),y.setBindGroup(0,Tr),y.setBindGroup(1,Lr[M]),y.setVertexBuffer(0,wr),y.setIndexBuffer(br,"uint32"),y.drawIndexed(Pt.indices.length),y.setPipeline(kt),y.setBindGroup(0,zr),y.setBindGroup(1,Mr[M]),y.setVertexBuffer(0,pr),y.setIndexBuffer(mr,"uint32"),y.drawIndexedIndirect(ze,M*20),y.setPipeline(St),y.setBindGroup(0,kr),y.setBindGroup(1,Er[M]),y.drawIndexedIndirect(ze,(2+M)*20),y.setPipeline(Mt),y.setBindGroup(0,Sr),y.setBindGroup(1,Cr[M]),y.drawIndexedIndirect(ze,(4+M)*20),r.mossBall&&(y.setPipeline(Et),y.setBindGroup(0,xr),y.setBindGroup(1,_r[M]),y.setVertexBuffer(0,gr),y.setIndexBuffer(yr,"uint32"),y.drawIndexedIndirect(Lt,M*20));y.end();const S=m.beginRenderPass({colorAttachments:[{view:ot.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});S.setPipeline(on),S.setBindGroup(0,xn),S.draw(3),S.end();const P=m.beginRenderPass({colorAttachments:[{view:l.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});P.setPipeline(an),P.setBindGroup(0,_n),P.draw(3),P.end(),o.queue.submit([m.finish()])};let Ge=!0,Fn=performance.now();const Tn=m=>{const b=m-Fn,y=Math.min(.25,b/1e3);Fn=m,Ge&&(b<200&&(te.ms+=(b-te.ms)*.03),++te.frames>120&&te.ms>26&&te.ratio>1&&(te.frames=0,te.ratio=Math.max(1,Math.min(te.ratio,R.h/s.clientHeight)-.25),Ut()),pe=(pe+y)%(r.seconds*Y),lt()),requestAnimationFrame(Tn)};pe=r.seconds*.5,requestAnimationFrame(Tn);const ne=new wt({title:"moss"});new URLSearchParams(location.search).has("panel")||ne.close();const Ve=()=>{An(),Ln();try{globalThis.__LULL_STORAGE__.setItem(t,JSON.stringify(r))}catch{}},L=(m,b,y,k,S)=>m.add(r,b,y,k,(k-y)/200).name(S).listen().onChange(Ve),Se=ne.addFolder("growth");L(Se,"height",.3,2.5,"height"),L(Se,"tuft",.5,2.5,"tufts, big to small"),L(Se,"density",.1,1,"density"),L(Se,"tops",0,1,"cover on tops"),L(Se,"sides",0,1,"cover on sides"),L(Se,"sideHeight",.1,1.2,"height on sides");const Me=ne.addFolder("life");Me.add(r,"onLanding").name("starts on landing").listen().onChange(Ve),L(Me,"growth",.3,3,"grows, slow to fast"),L(Me,"arrive",.4,3,"spreads over a stone"),L(Me,"life",3,8.6,"lasts, in hops"),L(Me,"rim",0,3,"rim dies early"),L(Me,"sway",0,1.5,"sway");const Ee=ne.addFolder("shoots");L(Ee,"splay",0,2.5,"splay out of a tuft"),L(Ee,"wander",0,3,"untidiness"),L(Ee,"gold",0,1,"gold kind"),L(Ee,"dark",0,1,"dark kind"),L(Ee,"fruit",0,6,"spore stalks"),L(Ee,"dew",0,2.5,"dew");const ct=ne.addFolder("leaves").close();L(ct,"leaf",.4,2.2,"size"),L(ct,"width",.4,2.5,"width"),L(ct,"open",.3,1.5,"open, tight to wide"),L(ct,"curl",-.6,1,"curl");const ht=ne.addFolder("colour").close();L(ht,"warmth",-.5,.5,"cool to warm"),L(ht,"saturation",0,2,"saturation"),L(ht,"brightness",.3,2,"brightness"),L(ht,"glow",0,3,"sun through leaves");const ve=ne.addFolder("moss ball");ve.add(r,"mossBall").name("moss ball").listen().onChange(Ve),L(ve,"strand",.2,1.3,"strand length"),L(ve,"strands",.2,1,"strands"),L(ve,"inertia",0,2,"inertia"),L(ve,"spring",.6,3.5,"spring, loose to stiff"),L(ve,"damping",.1,.9,"damping"),L(ve,"drag",0,2,"air drag");const ut=ne.addFolder("scene");L(ut,"seconds",.8,3,"seconds a hop"),L(ut,"jump",.6,3.5,"jump"),L(ut,"blur",0,3,"blur"),L(ut,"across",-.5,1.5,"figure, left to right"),ne.add({reset:()=>(Object.assign(r,e),Ve())},"reset"),ne.add({copy:()=>{const m=JSON.stringify(r,null,2);console.log(m),navigator.clipboard?.writeText(m)}},"copy").name("copy settings");const Ir={settings:r,changed:Ve,bounds:()=>x.map(m=>{const b=[9,9,9],y=[-9,-9,-9];return m.positions.forEach((k,S)=>{b[S%3]=Math.min(b[S%3],k),y[S%3]=Math.max(y[S%3],k)}),[...b,...y].map(k=>+k.toFixed(3))}),quality:te,nudge:m=>zn=m,strands:En,ballAt:Oe,line:Rt,loop:()=>r.seconds*Y,pause:()=>Ge=!1,resume:()=>Ge=!0,async at(m){Ge=!1,pe=m;for(let b=0;b<2;b++)lt(),await o.queue.onSubmittedWorkDone()},copy(m,b){Ge=!1,kn=!0,pe=m,lt(),b.drawImage(s,0,0,b.canvas.width,b.canvas.height)},async time(m=20){const b=performance.now();for(let y=0;y<m;y++)lt(),await o.queue.onSubmittedWorkDone();return(performance.now()-b)/m},async counts(){const m=d(Ke.byteLength,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),b=o.createCommandEncoder();b.copyBufferToBuffer(ze,0,m,0,Ke.byteLength),o.queue.submit([b.finish()]),await m.mapAsync(GPUMapMode.READ);const y=new Uint32Array(m.getMappedRange().slice(0));return m.destroy(),{shoots:ee,solid:de.length/3,drawn:[y[1],y[6],y[11],y[16],y[21],y[26]],tris:[0,1,2,3,4,5].reduce((k,S)=>k+y[S*5+1]*y[S*5]/3,0)}}};window.__triangle=Ir},Kn=document.querySelector("#loading");ki().then(()=>Kn.remove()).catch(s=>{console.error(s),Kn.textContent=String(s.message??s)});Ss({config:sr,probe:Ks});
