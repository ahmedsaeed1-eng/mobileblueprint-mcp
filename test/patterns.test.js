import test from 'node:test';
import assert from 'node:assert/strict';
import {PATTERNS,STATES,LOCALES,THEMES,createSpec,listPatterns} from '../src/patterns.js';
import {makeSnippet} from '../src/snippets.js';
function luminance(hex){
 const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
 return 0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2];
}
function contrast(a,b){const x=luminance(a), y=luminance(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
test('nine design patterns offer a default or applicable built-in state',()=>{
 assert.equal(listPatterns().length,9);
 assert.deepEqual(listPatterns().find(x=>x.id==='error').supportedStates,['error']);
});
test('all 432 screen scenarios are deterministic, bounded and maintain focus order',()=>{
 for(const pattern of PATTERNS)for(const state of STATES)for(const locale of LOCALES)for(const theme of THEMES)for(const width of [320,390,768]){
  const args={pattern,state,locale,theme,width};
  const spec=createSpec(args);
  assert.deepEqual(createSpec(args),spec);
  assert.equal(spec.direction,locale==='ar'?'rtl':'ltr');
  assert.equal(spec.layout.viewportWidth,width);
  assert(spec.layout.contentWidth+2*spec.layout.margin<=width);
  assert(spec.components.length>0);
  assert.equal(new Set(spec.components.map(c=>c.id)).size,spec.components.length);
  for(const item of spec.components.filter(c=>['button','textField','switch','tabList'].includes(c.role))){assert(item.minTouchSize>=48);assert(spec.accessibility.focusOrder.includes(item.id));}
  if(['error','empty','loading'].includes(state)&&!['error','empty','loading'].includes(pattern))assert.equal(spec.state,state);
  if(spec.state==='loading')assert.equal(spec.components[0].busy,true);
 }
});
test('normal-text color token pairs satisfy WCAG AA contrast in both themes',()=>{
 for(const theme of THEMES){
 const {colors:c}=createSpec({pattern:'dashboard',theme}).tokens;
 for(const [a,b] of [['text','surface'],['text','background'],['muted','surface'],['muted','background'],['onAccent','accent']])assert(contrast(c[a],c[b])>=4.5,`contrast failed for ${theme}/${a}/${b}`);
 }
});
test('state and locale examples include meaningful static copy',()=>{
 const ar=createSpec({pattern:'form',locale:'ar'});
 assert.equal(ar.components[0].label,'الاسم');assert.equal(ar.components[0].required,true);
 const error=createSpec({pattern:'chat',state:'error'});
 assert.equal(error.components[0].role,'alert');assert.equal(error.components[1].label,'Retry');
});
test('static snippets represent every pattern without importing remote or executing project code',()=>{
 for(const framework of ['flutter','react-native'])for(const pattern of PATTERNS)for(const state of STATES)for(const locale of LOCALES)for(const theme of THEMES){
 const a=makeSnippet({framework,pattern,state,locale,theme,width:390});assert(a.code.length>100);
 assert.equal(a.direction,locale==='ar'?'rtl':'ltr');
 assert.doesNotMatch(a.code,/https?:\/\/|fetch\(|XMLHttpRequest|child_process|eval\(/);
 if(framework==='flutter'){assert.match(a.code,/class BlueprintScreen/);assert.match(a.code,/SafeArea/);assert.match(a.code,new RegExp('TextDirection.'+a.direction));}
 else{assert.match(a.code,/export function BlueprintScreen/);assert.match(a.code,/ScrollView/);}
 }
});

test('returned token and supported-state collections do not mutate future blueprints',()=>{
 const a=createSpec({pattern:'dashboard'});
 const original=a.tokens.colors.accent;
 a.tokens.colors.accent='#000000';
 assert.equal(createSpec({pattern:'dashboard'}).tokens.colors.accent,original);
 const patterns=listPatterns();
 patterns[0].supportedStates.length=0;
 assert.deepEqual(listPatterns()[0].supportedStates,['default','empty','loading','error']);
});

test('Flutter dashboard metrics use runtime constraints at both preview widths',()=>{
 for(const width of [320,768]){
  const {code}=makeSnippet({framework:'flutter',pattern:'dashboard',width});
  assert.match(code,/LayoutBuilder\(builder: \(context, constraints\) => constraints.maxWidth >= 480 \? Row\(/);
  assert(Number(code.match(/BoxConstraints\(maxWidth: (\d+)\)/)[1]) >= 640);
  assert.match(code,/: Column\(crossAxisAlignment: CrossAxisAlignment.stretch/);
 }
});
