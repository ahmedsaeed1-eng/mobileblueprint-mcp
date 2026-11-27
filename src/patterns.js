export const VERSION='0.1.0';
export const PATTERNS=['dashboard','settings','list','empty','loading','error','form','chat','navigation'];
export const STATES=['default','empty','loading','error'];
export const THEMES=['light','dark'];
export const LOCALES=['en','ar'];
export const FRAMEWORKS=['flutter','react-native'];
const text={
  dashboard:{title:['Overview','نظرة عامة'],summary:['Your workspace at a glance','مساحة عملك في لمحة']},
  settings:{title:['Settings','الإعدادات'],summary:['Manage your application preferences','إدارة تفضيلات التطبيق']},
  list:{title:['Your items','عناصرك'],summary:['Browse your collected items','تصفح العناصر المحفوظة']},
  empty:{title:['No items yet','لا توجد عناصر بعد'],summary:['Start with a new item when you are ready.','ابدأ بإضافة عنصر جديد عندما تكون جاهزاً.']},
  loading:{title:['Loading content','جارٍ تحميل المحتوى'],summary:['Content will appear here shortly.','سيظهر المحتوى هنا بعد قليل.']},
  error:{title:['Could not load content','تعذر تحميل المحتوى'],summary:['Try again when you are ready.','حاول مرة أخرى عندما تكون جاهزاً.']},
  form:{title:['Edit details','تعديل التفاصيل'],summary:['Review the information before saving.','راجع المعلومات قبل الحفظ.']},
  chat:{title:['Conversation','المحادثة'],summary:['Example messages and composer layout','رسائل نموذجية وتخطيط محرر الرسائل']},
  navigation:{title:['Explore','استكشاف'],summary:['Quick access to main sections','وصول سريع إلى الأقسام الرئيسية']}
};
export const T={
 en:{activity:'Recent activity',overview:'Overview',total:'Total items',active:'Active items',new:'New item',updated:'Updated today',recent:'Recent update',preferences:'Preferences',notifications:'Notifications',appearance:'Appearance',language:'Language',account:'Profile',accountDescription:'Personal information',items:'Items',first:'First item',second:'Second item',third:'Third item',details:'Item details',search:'Search items',retry:'Retry',name:'Name',description:'Description',save:'Save changes',cancel:'Cancel',required:'Required',message:'Write a message',send:'Send',msg1:'Hello! Are we ready?',msg2:'Yes, let’s review the next steps.',home:'Home',explore:'Explore',saved:'Saved',profile:'Profile',loading:'Loading…',empty:'No items yet',error:'Something went wrong'},
 ar:{activity:'النشاط الأخير',overview:'نظرة عامة',total:'إجمالي العناصر',active:'العناصر النشطة',new:'عنصر جديد',updated:'تم التحديث اليوم',recent:'تحديث حديث',preferences:'التفضيلات',notifications:'الإشعارات',appearance:'المظهر',language:'اللغة',account:'الملف الشخصي',accountDescription:'المعلومات الشخصية',items:'العناصر',first:'العنصر الأول',second:'العنصر الثاني',third:'العنصر الثالث',details:'تفاصيل العنصر',search:'ابحث في العناصر',retry:'إعادة المحاولة',name:'الاسم',description:'الوصف',save:'حفظ التغييرات',cancel:'إلغاء',required:'مطلوب',message:'اكتب رسالة',send:'إرسال',msg1:'مرحباً! هل نحن جاهزون؟',msg2:'نعم، لنراجع الخطوات التالية.',home:'الرئيسية',explore:'استكشاف',saved:'المحفوظات',profile:'الحساب',loading:'جارٍ التحميل…',empty:'لا توجد عناصر بعد',error:'حدث خطأ ما'}
};
const polar={
 light:{surface:'#FFFFFF',background:'#F4F6FA',text:'#17253A',muted:'#46566D',accent:'#164E91',onAccent:'#FFFFFF',border:'#748198',success:'#146B43',danger:'#B42318'},
 dark:{surface:'#18273B',background:'#0F1929',text:'#F3F6FC',muted:'#B5C3D8',accent:'#A0C8FF',onAccent:'#142D50',border:'#8092A9',success:'#90E1B8',danger:'#FFB4AC'}
};
const component=(id,type,label,props={})=>({id,type,label,...props});
const action=(id,label,extra={})=>component(id,'button',label,{role:'button',minTouchSize:48,...extra});
const input=(id,label,placeholder,extra={})=>component(id,'input',label,{role:'textField',minTouchSize:48,placeholder,...extra});
const row=(id,label,description,extra={})=>component(id,'row',label,{role:'text',description,...extra});
const heading=(id,label)=>component(id,'heading',label,{role:'heading'});
const navigation=l=>component('tabs','navigation',l.home,{role:'tabList',minTouchSize:48,items:[l.home,l.explore,l.saved,l.profile],selectedIndex:0});
function defaults(p,l){
  switch(p){
   case'dashboard':return [heading('summary',l.overview),component('metrics','metricGroup',l.overview,{items:[{label:l.total,value:'12'},{label:l.active,value:'5'}]}),heading('activity',l.activity),row('recent',l.recent,l.updated),action('create',l.new,{variant:'primary'})];
   case'settings':return [heading('account-heading',l.account),row('account',l.account,l.accountDescription,{role:'button',minTouchSize:48}),heading('preferences',l.preferences),component('notification-toggle','toggle',l.notifications,{role:'switch',minTouchSize:48,value:false}),row('appearance',l.appearance,'',{role:'button',minTouchSize:48}),row('language',l.language,'',{role:'button',minTouchSize:48})];
   case'list':return [input('search',l.search,l.search),heading('items',l.items),row('first',l.first,l.details,{role:'button',minTouchSize:48}),row('second',l.second,l.details,{role:'button',minTouchSize:48}),row('third',l.third,l.details,{role:'button',minTouchSize:48}),action('create',l.new,{variant:'primary'})];
   case'form':return [input('name',l.name,l.name,{required:true,helperText:l.required}),input('description',l.description,l.description,{multiline:true}),action('save',l.save,{variant:'primary'}),action('cancel',l.cancel,{variant:'secondary'})];
   case'chat':return [component('message-1','message',l.msg1,{direction:'incoming',role:'text'}),component('message-2','message',l.msg2,{direction:'outgoing',role:'text'}),input('composer',l.message,l.message,{multiline:true}),action('send',l.send,{variant:'primary'})];
   case'navigation':return [heading('home',l.overview),row('explore',l.explore,l.details,{role:'button',minTouchSize:48}),row('saved',l.saved,l.details,{role:'button',minTouchSize:48}),navigation(l)];
   default:return [];
  }
}
function stateComponents(state,l,copy){
 switch(state){
 case'empty':return [component('empty-state','state',copy.title,{description:copy.summary,role:'status',state:'empty'}),action('create',l.new,{variant:'primary'})];
 case'loading':return [component('loading-state','state',copy.title,{description:copy.summary,role:'status',state:'loading',busy:true})];
 case'error':return [component('error-state','state',copy.title,{description:copy.summary,role:'alert',state:'error'}),action('retry',l.retry,{variant:'primary'})];
 }
}
export function createSpec({pattern,locale='en',theme='light',width=390,state='default'}){
 const language=locale==='ar'?1:0,l=T[locale], isState=['empty','loading','error'].includes(pattern), finalState=isState?pattern:state;
 const resolved=finalState==='default'?pattern:finalState;
 const copy={title:text[resolved].title[language],summary:text[resolved].summary[language]};
 const components=finalState==='default'?defaults(pattern,l):stateComponents(finalState,l,copy);
 const margin=width>=600?32:width>=400?24:16;
 const layout={unit:'logical pixels (dp/pt)',viewportWidth:width,contentWidth:Math.min(width-2*margin,640),margin,spacing:8,columns:width>=600&&pattern==='dashboard'&&finalState==='default'?2:1,scroll:true,safeArea:true,footer:'Use safe-area inset and avoid overlapping content.'};
 return {
   schemaVersion:1,pattern,state:finalState,locale,direction:locale==='ar'?'rtl':'ltr',theme,...copy,
   layout,tokens:{colors:{...polar[theme]},space:{xs:4,sm:8,md:16,lg:24,xl:32},radius:{sm:8,md:12,lg:20},type:{heading:{size:24,lineHeight:32,weight:700},body:{size:16,lineHeight:24,weight:400},label:{size:14,lineHeight:20,weight:600}},touchTarget:48},
   components,
   accessibility:{minTouchTarget:48,focusOrder:components.filter(c=>['button','textField','switch','tabList'].includes(c.role)).map(c=>c.id),directionalSpacing:'Use leading/trailing or start/end padding; never hardcode left/right.',textScaling:'Allow text wrapping and test at 200% user font scale.',contrast:'Use text/muted on surface or background; onAccent on accent. Validate any modified palette.',labels:'Use visible labels on inputs, announced error/status messages, and descriptive names for icon-only controls.',motion:'Avoid mandatory motion; respect reduced motion and use a static progress label.'},
   states:{default:'Show available content with expected reading and focus order.',empty:'Provide brief context and a relevant next step.',loading:'Provide a textual loading status; never rely on animation alone.',error:'Use a visible nontechnical message and a clear retry affordance. Do not lose entered values.'},
   frameworkHints:{flutter:'Use SafeArea, Directionality, flexible scrolling, TextFormField with visible label and Semantics where needed.',reactNative:'Use SafeAreaView or your app’s safe-area solution, ScrollView, accessibilityLabel, directional padding and test font scaling.'},
   notes:['This is an original static blueprint using illustrative content, not a pixel-exact design or validated app.','Buttons, navigation and fields describe presentation only; wire business behavior separately.','Validate the finished app with real devices and assistive technologies.']
 };
}
export function listPatterns(){return PATTERNS.map(id=>({id,title:text[id].title[0],description:text[id].summary[0],supportedStates:['empty','loading','error'].includes(id)?[id]:[...STATES]}));}
