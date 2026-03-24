import Ve, { useContext as Ie, createContext as Ze, memo as Te, useState as re, useRef as G, useEffect as Ne, useCallback as q } from "react";
import { useReducedMotion as He, AnimatePresence as oe, motion as J } from "motion/react";
const Ye = '@import"https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&display=swap";@layer components;@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-duration:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:"Nunito", ui-sans-serif, system-ui, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-red-100:oklch(93.6% .032 17.717);--color-indigo-50:oklch(96.2% .018 272.314);--color-slate-50:oklch(98.4% .003 247.858);--color-slate-200:oklch(92.9% .013 255.508);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-sm:24rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height: 1.5 ;--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--ease-in-out:cubic-bezier(.4, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer utilities{.pointer-events-none{pointer-events:none}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:calc(var(--spacing) * 0)}.inset-x-0{inset-inline:calc(var(--spacing) * 0)}.top-1\\/2{top:50%}.top-full{top:100%}.right-\\[10\\%\\]{right:10%}.right-full{right:100%}.bottom-0{bottom:calc(var(--spacing) * 0)}.bottom-\\[5\\%\\]{bottom:5%}.bottom-full{bottom:100%}.left-1\\/2{left:50%}.left-full{left:100%}.z-10{z-index:10}.z-9999{z-index:9999}.z-\\[999\\]{z-index:999}.z-\\[1000\\]{z-index:1000}.z-\\[1100\\]{z-index:1100}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.m-0{margin:calc(var(--spacing) * 0)}.mx-auto{margin-inline:auto}.my-\\[12\\.5px\\]{margin-block:12.5px}.mt-1{margin-top:calc(var(--spacing) * 1)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-7{margin-top:calc(var(--spacing) * 7)}.mt-\\[0\\.2rem\\]{margin-top:.2rem}.mr-1\\.5{margin-right:calc(var(--spacing) * 1.5)}.mr-4{margin-right:calc(var(--spacing) * 4)}.mr-\\[26px\\]{margin-right:26px}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.ml-1\\.5{margin-left:calc(var(--spacing) * 1.5)}.line-clamp-2{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.flex{display:flex}.hidden{display:none}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-10{height:calc(var(--spacing) * 10)}.h-\\[56px\\]{height:56px}.h-\\[232px\\]{height:232px}.h-px{height:1px}.max-h-\\[45vh\\]{max-height:45vh}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-10{width:calc(var(--spacing) * 10)}.w-\\[56px\\]{width:56px}.w-\\[74px\\]{width:74px}.w-\\[90\\%\\]{width:90%}.w-full{width:100%}.w-screen{width:100vw}.max-w-\\[80vw\\]{max-width:80vw}.max-w-\\[480px\\]{max-width:480px}.max-w-\\[640px\\]{max-width:640px}.max-w-full{max-width:100%}.max-w-sm{max-width:var(--container-sm)}.min-w-0{min-width:calc(var(--spacing) * 0)}.min-w-7{min-width:calc(var(--spacing) * 7)}.min-w-\\[300px\\]{min-width:300px}.min-w-\\[420px\\]{min-width:420px}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.cursor-pointer{cursor:pointer}.resize{resize:both}.appearance-none{appearance:none}.flex-col{flex-direction:column}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:calc(var(--spacing) * 1)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[12px\\]{border-radius:12px}.rounded-\\[14px\\]{border-radius:14px}.rounded-\\[18px\\]{border-radius:18px}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-\\[12px\\]{border-top-left-radius:12px;border-top-right-radius:12px}.rounded-b-none{border-bottom-right-radius:0;border-bottom-left-radius:0}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-none{--tw-border-style:none;border-style:none}.border-\\[\\#3571de\\]{border-color:#3571de}.border-\\[\\#cfdaed\\]{border-color:#cfdaed}.border-\\[\\#d8dee8\\]{border-color:#d8dee8}.border-slate-200{border-color:var(--color-slate-200)}.\\!bg-\\[\\#e8e8e8\\]{background-color:#e8e8e8!important}.\\!bg-transparent{background-color:#0000!important}.bg-\\[\\#2c2c2c\\]{background-color:#2c2c2c}.bg-\\[\\#3571de\\]{background-color:#3571de}.bg-\\[\\#dadada\\]{background-color:#dadada}.bg-\\[\\#e8e8e8\\]{background-color:#e8e8e8}.bg-\\[\\#eef3ff\\]{background-color:#eef3ff}.bg-\\[\\#efefef\\]{background-color:#efefef}.bg-\\[\\#f0f6ff\\]{background-color:#f0f6ff}.bg-\\[\\#f8fbff\\]{background-color:#f8fbff}.bg-black\\/35{background-color:#00000059}@supports (color:color-mix(in lab,red,red)){.bg-black\\/35{background-color:color-mix(in oklab,var(--color-black) 35%,transparent)}}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab,red,red)){.bg-black\\/40{background-color:color-mix(in oklab,var(--color-black) 40%,transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab,red,red)){.bg-black\\/50{background-color:color-mix(in oklab,var(--color-black) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.p-0{padding:calc(var(--spacing) * 0)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-5{padding-block:calc(var(--spacing) * 5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-7{padding-bottom:calc(var(--spacing) * 7)}.pl-4{padding-left:calc(var(--spacing) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[13px\\]{font-size:13px}.text-\\[15px\\]{font-size:15px}.text-\\[18px\\]{font-size:18px}.text-\\[22px\\]{font-size:22px}.text-\\[26px\\]{font-size:26px}.leading-8{--tw-leading:calc(var(--spacing) * 8);line-height:calc(var(--spacing) * 8)}.leading-\\[1\\.2\\]{--tw-leading:1.2;line-height:1.2}.leading-\\[1\\.15\\]{--tw-leading:1.15;line-height:1.15}.leading-\\[1\\.45\\]{--tw-leading:1.45;line-height:1.45}.leading-none{--tw-leading:1;line-height:1}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[-0\\.02em\\]{--tw-tracking:-.02em;letter-spacing:-.02em}.tracking-\\[0\\.04em\\]{--tw-tracking:.04em;letter-spacing:.04em}.tracking-\\[0\\.54px\\]{--tw-tracking:.54px;letter-spacing:.54px}.break-all{word-break:break-all}.whitespace-nowrap{white-space:nowrap}.text-\\[\\#0f2448\\]{color:#0f2448}.text-\\[\\#2a2a2a\\]{color:#2a2a2a}.text-\\[\\#2c2c2c\\]{color:#2c2c2c}.text-\\[\\#2d2d2d\\]{color:#2d2d2d}.text-\\[\\#6b7280\\]{color:#6b7280}.text-\\[\\#7b8fb2\\]{color:#7b8fb2}.text-\\[\\#8f8f8f\\]{color:#8f8f8f}.text-\\[\\#888\\]{color:#888}.text-\\[\\#55688c\\]{color:#55688c}.text-\\[\\#ff0000\\]{color:red}.text-slate-50{color:var(--color-slate-50)}.text-white{color:var(--color-white)}.opacity-0{opacity:0}.opacity-20{opacity:.2}.opacity-100{opacity:1}.shadow-\\[0_0_24px_rgba\\(0\\,0\\,0\\,0\\.16\\)\\]{--tw-shadow:0 0 24px var(--tw-shadow-color,#00000029);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_2px_8px_rgba\\(16\\,24\\,40\\,0\\.06\\)\\]{--tw-shadow:0 2px 8px var(--tw-shadow-color,#1018280f);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.group-focus-within\\/tooltip\\:opacity-100\\!:is(:where(.group\\/tooltip):focus-within *){opacity:1!important}@media(hover:hover){.group-hover\\/tooltip\\:opacity-100\\!:is(:where(.group\\/tooltip):hover *){opacity:1!important}}.last\\:border-b-0:last-child{border-bottom-style:var(--tw-border-style);border-bottom-width:0}@media(hover:hover){.hover\\:\\!bg-\\[\\#d4d4d4\\]:hover{background-color:#d4d4d4!important}.hover\\:bg-\\[\\#d4d4d4\\]:hover{background-color:#d4d4d4}.hover\\:bg-indigo-50\\!:hover{background-color:var(--color-indigo-50)!important}.hover\\:bg-red-100\\!:hover{background-color:var(--color-red-100)!important}}@media(min-width:48rem){.md\\:p-7{padding:calc(var(--spacing) * 7)}.md\\:p-8{padding:calc(var(--spacing) * 8)}.md\\:text-\\[14px\\]{font-size:14px}.md\\:text-\\[16px\\]{font-size:16px}.md\\:text-\\[24px\\]{font-size:24px}.md\\:text-\\[36px\\]{font-size:36px}}}.rfu-dot-flashing{color:#9880ff;background-color:#9880ff;border-radius:9999px;width:5px;height:5px;animation:1s linear .5s infinite alternate rfu-dot-flashing;position:relative}.rfu-dot-flashing:before,.rfu-dot-flashing:after{content:"";background-color:#9880ff;border-radius:9999px;width:5px;height:5px;display:inline-block;position:absolute;top:0}.rfu-dot-flashing:before{animation:1s infinite alternate rfu-dot-flashing;left:-15px}.rfu-dot-flashing:after{animation:1s 1s infinite alternate rfu-dot-flashing;left:15px}@keyframes rfu-dot-flashing{0%{background-color:#9880ff}50%,to{background-color:#9880ff33}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}';
var we = { exports: {} }, pe = {};
var Re;
function qe() {
  if (Re) return pe;
  Re = 1;
  var t = /* @__PURE__ */ Symbol.for("react.transitional.element"), n = /* @__PURE__ */ Symbol.for("react.fragment");
  function o(i, s, l) {
    var f = null;
    if (l !== void 0 && (f = "" + l), s.key !== void 0 && (f = "" + s.key), "key" in s) {
      l = {};
      for (var g in s)
        g !== "key" && (l[g] = s[g]);
    } else l = s;
    return s = l.ref, {
      $$typeof: t,
      type: i,
      key: f,
      ref: s !== void 0 ? s : null,
      props: l
    };
  }
  return pe.Fragment = n, pe.jsx = o, pe.jsxs = o, pe;
}
var ue = {};
var Ce;
function Ge() {
  return Ce || (Ce = 1, process.env.NODE_ENV !== "production" && (function() {
    function t(a) {
      if (a == null) return null;
      if (typeof a == "function")
        return a.$$typeof === U ? null : a.displayName || a.name || null;
      if (typeof a == "string") return a;
      switch (a) {
        case p:
          return "Fragment";
        case j:
          return "Profiler";
        case S:
          return "StrictMode";
        case b:
          return "Suspense";
        case K:
          return "SuspenseList";
        case y:
          return "Activity";
      }
      if (typeof a == "object")
        switch (typeof a.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), a.$$typeof) {
          case T:
            return "Portal";
          case _:
            return a.displayName || "Context";
          case m:
            return (a._context.displayName || "Context") + ".Consumer";
          case Q:
            var c = a.render;
            return a = a.displayName, a || (a = c.displayName || c.name || "", a = a !== "" ? "ForwardRef(" + a + ")" : "ForwardRef"), a;
          case Z:
            return c = a.displayName || null, c !== null ? c : t(a.type) || "Memo";
          case h:
            c = a._payload, a = a._init;
            try {
              return t(a(c));
            } catch {
            }
        }
      return null;
    }
    function n(a) {
      return "" + a;
    }
    function o(a) {
      try {
        n(a);
        var c = !1;
      } catch {
        c = !0;
      }
      if (c) {
        c = console;
        var k = c.error, N = typeof Symbol == "function" && Symbol.toStringTag && a[Symbol.toStringTag] || a.constructor.name || "Object";
        return k.call(
          c,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          N
        ), n(a);
      }
    }
    function i(a) {
      if (a === p) return "<>";
      if (typeof a == "object" && a !== null && a.$$typeof === h)
        return "<...>";
      try {
        var c = t(a);
        return c ? "<" + c + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function s() {
      var a = F.A;
      return a === null ? null : a.getOwner();
    }
    function l() {
      return Error("react-stack-top-frame");
    }
    function f(a) {
      if (V.call(a, "key")) {
        var c = Object.getOwnPropertyDescriptor(a, "key").get;
        if (c && c.isReactWarning) return !1;
      }
      return a.key !== void 0;
    }
    function g(a, c) {
      function k() {
        le || (le = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          c
        ));
      }
      k.isReactWarning = !0, Object.defineProperty(a, "key", {
        get: k,
        configurable: !0
      });
    }
    function v() {
      var a = t(this.type);
      return te[a] || (te[a] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), a = this.props.ref, a !== void 0 ? a : null;
    }
    function w(a, c, k, N, ne, r) {
      var d = k.ref;
      return a = {
        $$typeof: P,
        type: a,
        key: c,
        props: k,
        _owner: N
      }, (d !== void 0 ? d : null) !== null ? Object.defineProperty(a, "ref", {
        enumerable: !1,
        get: v
      }) : Object.defineProperty(a, "ref", { enumerable: !1, value: null }), a._store = {}, Object.defineProperty(a._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(a, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(a, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ne
      }), Object.defineProperty(a, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: r
      }), Object.freeze && (Object.freeze(a.props), Object.freeze(a)), a;
    }
    function R(a, c, k, N, ne, r) {
      var d = c.children;
      if (d !== void 0)
        if (N)
          if (W(d)) {
            for (N = 0; N < d.length; N++)
              z(d[N]);
            Object.freeze && Object.freeze(d);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else z(d);
      if (V.call(c, "key")) {
        d = t(a);
        var x = Object.keys(c).filter(function(Y) {
          return Y !== "key";
        });
        N = 0 < x.length ? "{key: someKey, " + x.join(": ..., ") + ": ...}" : "{key: someKey}", he[d + N] || (x = 0 < x.length ? "{" + x.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          N,
          d,
          x,
          d
        ), he[d + N] = !0);
      }
      if (d = null, k !== void 0 && (o(k), d = "" + k), f(c) && (o(c.key), d = "" + c.key), "key" in c) {
        k = {};
        for (var C in c)
          C !== "key" && (k[C] = c[C]);
      } else k = c;
      return d && g(
        k,
        typeof a == "function" ? a.displayName || a.name || "Unknown" : a
      ), w(
        a,
        d,
        k,
        s(),
        ne,
        r
      );
    }
    function z(a) {
      $(a) ? a._store && (a._store.validated = 1) : typeof a == "object" && a !== null && a.$$typeof === h && (a._payload.status === "fulfilled" ? $(a._payload.value) && a._payload.value._store && (a._payload.value._store.validated = 1) : a._store && (a._store.validated = 1));
    }
    function $(a) {
      return typeof a == "object" && a !== null && a.$$typeof === P;
    }
    var A = Ve, P = /* @__PURE__ */ Symbol.for("react.transitional.element"), T = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.fragment"), S = /* @__PURE__ */ Symbol.for("react.strict_mode"), j = /* @__PURE__ */ Symbol.for("react.profiler"), m = /* @__PURE__ */ Symbol.for("react.consumer"), _ = /* @__PURE__ */ Symbol.for("react.context"), Q = /* @__PURE__ */ Symbol.for("react.forward_ref"), b = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), Z = /* @__PURE__ */ Symbol.for("react.memo"), h = /* @__PURE__ */ Symbol.for("react.lazy"), y = /* @__PURE__ */ Symbol.for("react.activity"), U = /* @__PURE__ */ Symbol.for("react.client.reference"), F = A.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = Object.prototype.hasOwnProperty, W = Array.isArray, ee = console.createTask ? console.createTask : function() {
      return null;
    };
    A = {
      react_stack_bottom_frame: function(a) {
        return a();
      }
    };
    var le, te = {}, ae = A.react_stack_bottom_frame.bind(
      A,
      l
    )(), ge = ee(i(l)), he = {};
    ue.Fragment = p, ue.jsx = function(a, c, k) {
      var N = 1e4 > F.recentlyCreatedOwnerStacks++;
      return R(
        a,
        c,
        k,
        !1,
        N ? Error("react-stack-top-frame") : ae,
        N ? ee(i(a)) : ge
      );
    }, ue.jsxs = function(a, c, k) {
      var N = 1e4 > F.recentlyCreatedOwnerStacks++;
      return R(
        a,
        c,
        k,
        !0,
        N ? Error("react-stack-top-frame") : ae,
        N ? ee(i(a)) : ge
      );
    };
  })()), ue;
}
var Ae;
function We() {
  return Ae || (Ae = 1, process.env.NODE_ENV === "production" ? we.exports = qe() : we.exports = Ge()), we.exports;
}
var e = We();
const Me = Ze(
  void 0
), me = () => {
  const t = Ie(Me);
  if (!t)
    throw new Error("useUpload must be used within an UploadProvider");
  return t;
}, Je = ({
  labels: t,
  onCancelUpload: n,
  onContinue: o
}) => {
  const { icons: i } = me();
  return /* @__PURE__ */ e.jsx("div", { className: "fixed inset-0 z-[1100] flex items-center justify-center bg-black/35 px-4", children: /* @__PURE__ */ e.jsxs("div", { className: "w-full max-w-sm rounded-xl bg-white p-4 shadow-xl", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ e.jsx("img", { src: i.warning, className: "h-8 w-8", alt: "warning" }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("div", { className: "text-base font-semibold text-[#2a2a2a]", children: t.dialogCancelTitle }),
        /* @__PURE__ */ e.jsx("div", { className: "mt-1 text-sm text-[#6b7280]", children: t.dialogCancelMessage })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-4 flex justify-end gap-2", children: [
      /* @__PURE__ */ e.jsx(
        "button",
        {
          className: "rounded-lg bg-[#efefef] px-3 py-2 text-sm font-semibold text-[#2d2d2d]",
          onClick: n,
          children: t.buttons.cancelUpload
        }
      ),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "rounded-lg bg-[#3571de] px-3 py-2 text-sm font-semibold text-white",
          onClick: o,
          "aria-label": t.buttons.continueUpload,
          children: t.buttons.continueUpload
        }
      )
    ] })
  ] }) });
}, Se = ({
  progress: t,
  size: n = 28,
  strokeWidth: o = 3,
  className: i = ""
}) => {
  const s = (n - o) / 2, l = 2 * Math.PI * s, f = Math.min(100, Math.max(0, t)), g = l - f / 100 * l;
  return /* @__PURE__ */ e.jsxs("svg", { width: n, height: n, viewBox: `0 0 ${n} ${n}`, className: `block ${i}`, children: [
    /* @__PURE__ */ e.jsx(
      "circle",
      {
        cx: n / 2,
        cy: n / 2,
        r: s,
        fill: "none",
        stroke: "#e0e0e0",
        strokeWidth: o
      }
    ),
    /* @__PURE__ */ e.jsx(
      "circle",
      {
        cx: n / 2,
        cy: n / 2,
        r: s,
        fill: "none",
        stroke: "#3571de",
        strokeWidth: o,
        strokeDasharray: l,
        strokeDashoffset: g,
        strokeLinecap: "round",
        style: {
          transform: "rotate(-90deg)",
          transformOrigin: "center",
          transition: "stroke-dashoffset 350ms ease-in-out"
        }
      }
    )
  ] });
}, Fe = {
  root: "",
  trigger: "",
  triggerDropzone: "",
  triggerInput: "",
  triggerButton: "",
  popupOverlay: "",
  popupContainer: "",
  popupMinimized: "",
  popupActionPrimary: "",
  popupActionSecondary: ""
}, ke = (t) => ({
  ...Fe,
  ...t
}), E = (...t) => t.filter(Boolean).join(" "), X = ({
  content: t,
  children: n,
  side: o = "top",
  className: i,
  wrapperClassName: s = ""
}) => /* @__PURE__ */ e.jsxs("div", { className: E("group/tooltip relative inline-flex", s), children: [
  n,
  /* @__PURE__ */ e.jsx(
    "div",
    {
      className: E(
        "pointer-events-none absolute z-9999 flex items-center justify-center rounded-md bg-[#2c2c2c] px-2.5 py-1.5 text-xs font-medium text-slate-50 shadow-sm transition-opacity duration-200 whitespace-nowrap opacity-0 group-hover/tooltip:opacity-100! group-focus-within/tooltip:opacity-100!",
        o === "top" && "bottom-full mb-1.5 left-1/2 -translate-x-1/2",
        o === "bottom" && "top-full mt-1.5 left-1/2 -translate-x-1/2",
        o === "left" && "right-full mr-1.5 top-1/2 -translate-y-1/2",
        o === "right" && "left-full ml-1.5 top-1/2 -translate-y-1/2",
        i
      ),
      children: t
    }
  )
] }), Xe = (t) => t.length > 30 ? `${t.slice(0, 30)}...${t.slice(t.lastIndexOf("."))}` : t, Qe = (t) => t.length > 30 ? `${t.slice(0, 30)}...${t.slice(t.lastIndexOf(".") + 1)}` : t, se = "appearance-none border-0 !bg-transparent bg-transparent p-0 m-0 leading-none cursor-pointer", Ke = ({
  upload: t,
  labels: n,
  cancelFile: o,
  deleteFile: i,
  retryFile: s
}) => {
  const { icons: l } = me(), [f, g] = re(!1), v = t.status === "completed", w = t.status === "error", R = t.status === "cancelled", z = Xe(t.file.name);
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-end justify-between text-sm text-[#2c2c2c]", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex flex-col gap-1 flex-1 text-left", children: [
        /* @__PURE__ */ e.jsx(X, { content: t.file.name, side: "top", children: /* @__PURE__ */ e.jsx("div", { className: "truncate font-medium text-[#2c2c2c] max-w-full", children: z }) }),
        !v && !R && !w && /* @__PURE__ */ e.jsxs("div", { className: "flex items-center", children: [
          /* @__PURE__ */ e.jsx("div", { className: "mr-[26px] text-xs text-[#888]", children: n.uploadingProgress(t.progress) }),
          /* @__PURE__ */ e.jsx("div", { className: "pl-4 text-xs text-[#888]", children: t.progress === 0 ? n.yetToBeUploaded : n.timeRemaining(t.timeRemaining) })
        ] }),
        w && /* @__PURE__ */ e.jsx("div", { className: "text-xs text-[#ff0000]", children: n.uploadFailedShort }),
        R && /* @__PURE__ */ e.jsx("div", { className: "text-xs text-[#ff0000]", children: n.uploadCancelledShort })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-3", children: [
        t.status === "uploading" || t.status === "pending" ? /* @__PURE__ */ e.jsx(X, { content: n.buttons.cancelUpload, side: "top", children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "relative flex h-7 w-7 min-w-7 items-center justify-center",
            onMouseEnter: () => g(!0),
            onMouseLeave: () => g(!1),
            children: [
              /* @__PURE__ */ e.jsx(
                Se,
                {
                  progress: t.progress,
                  size: 28,
                  className: `transition-opacity duration-200 ${f ? "opacity-20" : "opacity-100"}`
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `${se} absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-200`,
                  style: {
                    opacity: f ? 1 : 0,
                    pointerEvents: f ? "auto" : "none"
                  },
                  onClick: () => o(t.id),
                  "aria-label": n.buttons.cancelUpload,
                  children: /* @__PURE__ */ e.jsx(
                    "img",
                    {
                      src: l.cancelHover,
                      alt: "Cancel",
                      className: "h-7 w-7 rounded-full"
                    }
                  )
                }
              )
            ]
          }
        ) }) : /* @__PURE__ */ e.jsxs("div", { className: "relative flex h-7 w-7 min-w-7 items-center justify-center", children: [
          (t.status === "error" || t.status === "cancelled") && /* @__PURE__ */ e.jsx(X, { content: n.buttons.retryUpload, side: "top", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `${se} flex h-7 w-7 min-w-7 items-center justify-center rounded-full transition-all duration-200 hover:bg-indigo-50!`,
              onClick: () => s(t.id),
              "aria-label": n.buttons.retryUpload,
              children: /* @__PURE__ */ e.jsx("img", { src: l.retry, alt: "Retry", className: "h-7 w-7" })
            }
          ) }),
          v && /* @__PURE__ */ e.jsx(
            "img",
            {
              src: l.uploadDone,
              alt: "upload_done",
              className: "h-7 w-7"
            }
          )
        ] }),
        !v && /* @__PURE__ */ e.jsx(X, { content: n.buttons.deleteUpload, side: "top", children: /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${se} flex h-7 w-7 min-w-7 items-center justify-center rounded-md transition-all duration-200 hover:bg-red-100!`,
            onClick: () => i(t.id),
            "aria-label": n.buttons.deleteUpload,
            children: /* @__PURE__ */ e.jsx(
              "img",
              {
                src: l.uploadDelete,
                alt: "Delete",
                className: "h-7 w-7"
              }
            )
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("hr", { className: "my-[12.5px] h-px w-full border-none bg-[#dadada]" })
  ] });
}, et = Te(Ke), tt = ({
  upload: t,
  labels: n,
  cancelFile: o,
  deleteFile: i,
  retryFile: s
}) => {
  const { icons: l } = me(), f = t.status === "completed", g = t.status === "error", v = t.status === "cancelled", w = Qe(t.file.name);
  return /* @__PURE__ */ e.jsx("div", { className: "border-b border-slate-200 py-3 last:border-b-0", children: /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1 flex flex-col gap-1", children: [
      /* @__PURE__ */ e.jsx(
        X,
        {
          content: t.file.name,
          side: "top",
          className: "max-w-[80vw] break-all text-center",
          children: /* @__PURE__ */ e.jsx("div", { className: "line-clamp-2 text-sm font-medium text-[#2a2a2a] text-left", children: w })
        }
      ),
      !g && !v && !f && /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 text-xs text-[#8f8f8f]", children: [
        /* @__PURE__ */ e.jsx("span", { children: n.uploadingProgress(t.progress) }),
        /* @__PURE__ */ e.jsx("span", { children: t.timeRemaining === "0s" ? n.yetToBeUploaded : n.timeRemaining(t.timeRemaining) })
      ] }),
      g && /* @__PURE__ */ e.jsx("div", { className: "text-xs text-[#ff0000]", children: n.fileUploadFailedMessage }),
      v && /* @__PURE__ */ e.jsx("div", { className: "text-xs text-[#ff0000]", children: n.uploadCancelledShort })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex h-9 w-[74px] items-center justify-end gap-2", children: [
      !f && !g && !v && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx(X, { content: n.buttons.cancelUpload, side: "top", children: /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${se} flex h-7 w-7 items-center justify-center rounded-md`,
            onClick: () => o(t.id),
            "aria-label": n.buttons.cancelUpload,
            children: /* @__PURE__ */ e.jsx(
              "img",
              {
                src: l.cancelHover,
                alt: "upload_cancel",
                className: "h-6 w-6"
              }
            )
          }
        ) }),
        /* @__PURE__ */ e.jsx("div", { className: "flex h-7 w-7 items-center justify-center", children: /* @__PURE__ */ e.jsx(Se, { progress: t.progress, size: 28 }) })
      ] }),
      f && /* @__PURE__ */ e.jsx("div", { className: "flex h-7 w-7 items-center justify-center", children: /* @__PURE__ */ e.jsx(
        "img",
        {
          src: l.uploadDone,
          alt: "upload_done",
          className: "h-7 w-7"
        }
      ) }),
      (g || v) && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx(X, { content: n.buttons.retryUpload, side: "top", children: /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${se} flex h-7 w-7 items-center justify-center rounded-md`,
            onClick: () => s(t.id),
            "aria-label": n.buttons.retryUpload,
            children: /* @__PURE__ */ e.jsx("img", { src: l.retry, alt: "retry", className: "h-7 w-7" })
          }
        ) }),
        /* @__PURE__ */ e.jsx(X, { content: n.buttons.deleteUpload, side: "top", children: /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${se} flex h-7 w-7 items-center justify-center rounded-md`,
            onClick: () => i(t.id),
            "aria-label": n.buttons.deleteUpload,
            children: /* @__PURE__ */ e.jsx(
              "img",
              {
                src: l.uploadDelete,
                alt: "delete",
                className: "h-7 w-7"
              }
            )
          }
        ) })
      ] })
    ] })
  ] }) });
}, at = Te(tt), rt = (t, n, o) => {
  const i = t.length, s = i > 0 && t.every((w) => w.status === "completed"), l = i > 0 && t.every((w) => w.status === "cancelled"), f = t.some((w) => w.status === "error"), g = n ? o.uploadingFiles(i) : l ? o.uploadCancelled : f ? o.uploadFailed : o.uploadComplete, v = n ? o.buttons.cancel : s ? o.buttons.close : o.buttons.clear;
  return {
    isAllCompleted: s,
    isAllCancelled: l,
    hasErrors: f,
    minimizedHeading: g,
    secondaryActionLabel: v
  };
}, Ue = () => typeof window < "u" ? window.innerWidth <= 600 : !1, Ee = "appearance-none border-0 !bg-[#e8e8e8] bg-[#e8e8e8] rounded-md px-4 py-2 text-sm font-medium text-[#2c2c2c] cursor-pointer transition-colors hover:!bg-[#d4d4d4] hover:bg-[#d4d4d4]", be = "appearance-none border-0 !bg-transparent bg-transparent p-0 m-0 leading-none cursor-pointer", nt = () => {
  const {
    uploads: t,
    isMinimized: n,
    isUploading: o,
    labels: i,
    icons: s,
    classNames: l,
    setMinimized: f,
    closePopup: g,
    cancelUploads: v,
    cancelFile: w,
    deleteFile: R,
    retryFile: z
  } = me(), [$, A] = re(Ue), [P, T] = re(!1), p = He(), S = G(null), j = p ? { duration: 0 } : { duration: 0.2, ease: "easeOut" };
  if (Ne(() => {
    if (typeof window > "u") return;
    const b = () => A(Ue());
    return window.addEventListener("resize", b), () => window.removeEventListener("resize", b);
  }, []), Ne(() => {
    if (n || t.length === 0) return;
    const b = S.current;
    if (!b) return;
    b.focus();
    const K = () => Array.from(
      b.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter((y) => !y.hasAttribute("disabled")), Z = (h) => {
      if (h.key === "Escape") {
        g();
        return;
      }
      if (h.key !== "Tab") return;
      const y = K();
      if (!y.length) return;
      const U = y[0], F = y[y.length - 1], V = document.activeElement;
      h.shiftKey && V === U ? (h.preventDefault(), F.focus()) : !h.shiftKey && V === F && (h.preventDefault(), U.focus());
    };
    return b.addEventListener("keydown", Z), () => b.removeEventListener("keydown", Z);
  }, [g, n, t.length]), t.length === 0) return null;
  const m = t.length, _ = rt(t, o, i), Q = () => {
    if (o) {
      v();
      return;
    }
    if (_.isAllCompleted) {
      g();
      return;
    }
    v();
  };
  return n && $ ? /* @__PURE__ */ e.jsx(oe, { mode: "wait", children: /* @__PURE__ */ e.jsx(
    J.div,
    {
      initial: p ? !1 : { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: p ? { opacity: 0 } : { opacity: 0, y: 16 },
      transition: j,
      className: E(
        "fixed bottom-[5%] left-1/2 z-[1000] w-[90%] -translate-x-1/2 rounded-t-[12px] rounded-b-none bg-white px-6 py-5 shadow-[0_0_24px_rgba(0,0,0,0.16)]",
        l.popupMinimized
      ),
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ e.jsx("div", { className: "text-xl font-bold text-[#2c2c2c]", children: _.minimizedHeading }),
          o && /* @__PURE__ */ e.jsx("div", { className: "rfu-dot-flashing" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: be,
              onClick: () => f(!1),
              "aria-label": i.buttons.maximize,
              title: i.buttons.maximize,
              children: /* @__PURE__ */ e.jsx("img", { src: s.maximize, alt: "Maximize", className: "h-5 w-5" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: be,
              title: i.buttons.cancelAll,
              onClick: () => T(!0),
              "aria-label": i.buttons.cancelAll,
              children: /* @__PURE__ */ e.jsx(
                "img",
                {
                  src: s.cancelAll,
                  alt: "cancel_all_image",
                  className: "h-5 w-5"
                }
              )
            }
          )
        ] })
      ] })
    },
    "mini-mobile"
  ) }) : n ? /* @__PURE__ */ e.jsx(oe, { mode: "wait", children: /* @__PURE__ */ e.jsx(
    J.div,
    {
      className: E(
        "fixed bottom-0 right-[10%] z-[1000] min-w-[300px] cursor-pointer rounded-t-[12px] rounded-b-none bg-white px-6 py-4 shadow-[0_0_24px_rgba(0,0,0,0.16)]",
        l.popupMinimized
      ),
      onClick: () => f(!1),
      initial: p ? !1 : { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: p ? { opacity: 0 } : { opacity: 0, y: 12 },
      transition: j,
      children: /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-6", children: [
        /* @__PURE__ */ e.jsx("div", { className: "text-lg font-bold leading-8 tracking-[0.54px] text-[#2c2c2c]", children: _.minimizedHeading }),
        o && /* @__PURE__ */ e.jsx("div", { className: "rfu-dot-flashing" })
      ] })
    },
    "mini-desktop"
  ) }) : $ ? /* @__PURE__ */ e.jsx(oe, { mode: "wait", children: /* @__PURE__ */ e.jsx(
    J.div,
    {
      className: E(
        "fixed inset-0 z-[999] bg-black/40",
        l.popupOverlay
      ),
      initial: p ? !1 : { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: j,
      children: /* @__PURE__ */ e.jsx("div", { className: "absolute inset-x-0 bottom-0", children: /* @__PURE__ */ e.jsxs(
        J.div,
        {
          ref: S,
          role: "dialog",
          "aria-modal": "true",
          tabIndex: -1,
          className: E(
            "w-screen bg-white shadow-[0_0_24px_rgba(0,0,0,0.16)]",
            l.popupContainer
          ),
          initial: p ? !1 : { y: 24, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: p ? { opacity: 0 } : { y: 24, opacity: 0 },
          transition: j,
          children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex w-full justify-end gap-4 px-6 py-3", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: be,
                  onClick: () => f(!0),
                  "aria-label": i.buttons.minimize,
                  title: i.buttons.minimize,
                  children: /* @__PURE__ */ e.jsx(
                    "img",
                    {
                      src: s.minimize,
                      alt: "minimize_image",
                      className: "h-5 w-5"
                    }
                  )
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: be,
                  onClick: () => T(!0),
                  "aria-label": i.buttons.cancelAll,
                  title: i.buttons.cancelAll,
                  children: /* @__PURE__ */ e.jsx(
                    "img",
                    {
                      src: s.cancelAll,
                      alt: "cancel_all_image",
                      className: "h-5 w-5"
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "mb-4 px-6", children: [
              /* @__PURE__ */ e.jsx("div", { className: "mb-2", children: /* @__PURE__ */ e.jsx("div", { className: "text-[18px] font-bold tracking-[0.54px] text-[#2c2c2c]", children: i.uploadingFiles(m) }) }),
              /* @__PURE__ */ e.jsx("div", { className: "text-sm text-[#2c2c2c]", children: i.resultsSubtitle })
            ] }),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                className: E(
                  "max-h-[45vh] overflow-auto px-6 pb-3",
                  m > 4 && "overflow-auto"
                ),
                children: /* @__PURE__ */ e.jsx(oe, { initial: !1, children: t.map((b) => /* @__PURE__ */ e.jsx(
                  J.div,
                  {
                    layout: !p,
                    initial: p ? !1 : { opacity: 0, y: 8, scale: 0.98 },
                    animate: { opacity: 1, y: 0, scale: 1 },
                    exit: p ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 },
                    transition: j,
                    children: /* @__PURE__ */ e.jsx(
                      at,
                      {
                        upload: b,
                        labels: i,
                        cancelFile: w,
                        deleteFile: R,
                        retryFile: z
                      }
                    )
                  },
                  b.id
                )) })
              }
            ),
            P && /* @__PURE__ */ e.jsx(
              Je,
              {
                labels: i,
                onCancelUpload: () => {
                  v(), T(!1);
                },
                onContinue: () => T(!1)
              }
            )
          ]
        }
      ) })
    },
    "mobile-overlay"
  ) }) : /* @__PURE__ */ e.jsx(oe, { mode: "wait", children: /* @__PURE__ */ e.jsx(
    J.div,
    {
      className: E(
        "fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4",
        l.popupOverlay
      ),
      initial: p ? !1 : { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: j,
      children: /* @__PURE__ */ e.jsxs(
        J.div,
        {
          ref: S,
          role: "dialog",
          "aria-modal": "true",
          tabIndex: -1,
          className: E(
            "flex flex-col gap-6 pb-7 min-w-[420px] max-w-[480px] rounded-[12px] bg-white px-6 py-3 shadow-[0_0_24px_rgba(0,0,0,0.16)]",
            l.popupContainer
          ),
          initial: p ? !1 : { opacity: 0, y: 8, scale: 0.98 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: p ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 },
          transition: j,
          children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex items-start", children: [
              /* @__PURE__ */ e.jsx("div", { className: "mr-4 mt-[0.2rem] shrink-0", children: /* @__PURE__ */ e.jsx("img", { src: s.artImport, alt: "upload", className: "h-8 w-8" }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col items-start justify-center gap-2.5", children: [
                /* @__PURE__ */ e.jsx("div", { className: "text-lg font-bold tracking-[0.54px] text-[#2c2c2c]", children: i.uploadingFiles(m) }),
                /* @__PURE__ */ e.jsx("div", { className: "text-sm text-[#2c2c2c]", children: i.resultsSubtitle })
              ] })
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: E(m > 4 && "h-[232px] overflow-auto"), children: /* @__PURE__ */ e.jsx(oe, { initial: !1, children: t.map((b) => /* @__PURE__ */ e.jsx(
              J.div,
              {
                layout: !p,
                initial: p ? !1 : { opacity: 0, y: 8, scale: 0.98 },
                animate: { opacity: 1, y: 0, scale: 1 },
                exit: p ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 },
                transition: j,
                children: /* @__PURE__ */ e.jsx(
                  et,
                  {
                    upload: b,
                    labels: i,
                    cancelFile: w,
                    deleteFile: R,
                    retryFile: z
                  }
                )
              },
              b.id
            )) }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: E(Ee, l.popupActionPrimary),
                  onClick: () => f(!0),
                  children: i.buttons.minimize
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: E(Ee, l.popupActionSecondary),
                  onClick: Q,
                  children: _.secondaryActionLabel
                }
              )
            ] })
          ]
        }
      )
    },
    "desktop-overlay"
  ) });
}, ye = {
  uploadingFiles: (t) => `Uploading ${t} Files`,
  uploadingProgress: (t) => `Uploading.. ${t}%`,
  timeRemaining: (t) => `${t} Remaining`,
  resultsSubtitle: "Results will be processed & transcribed in few minutes.",
  yetToBeUploaded: "Yet to be uploaded.",
  uploadComplete: "Upload Complete",
  uploadCancelled: "Upload Cancelled",
  uploadFailed: "Upload Failed",
  uploadCancelledShort: "Upload Cancelled",
  uploadFailedShort: "Upload Failed",
  fileUploadFailedMessage: "File couldn't be uploaded. Please retry or remove it.",
  dialogCancelTitle: "Cancel Upload",
  dialogCancelMessage: "Some files are still uploading. Would you like to cancel the upload?",
  buttons: {
    minimize: "Minimize",
    maximize: "Maximize",
    cancel: "Cancel",
    clear: "Clear",
    close: "Close",
    cancelAll: "Cancel All",
    continueUpload: "Continue Upload",
    cancelUpload: "Cancel Upload",
    retryUpload: "Retry Upload",
    deleteUpload: "Delete Upload"
  }
}, it = (t) => t ? {
  ...ye,
  ...t,
  buttons: {
    ...ye.buttons,
    ...t.buttons
  }
} : ye, ot = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='42'%20height='50'%20viewBox='0%200%2042%2050'%3e%3cg%20id='art_import'%20transform='translate(-41.899)'%3e%3cpath%20id='Path_17811'%20data-name='Path%2017811'%20d='M79.238,64.853v24.3a3.646,3.646,0,0,1-3.655,3.638H45.554A3.646,3.646,0,0,1,41.9,89.151V51.088a3.646,3.646,0,0,1,3.655-3.638h16.2Z'%20transform='translate(0%20-42.789)'%20fill='%23bed8fb'/%3e%3cpath%20id='Path_17812'%20data-name='Path%2017812'%20d='M93,45.339A3.646,3.646,0,0,1,89.349,41.7V3.638A3.646,3.646,0,0,1,93,0h16.2c2.785,0,17.487,14.632,17.487,17.4V41.7a3.646,3.646,0,0,1-3.655,3.638Z'%20transform='translate(-42.789)'%20fill='%23ddeafb'/%3e%3cpath%20id='Path_17813'%20data-name='Path%2017813'%20d='M295.08,17.518v1.549a5.906,5.906,0,0,0-5.905-5.905h-3.594A3.662,3.662,0,0,1,281.919,9.5V5.905A5.906,5.906,0,0,0,276.014,0h1.549A10.518,10.518,0,0,1,285,3.08l7,7A10.518,10.518,0,0,1,295.08,17.518Z'%20transform='translate(-211.181)'%20fill='%23bed8fb'/%3e%3cg%20id='Group_4547'%20data-name='Group%204547'%20transform='translate(57.078%2014.776)'%3e%3cpath%20id='Path_17814'%20data-name='Path%2017814'%20d='M201.309,165.173v10.705a.836.836,0,0,0,.836.836h5.619a.836.836,0,0,0,.836-.836V165.173h2.389a.836.836,0,0,0,.591-1.427l-5.337-5.337a1.822,1.822,0,0,0-2.576,0l-5.337,5.337a.836.836,0,0,0,.591,1.427Zm-2.87-9.7H211.47a1.629,1.629,0,0,0,1.629-1.629V153.8a1.629,1.629,0,0,0-1.629-1.629H198.438a1.629,1.629,0,0,0-1.629,1.629v.045A1.629,1.629,0,0,0,198.438,155.471Z'%20transform='translate(-196.809%20-152.167)'%20fill='%2380b4fb'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", st = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%3e%3cg%20id='ic_close'%20transform='translate(-321%20-400)'%3e%3crect%20id='Rectangle_3946'%20data-name='Rectangle%203946'%20width='24'%20height='24'%20transform='translate(321%20400)'%20fill='rgba(255,255,255,0)'/%3e%3cpath%20id='Path_18135'%20data-name='Path%2018135'%20d='M2.232-.163a.836.836,0,0,0,.382.214.867.867,0,0,0,.431,0,.786.786,0,0,0,.37-.21l4.578-4.58L12.567-.16a.788.788,0,0,0,.372.212.89.89,0,0,0,.432,0,.767.767,0,0,0,.377-.217.784.784,0,0,0,.212-.375.9.9,0,0,0,0-.429.776.776,0,0,0-.208-.372L9.178-5.925,13.753-10.5a.8.8,0,0,0,.211-.372.85.85,0,0,0,0-.429.806.806,0,0,0-.215-.374.8.8,0,0,0-.38-.218.9.9,0,0,0-.429,0,.754.754,0,0,0-.372.214L7.992-7.105,3.414-11.683a.748.748,0,0,0-.373-.211.931.931,0,0,0-.434,0,.754.754,0,0,0-.376.217.78.78,0,0,0-.209.375.919.919,0,0,0,0,.431.761.761,0,0,0,.205.369L6.806-5.925,2.228-1.338a.787.787,0,0,0-.209.368.882.882,0,0,0,0,.431A.764.764,0,0,0,2.232-.163Z'%20transform='translate(325.009%20417.921)'%20fill='%23313850'/%3e%3c/g%3e%3c/svg%3e", lt = "data:image/svg+xml,%3csvg%20id='ic_cancel_32'%20xmlns='http://www.w3.org/2000/svg'%20width='28'%20height='28'%20viewBox='0%200%2028%2028'%3e%3crect%20id='Rectangle_3884'%20data-name='Rectangle%203884'%20width='28'%20height='28'%20rx='4'%20fill='%23f5f5f5'/%3e%3cpath%20id='Path_18138'%20data-name='Path%2018138'%20d='M-5.9-.167a.836.836,0,0,0,.382.214.868.868,0,0,0,.431,0,.786.786,0,0,0,.37-.21L-.137-4.741,4.438-.164A.788.788,0,0,0,4.81.047a.891.891,0,0,0,.432,0,.767.767,0,0,0,.377-.217A.784.784,0,0,0,5.83-.543a.9.9,0,0,0,0-.429.776.776,0,0,0-.208-.372L1.049-5.927,5.624-10.5a.8.8,0,0,0,.211-.372.85.85,0,0,0,0-.429.806.806,0,0,0-.215-.374.8.8,0,0,0-.38-.218.9.9,0,0,0-.429,0,.754.754,0,0,0-.372.214L-.137-7.107l-4.578-4.576a.748.748,0,0,0-.373-.211.931.931,0,0,0-.434,0,.754.754,0,0,0-.376.217.779.779,0,0,0-.209.375.918.918,0,0,0,0,.431A.761.761,0,0,0-5.9-10.5l4.578,4.576L-5.9-1.341a.787.787,0,0,0-.209.368.881.881,0,0,0,0,.431A.763.763,0,0,0-5.9-.167Z'%20transform='translate(14%2020)'%20fill='%23313850'/%3e%3c/svg%3e", ct = "data:image/svg+xml,%3csvg%20id='ic_maximize'%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%3e%3crect%20id='Rectangle_3946'%20data-name='Rectangle%203946'%20width='24'%20height='24'%20fill='rgba(255,255,255,0)'/%3e%3crect%20id='Rectangle_3945'%20data-name='Rectangle%203945'%20width='20'%20height='12'%20rx='2'%20transform='translate(2%206.5)'%20fill='%23fff'%20stroke='%23787878'%20stroke-width='1'/%3e%3cline%20id='Line_823'%20data-name='Line%20823'%20x2='8'%20transform='translate(8%2010.5)'%20fill='none'%20stroke='%23787878'%20stroke-linecap='round'%20stroke-width='2'/%3e%3c/svg%3e", dt = "data:image/svg+xml,%3csvg%20id='ic_minimize'%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%3e%3crect%20id='Rectangle_3946'%20data-name='Rectangle%203946'%20width='24'%20height='24'%20fill='rgba(255,255,255,0)'/%3e%3crect%20id='Rectangle_3945'%20data-name='Rectangle%203945'%20width='20'%20height='12'%20rx='2'%20transform='translate(2%206.5)'%20fill='%23fff'%20stroke='%23787878'%20stroke-width='1'/%3e%3cline%20id='Line_823'%20data-name='Line%20823'%20x2='8'%20transform='translate(8%2014)'%20fill='none'%20stroke='%23787878'%20stroke-linecap='round'%20stroke-width='2'/%3e%3c/svg%3e", pt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%3e%3cg%20id='ic_upload_done'%20transform='translate(-591.899%20-5555)'%3e%3crect%20id='Rectangle_3929'%20data-name='Rectangle%203929'%20width='32'%20height='32'%20transform='translate(591.899%205555)'%20fill='%23fff'%20opacity='0'/%3e%3cpath%20id='Path_18067'%20data-name='Path%2018067'%20d='M1.748-6.75a8.568,8.568,0,0,0,.661,3.364A8.748,8.748,0,0,0,4.235-.631,8.477,8.477,0,0,0,6.944,1.225a8.235,8.235,0,0,0,3.309.669,8.207,8.207,0,0,0,3.3-.669A8.538,8.538,0,0,0,16.266-.631a8.643,8.643,0,0,0,1.826-2.755,8.621,8.621,0,0,0,.656-3.364,1.237,1.237,0,0,0-.341-.9A1.169,1.169,0,0,0,17.534-8a1.118,1.118,0,0,0-.855.348,1.267,1.267,0,0,0-.327.9,6.133,6.133,0,0,1-.474,2.409,6.273,6.273,0,0,1-1.312,1.977,6.1,6.1,0,0,1-1.943,1.332,5.894,5.894,0,0,1-2.37.479,5.905,5.905,0,0,1-2.375-.479A6.07,6.07,0,0,1,5.937-2.364,6.26,6.26,0,0,1,4.63-4.341,6.159,6.159,0,0,1,4.158-6.75,6.414,6.414,0,0,1,4.62-9.2,6.214,6.214,0,0,1,5.9-11.181a5.936,5.936,0,0,1,1.913-1.33,5.811,5.811,0,0,1,2.359-.479q.327,0,.63.026t.565.073L9.263-10.78a1.416,1.416,0,0,0-.241.351,1.008,1.008,0,0,0-.091.441,1.149,1.149,0,0,0,.341.842A1.121,1.121,0,0,0,10.1-8.8a1.068,1.068,0,0,0,.808-.327l3.816-3.921a1.282,1.282,0,0,0,.278-.41,1.236,1.236,0,0,0,.091-.477,1.216,1.216,0,0,0-.369-.882l-3.816-3.94a1.058,1.058,0,0,0-.808-.346,1.108,1.108,0,0,0-.829.351,1.189,1.189,0,0,0-.339.858,1.034,1.034,0,0,0,.089.439,1.351,1.351,0,0,0,.238.353l1.859,1.854q-.215-.038-.453-.062t-.49-.024a8.174,8.174,0,0,0-3.29.664A8.432,8.432,0,0,0,4.2-12.836,8.537,8.537,0,0,0,2.4-10.1,8.637,8.637,0,0,0,1.748-6.75Z'%20transform='translate(598.151%205580.106)'%20fill='%233571de'/%3e%3c/g%3e%3c/svg%3e", ut = "data:image/svg+xml,%3csvg%20id='ic_upload'%20xmlns='http://www.w3.org/2000/svg'%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%3e%3cg%20id='Group_1761'%20data-name='Group%201761'%3e%3crect%20id='Rectangle_1805'%20data-name='Rectangle%201805'%20width='32'%20height='32'%20fill='none'/%3e%3cg%20id='file_upload_black_24dp_1_'%20data-name='file_upload_black_24dp%20(1)'%20transform='translate(4%204)'%3e%3cg%20id='Group_5630'%20data-name='Group%205630'%3e%3crect%20id='Rectangle_4046'%20data-name='Rectangle%204046'%20width='24'%20height='24'%20fill='none'/%3e%3c/g%3e%3cg%20id='Group_5631'%20data-name='Group%205631'%3e%3cpath%20id='Path_18634'%20data-name='Path%2018634'%20d='M7.4,10H8.99v5a1,1,0,0,0,1,1h4a1,1,0,0,0,1-1V10h1.59a1,1,0,0,0,.71-1.71L12.7,3.7a1,1,0,0,0-1.41,0L6.7,8.29A1,1,0,0,0,7.4,10ZM5,19a1,1,0,0,0,1,1H18a1,1,0,0,0,0-2H6A1,1,0,0,0,5,19Z'%20fill='%23313850'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", ft = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%3e%3cg%20id='ic_upload_delete'%20transform='translate(-591.899%20-5555)'%3e%3crect%20id='Rectangle_3929'%20data-name='Rectangle%203929'%20width='32'%20height='32'%20transform='translate(591.899%205555)'%20fill='%23fff'%20opacity='0'/%3e%3cpath%20id='Path_18066'%20data-name='Path%2018066'%20d='M6.15,2.372H19.328a3.5,3.5,0,0,0,2.558-.842A3.4,3.4,0,0,0,22.739-1V-14.26a3.4,3.4,0,0,0-.853-2.526,3.5,3.5,0,0,0-2.558-.842H6.15a3.5,3.5,0,0,0-2.558.842,3.4,3.4,0,0,0-.853,2.526V-1A3.4,3.4,0,0,0,3.592,1.53,3.5,3.5,0,0,0,6.15,2.372Zm3.7-3.411a1.254,1.254,0,0,1-.891-.3,1.211,1.211,0,0,1-.348-.88l-.38-8.854H7.324a.464.464,0,0,1-.342-.136.451.451,0,0,1-.136-.331.482.482,0,0,1,.136-.348.455.455,0,0,1,.342-.141h2.694v-.9a1.476,1.476,0,0,1,.424-1.108,1.6,1.6,0,0,1,1.162-.413h2.26a1.633,1.633,0,0,1,1.173.413,1.456,1.456,0,0,1,.435,1.108v.9h2.672a.491.491,0,0,1,.353.141.43.43,0,0,1,.136.348.492.492,0,0,1-.147.331.464.464,0,0,1-.342.136h-.88l-.38,8.854a1.156,1.156,0,0,1-.348.88,1.278,1.278,0,0,1-.891.3Zm.967-1.738a.378.378,0,0,0,.288-.109.379.379,0,0,0,.1-.272L11-9.7a.356.356,0,0,0-.4-.391q-.413,0-.413.391l.228,6.54Q10.409-2.777,10.822-2.777Zm1.9,0q.424,0,.424-.38V-9.7q0-.391-.424-.391a.351.351,0,0,0-.4.391v6.54Q12.321-2.777,12.723-2.777Zm1.912,0q.413,0,.413-.38l.228-6.54a.351.351,0,0,0-.4-.391.362.362,0,0,0-.413.391l-.217,6.54a.379.379,0,0,0,.1.272A.378.378,0,0,0,14.635-2.777Zm-3.476-9.256h3.15v-.847a.45.45,0,0,0-.141-.348.523.523,0,0,0-.369-.13h-2.14a.508.508,0,0,0-.359.13.45.45,0,0,0-.141.348Z'%20transform='translate(595.16%205578.628)'%20fill='%23ed5e5e'/%3e%3c/g%3e%3c/svg%3e", mt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%3e%3cg%20id='ic_upload_done'%20transform='translate(-591.899%20-5555)'%3e%3crect%20id='Rectangle_3929'%20data-name='Rectangle%203929'%20width='32'%20height='32'%20transform='translate(591.899%205555)'%20fill='%23fff'%20opacity='0'/%3e%3cpath%20id='Path_18049'%20data-name='Path%2018049'%20d='M11.16,8.693a9.578,9.578,0,0,0,3.86-.787,10.246,10.246,0,0,0,3.191-2.167,10.19,10.19,0,0,0,2.162-3.186,9.621,9.621,0,0,0,.782-3.865,9.578,9.578,0,0,0-.787-3.86,10.309,10.309,0,0,0-2.167-3.2,10.059,10.059,0,0,0-3.191-2.162,9.687,9.687,0,0,0-3.86-.777,9.65,9.65,0,0,0-3.855.777A10.136,10.136,0,0,0,4.1-8.368a10.192,10.192,0,0,0-2.167,3.2,9.632,9.632,0,0,0-.782,3.86,9.567,9.567,0,0,0,.787,3.865A10.263,10.263,0,0,0,4.109,5.739,10.263,10.263,0,0,0,7.3,7.906,9.567,9.567,0,0,0,11.16,8.693ZM10.08,3.475a.978.978,0,0,1-.494-.124,1.461,1.461,0,0,1-.412-.371L6.765.026a1.04,1.04,0,0,1-.257-.659.852.852,0,0,1,.242-.612.8.8,0,0,1,.6-.252.854.854,0,0,1,.4.093,1.078,1.078,0,0,1,.355.329L10.038,1.4l4.086-6.557a.865.865,0,0,1,.741-.484.947.947,0,0,1,.612.221.713.713,0,0,1,.273.582.8.8,0,0,1-.077.335,2.3,2.3,0,0,1-.18.324L10.934,2.97A.971.971,0,0,1,10.08,3.475Z'%20transform='translate(596.744%205572.307)'%20fill='%2330b788'/%3e%3c/g%3e%3c/svg%3e", gt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='28'%20height='28'%20viewBox='0%200%2028%2028'%3e%3cg%20id='ic_warning'%20transform='translate(-262%20-5830)'%3e%3crect%20id='Rectangle_3426'%20data-name='Rectangle%203426'%20width='28'%20height='28'%20rx='6'%20transform='translate(262%205830)'%20fill='rgba(237,94,94,0)'/%3e%3cpath%20id='ic_warning-2'%20data-name='ic_warning'%20d='M4.463,20.993h15.01a2,2,0,0,0,1.724-3l-7.505-13a1.99,1.99,0,0,0-3.449,0l-7.505,13a2,2,0,0,0,1.724,3Zm7.505-7a1,1,0,0,1-1-1V11a1,1,0,1,1,1.993,0v2A1,1,0,0,1,11.969,14Zm1,4H10.972v-2h1.993Z'%20transform='translate(264%205831)'%20fill='%23ed5e5e'/%3e%3c/g%3e%3c/svg%3e", fe = {
  artImport: ot,
  cancelAll: st,
  cancelHover: lt,
  maximize: ct,
  minimize: dt,
  retry: pt,
  upload: ut,
  uploadDelete: ft,
  uploadDone: mt,
  warning: gt
}, ht = fe, xt = (t) => ({
  ...ht,
  ...t
}), wt = (t) => {
  if (!isFinite(t) || t < 0) return "Calculating...";
  const n = Math.floor(t / 6e4), o = Math.floor(t % 6e4 / 1e3);
  return n >= 1 ? `${n} min ${o} sec` : `${o} sec`;
}, ze = () => typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : Math.random().toString(36).substring(2), bt = (t) => t >= 500 || t === 429, Le = ({
  children: t,
  renderPopup: n = !0,
  uploadUrl: o,
  headers: i,
  concurrency: s = 2,
  requestTimeoutMs: l = 0,
  labels: f,
  icons: g,
  classNames: v,
  maxFileSizeBytes: w,
  allowedMimeTypes: R,
  allowedExtensions: z,
  onValidationError: $,
  onFileSuccess: A,
  onFileError: P,
  onAllComplete: T
}) => {
  const p = it(f), S = xt(g), j = ke(v), [m, _] = re([]), [Q, b] = re(!1), [K, Z] = re(!1), h = G({}), y = G({}), U = G({}), F = G({}), V = G(!1), W = G(0), ee = G(o ?? ""), le = q(
    (r) => {
      if (w && r.size > w)
        return {
          isValid: !1,
          reason: `File exceeds max size ${Math.round(w / (1024 * 1024))}MB`
        };
      if (R?.length && !R.includes(r.type))
        return {
          isValid: !1,
          reason: "File type is not allowed"
        };
      if (z?.length) {
        const d = r.name.includes(".") ? r.name.split(".").pop()?.toLowerCase() ?? "" : "";
        if (!z.map(
          (C) => C.replace(/^\./, "").toLowerCase()
        ).includes(d))
          return {
            isValid: !1,
            reason: "File extension is not allowed"
          };
      }
      return { isValid: !0 };
    },
    [z, R, w]
  ), te = q(
    (r) => (r?.trim() || o?.trim() || ee.current?.trim()) ?? "",
    [o]
  ), ae = q(
    async (r, d, x) => {
      const C = x?.uploadBatchId !== void 0 && W.current !== x.uploadBatchId, Y = x?.retryToken !== void 0 && F.current[r.id] !== x.retryToken;
      if (V.current || C || Y)
        return !1;
      _(
        (B) => B.map(
          (D) => D.id === r.id ? {
            ...D,
            status: "uploading",
            progress: 0,
            timeRemaining: "Calculating..."
          } : D
        )
      );
      const H = await new Promise((B) => {
        const D = new FormData();
        D.append("file", r.file);
        const L = new XMLHttpRequest();
        h.current[r.id] = L;
        const ce = Date.now(), ie = () => {
          const M = x?.uploadBatchId !== void 0 && W.current !== x.uploadBatchId, u = x?.retryToken !== void 0 && F.current[r.id] !== x.retryToken;
          return M || u || V.current;
        };
        L.upload.addEventListener("progress", (M) => {
          if (ie() || !M.lengthComputable) return;
          const u = Math.round(M.loaded / M.total * 100), O = M.loaded / Math.max(1, Date.now() - ce), de = (M.total - M.loaded) / O, ve = Date.now(), je = y.current[r.id] ?? 0, _e = U.current[r.id] ?? -1, $e = u !== _e;
          (u >= 100 || _e < 0 || ve - je >= 100 || $e && ve - je >= 50) && (y.current[r.id] = ve, U.current[r.id] = u, _(
            (Be) => Be.map(
              (xe) => xe.id === r.id && xe.status === "uploading" ? {
                ...xe,
                progress: u,
                timeRemaining: wt(de)
              } : xe
            )
          ));
        }), L.addEventListener("load", () => {
          if (ie()) {
            delete h.current[r.id], delete y.current[r.id], delete U.current[r.id], B({
              success: !1,
              transient: !1,
              aborted: !1,
              stale: !0
            });
            return;
          }
          const M = L.status >= 200 && L.status < 300;
          M && _(
            (u) => u.map((O) => O.id !== r.id || O.status !== "uploading" ? O : {
              ...O,
              status: "completed",
              progress: 100,
              timeRemaining: "Complete"
            })
          ), delete h.current[r.id], delete y.current[r.id], delete U.current[r.id], M && A?.(r, L), B({
            success: M,
            transient: !M && bt(L.status),
            aborted: !1,
            stale: !1
          });
        }), L.addEventListener("error", () => {
          if (ie()) {
            delete h.current[r.id], delete y.current[r.id], delete U.current[r.id], B({
              success: !1,
              transient: !1,
              aborted: !1,
              stale: !0
            });
            return;
          }
          delete h.current[r.id], delete y.current[r.id], delete U.current[r.id], B({
            success: !1,
            transient: !0,
            aborted: !1,
            stale: !1
          });
        }), L.addEventListener("timeout", () => {
          delete h.current[r.id], delete y.current[r.id], delete U.current[r.id], B({
            success: !1,
            transient: !0,
            aborted: !1,
            stale: !1
          });
        }), L.addEventListener("abort", () => {
          delete h.current[r.id], delete y.current[r.id], delete U.current[r.id], B({
            success: !1,
            transient: !1,
            aborted: !0,
            stale: !1
          });
        }), L.open("POST", d), L.timeout = l > 0 ? l : 0, i && Object.entries(i).forEach(([M, u]) => {
          L.setRequestHeader(M, u);
        }), L.send(D);
      });
      return H.stale ? !1 : H.success ? (delete F.current[r.id], !0) : (_(
        (B) => B.map(
          (D) => D.id === r.id && D.status === "uploading" ? { ...D, status: "error", timeRemaining: "Upload failed" } : D
        )
      ), P?.(
        r,
        H.aborted ? "Upload aborted" : "Upload failed"
      ), delete F.current[r.id], !1);
    },
    [i, P, A, l]
  ), ge = q(
    async (r, d) => {
      if (!r.length) return;
      const x = r.map((u) => ({
        file: u,
        validation: le(u)
      })), C = x.filter(
        ({ validation: u }) => u.isValid
      ), Y = x.filter(
        ({ validation: u }) => !u.isValid
      ), I = C.map(({ file: u }) => ({
        id: ze(),
        file: u,
        progress: 0,
        timeRemaining: "Calculating...",
        status: "pending"
      })), H = Y.map(({ file: u, validation: O }) => ({
        id: ze(),
        file: u,
        progress: 0,
        timeRemaining: O.reason ?? "Invalid file",
        status: "error"
      }));
      if (H.length > 0 && Y.forEach(({ file: u, validation: O }) => {
        $?.(u, O.reason ?? "Invalid file");
      }), _((u) => [...u, ...H, ...I]), b(!1), Z(!1), !I.length) return;
      const B = te(d);
      if (!B) {
        _(
          (u) => u.map(
            (O) => I.some((de) => de.id === O.id) ? {
              ...O,
              status: "error",
              timeRemaining: "Missing upload URL"
            } : O
          )
        ), I.forEach((u) => {
          P?.(u, "Missing upload URL");
        });
        return;
      }
      ee.current = B, V.current = !1;
      const D = W.current + 1;
      W.current = D;
      const L = Math.max(1, Math.min(s, I.length)), ce = [];
      let ie = 0;
      const M = async () => {
        for (; !V.current && W.current === D; ) {
          const u = ie;
          if (ie += 1, u >= I.length) return;
          const O = I[u], de = await ae(O, B, {
            uploadBatchId: D
          });
          ce.push(de);
        }
      };
      await Promise.all(Array.from({ length: L }, M)), T?.({
        total: I.length,
        completed: ce.filter(Boolean).length,
        failed: ce.filter((u) => !u).length,
        cancelled: V.current
      });
    },
    [
      s,
      ae,
      T,
      P,
      $,
      te,
      le
    ]
  ), he = q((r) => {
    const d = h.current[r];
    d && (d.abort(), delete h.current[r], delete y.current[r], delete U.current[r], delete F.current[r]), _(
      (x) => x.map(
        (C) => C.id === r ? {
          ...C,
          status: "cancelled",
          progress: 0,
          timeRemaining: "Cancelled"
        } : C
      )
    );
  }, []), a = q((r) => {
    const d = h.current[r];
    d && (d.abort(), delete h.current[r], delete y.current[r], delete U.current[r], delete F.current[r]), _((x) => x.filter((C) => C.id !== r));
  }, []), c = q(
    async (r, d) => {
      const x = m.find((I) => I.id === r);
      if (!x) return;
      const C = te(d);
      if (!C) {
        _(
          (I) => I.map(
            (H) => H.id === r ? {
              ...H,
              status: "error",
              timeRemaining: "Missing upload URL"
            } : H
          )
        ), P?.(x, "Missing upload URL");
        return;
      }
      ee.current = C, V.current = !1;
      const Y = (F.current[r] ?? 0) + 1;
      F.current[r] = Y, await ae(x, C, { retryToken: Y });
    },
    [ae, P, te, m]
  ), k = q(() => {
    V.current = !0, W.current += 1, Object.entries(h.current).forEach(([r, d]) => {
      d?.abort && d.abort(), delete h.current[r], delete y.current[r], delete U.current[r], delete F.current[r];
    }), _([]), Z(!1);
  }, []), N = q(() => {
    Z(!0), b(!1);
  }, []), ne = m.some(
    (r) => r.status === "uploading" || r.status === "pending"
  );
  return /* @__PURE__ */ e.jsxs(
    Me.Provider,
    {
      value: {
        uploads: m,
        isMinimized: Q,
        isUploading: ne,
        labels: p,
        icons: S,
        classNames: j,
        uploadFiles: ge,
        setMinimized: b,
        closePopup: N,
        cancelUploads: k,
        cancelFile: he,
        deleteFile: a,
        retryFile: c
      },
      children: [
        t,
        n && m.length > 0 && !K && /* @__PURE__ */ e.jsx(nt, {})
      ]
    }
  );
}, vt = ({
  uploadURL: t,
  form: n,
  className: o = "",
  accept: i,
  multiple: s,
  classNames: l,
  buttonText: f,
  inputLabel: g,
  cardTitle: v,
  cardSubtitle: w,
  dropzoneTitle: R,
  dropzoneHint: z
}) => {
  const { uploadFiles: $ } = me(), A = l ?? Fe, [P, T] = re(!1), p = G(null), S = async (m) => {
    m.length && await $(m, t);
  }, j = async (m) => {
    const _ = Array.from(m.target.files ?? []);
    p.current && (p.current.value = ""), await S(_);
  };
  return n === "input" ? /* @__PURE__ */ e.jsxs(
    "label",
    {
      className: E(
        "inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#2c2c2c]",
        o,
        A.triggerInput
      ),
      children: [
        /* @__PURE__ */ e.jsx("span", { children: g }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            ref: p,
            type: "file",
            className: "block",
            accept: i,
            multiple: s,
            onChange: j
          }
        )
      ]
    }
  ) : n === "button" ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: E(
        "inline-block",
        o,
        A.triggerButton
      ),
      children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            onClick: () => p.current?.click(),
            className: "appearance-none border-0 rounded-md bg-[#3571de] px-4 py-2 text-sm font-semibold text-white",
            children: f
          }
        ),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            ref: p,
            type: "file",
            className: "hidden",
            accept: i,
            multiple: s,
            onChange: j
          }
        )
      ]
    }
  ) : /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: E(
        "w-full rounded-[18px] border border-[#d8dee8] bg-white p-5 shadow-[0_2px_8px_rgba(16,24,40,0.06)] md:p-7",
        o,
        A.trigger
      ),
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "mx-auto flex max-w-[640px] flex-col items-center text-center", children: [
          /* @__PURE__ */ e.jsx("div", { className: "mb-4 flex h-[56px] w-[56px] items-center justify-center rounded-[14px] bg-[#eef3ff]", children: /* @__PURE__ */ e.jsx(
            "img",
            {
              src: fe.upload,
              alt: "Upload icon",
              className: "h-7 w-7"
            }
          ) }),
          /* @__PURE__ */ e.jsx("h2", { className: "text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0f2448] md:text-[36px]", children: v }),
          /* @__PURE__ */ e.jsx("p", { className: "mt-2 text-[15px] leading-[1.45] text-[#55688c] md:text-[16px]", children: w }),
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              role: "button",
              tabIndex: 0,
              className: E(
                "mt-7 w-full rounded-2xl border-2 border-dashed p-6 transition-colors md:p-8",
                P ? "border-[#3571de] bg-[#f0f6ff]" : "border-[#cfdaed] bg-[#f8fbff]",
                A.triggerDropzone
              ),
              onDragOver: (m) => {
                m.preventDefault(), T(!0);
              },
              onDragLeave: () => T(!1),
              onDrop: async (m) => {
                m.preventDefault(), T(!1), await S(Array.from(m.dataTransfer.files ?? []));
              },
              onClick: () => p.current?.click(),
              onKeyDown: (m) => {
                (m.key === "Enter" || m.key === " ") && (m.preventDefault(), p.current?.click());
              },
              "aria-label": R,
              children: [
                /* @__PURE__ */ e.jsx("div", { className: "mb-3 flex justify-center", children: /* @__PURE__ */ e.jsx(
                  "img",
                  {
                    src: fe.artImport,
                    alt: "File icon",
                    className: "h-10 w-10"
                  }
                ) }),
                /* @__PURE__ */ e.jsx("div", { className: "text-[22px] font-semibold leading-[1.2] text-[#0f2448] md:text-[24px]", children: R }),
                /* @__PURE__ */ e.jsx("div", { className: "mt-2 text-[13px] font-medium tracking-[0.04em] text-[#7b8fb2] md:text-[14px]", children: z })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            ref: p,
            type: "file",
            className: "hidden",
            accept: i,
            multiple: s,
            onChange: j
          }
        )
      ]
    }
  );
}, yt = (t) => t ? Array.isArray(t) ? t : t.split(",") : [], Oe = (t) => yt(t).map((n) => n.trim()).filter(Boolean), kt = (t) => Oe(t).join(","), De = (t) => {
  const n = Oe(t), o = n.filter((s) => s.startsWith(".")).map((s) => s.toLowerCase()), i = n.filter((s) => s.includes("/"));
  return {
    allowedExtensions: o.length ? o : void 0,
    allowedMimeTypes: i.length ? i : void 0
  };
}, Rt = ({
  uploadURL: t,
  headers: n,
  concurrency: o,
  requestTimeoutMs: i,
  form: s = "dropzone",
  className: l,
  acceptableFiles: f,
  multiple: g = !0,
  renderPopup: v = !0,
  labels: w,
  classNames: R,
  buttonText: z = "Upload Files",
  inputLabel: $ = "Choose files",
  cardTitle: A = "Upload Files",
  cardSubtitle: P = "Upload files and track progress in real time.",
  dropzoneTitle: T = "Click to upload or drag and drop",
  dropzoneHint: p = "Any file type",
  onFileSuccess: S,
  onFileError: j,
  onAllComplete: m,
  onValidationError: _
}) => {
  const Q = kt(f), b = ke(R), { allowedExtensions: K, allowedMimeTypes: Z } = De(f);
  return /* @__PURE__ */ e.jsx(
    Le,
    {
      renderPopup: v,
      uploadUrl: t,
      headers: n,
      concurrency: o,
      requestTimeoutMs: i,
      labels: w,
      icons: fe,
      classNames: b,
      allowedExtensions: K,
      allowedMimeTypes: Z,
      onFileSuccess: (h, y) => S?.(h.file, y),
      onFileError: (h, y, U) => j?.(h.file, y, U),
      onAllComplete: m,
      onValidationError: _,
      children: /* @__PURE__ */ e.jsx("div", { className: E(b.root), children: /* @__PURE__ */ e.jsx(
        vt,
        {
          uploadURL: t,
          form: s,
          className: E(l, b.trigger),
          classNames: b,
          accept: Q,
          multiple: g,
          buttonText: z,
          inputLabel: $,
          cardTitle: A,
          cardSubtitle: P,
          dropzoneTitle: T,
          dropzoneHint: p
        }
      ) })
    }
  );
}, Ct = ({
  children: t,
  uploadURL: n,
  headers: o,
  concurrency: i,
  requestTimeoutMs: s,
  renderPopup: l = !1,
  labels: f,
  classNames: g,
  acceptableFiles: v,
  maxFileSizeBytes: w,
  onValidationError: R,
  onFileSuccess: z,
  onFileError: $,
  onAllComplete: A
}) => {
  const P = ke(g), { allowedExtensions: T, allowedMimeTypes: p } = De(v);
  return /* @__PURE__ */ e.jsx(
    Le,
    {
      renderPopup: l,
      uploadUrl: n,
      headers: o,
      concurrency: i,
      requestTimeoutMs: s,
      labels: f,
      icons: fe,
      classNames: P,
      maxFileSizeBytes: w,
      allowedExtensions: T,
      allowedMimeTypes: p,
      onValidationError: R,
      onFileSuccess: (S, j) => z?.(S.file, j),
      onFileError: (S, j, m) => $?.(S.file, j, m),
      onAllComplete: A,
      children: t
    }
  );
}, Pe = "react-file-upload-tailwind-stylesheet";
if (typeof document < "u" && !document.getElementById(Pe)) {
  const t = document.createElement("style");
  t.id = Pe, t.textContent = Ye, document.head.appendChild(t);
}
export {
  Rt as FileUpload,
  nt as FileUploadPopup,
  Ct as FileUploadProvider,
  vt as FileUploadTrigger,
  me as useFileUpload
};
