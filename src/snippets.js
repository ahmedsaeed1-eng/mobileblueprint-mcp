import {createSpec} from './patterns.js';
const dart=s=>"'"+String(s).replaceAll('\\','\\\\').replaceAll("'","\\'").replaceAll('$','\\$').replaceAll('\n','\\n').replaceAll('\r','')+"'";
const js=s=>JSON.stringify(String(s));
function color(s){return 'Color(0xFF'+s.slice(1)+')';}
function flutterWidget(c,s){
 const l=dart(c.label);
 switch(c.type){
  case'heading':return 'Text('+l+', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700))';
  case'row':return 'Card(child: ConstrainedBox(constraints: const BoxConstraints(minHeight: 48), child: ListTile(title: Text('+l+'), subtitle: '+(c.description?'Text('+dart(c.description)+')':'null')+', onTap: '+(c.role==='button'?'() {}':'null')+')))';
  case'button':return 'ConstrainedBox(constraints: const BoxConstraints(minHeight: 48, minWidth: double.infinity), child: '+(c.variant==='secondary'?'OutlinedButton':'FilledButton')+'(onPressed: () {}, child: Text('+l+')))';
  case'input':return 'TextField(readOnly: true, minLines: '+(c.multiline?2:1)+', maxLines: '+(c.multiline?4:1)+', decoration: InputDecoration(border: const OutlineInputBorder(), labelText: '+l+', hintText: '+dart(c.placeholder)+', helperText: '+(c.helperText?dart(c.helperText):'null')+'))';
  case'toggle':return 'SwitchListTile(title: Text('+l+'), value: '+c.value+', onChanged: null)';
  case'metricGroup':{
   const cards=c.items.map(item=>'Card(child: Padding(padding: const EdgeInsets.all(16), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('+dart(item.label)+', softWrap: true), Text('+dart(item.value)+', style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w700))])))');
   const stacked='Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: ['+cards.join(',')+'])';
   const sideBySide='Row(children: ['+cards.map(x=>'Expanded(child: '+x+')').join(', const SizedBox(width: 8), ')+'])';
   // Measure render constraints, not the preview width used for the blueprint.
   return 'LayoutBuilder(builder: (context, constraints) => constraints.maxWidth >= 480 ? '+sideBySide+' : '+stacked+')';
  }
  case'message':return 'Align(alignment: AlignmentDirectional.'+(c.direction==='outgoing'?'centerEnd':'centerStart')+', child: Card(child: Padding(padding: const EdgeInsets.all(16), child: Text('+l+'))))';
  case'state':return 'Semantics(liveRegion: true, child: Card(child: Padding(padding: const EdgeInsets.all(20), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('+l+', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 20)), const SizedBox(height: 8), Text('+dart(c.description)+')]))))';
  case'navigation':return 'Wrap(spacing: 8, runSpacing: 8, children: ['+c.items.map((x,i)=>'ConstrainedBox(constraints: const BoxConstraints(minHeight: 48), child: '+(i===c.selectedIndex?'FilledButton':'OutlinedButton')+'(onPressed: () {}, child: Text('+dart(x)+')))').join(',')+'])';
  default:return 'Text('+l+')';
 }
}
function flutter(s){
 const c=s.tokens.colors;
 const children=s.components.map(c=>flutterWidget(c,s)).join(',\n          const SizedBox(height: 12),\n          ');
 return `// Static UI starter only. No navigation, state changes, network, or data actions.
import 'package:flutter/material.dart';

class BlueprintScreen extends StatelessWidget {
  const BlueprintScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: ${color(c.accent)},
      brightness: Brightness.${s.theme},
    ).copyWith(primary: ${color(c.accent)}, onPrimary: ${color(c.onAccent)}, surface: ${color(c.surface)}, onSurface: ${color(c.text)}, outline: ${color(c.border)});
    return Theme(
      data: ThemeData(
        colorScheme: colorScheme,
        scaffoldBackgroundColor: ${color(c.background)},
        useMaterial3: true,
      ),
      child: Directionality(
        textDirection: TextDirection.${s.direction},
        child: Scaffold(
          appBar: AppBar(title: Text(${dart(s.title)})),
          body: SafeArea(
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: ${s.layout.columns === 2 || s.components.some(c => c.type === 'metricGroup') ? 640 + 2*s.layout.margin : s.layout.contentWidth+2*s.layout.margin}),
                child: ListView(
                  padding: const EdgeInsets.symmetric(horizontal: ${s.layout.margin}, vertical: 16),
                  children: [
                    Text(${dart(s.summary)}, style: const TextStyle(fontSize: 16)),
                    const SizedBox(height: 16),
                    ${children}
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
`;
}
function rnWidget(c,s){
 const l=js(c.label),description=c.description?'<Text style={styles.muted}>{'+js(c.description)+'}</Text>':'';
 switch(c.type){
 case'heading':return '<Text key='+js(c.id)+' accessibilityRole="header" style={styles.heading}>{'+l+'}</Text>';
 case'row':{const tag=c.role==='button'?'Pressable':'View';const props=c.role==='button'?' accessibilityRole="button" accessibilityLabel={'+l+'} onPress={()=>{}}':'';return '<'+tag+' key='+js(c.id)+props+' style={styles.card}><Text style={styles.body}>{'+l+'}</Text>'+description+'</'+tag+'>';}
 case'input':return '<View key='+js(c.id)+' style={styles.field}><Text style={styles.label}>{'+l+'}</Text><TextInput accessibilityLabel={'+l+'} editable={false} multiline={'+Boolean(c.multiline)+'} placeholder={'+js(c.placeholder)+'} placeholderTextColor={tokens.muted} style={styles.input} />'+(c.helperText?'<Text style={styles.muted}>{'+js(c.helperText)+'}</Text>':'')+'</View>';
 case'button':return '<Pressable key='+js(c.id)+' accessibilityRole="button" accessibilityLabel={'+l+'} onPress={()=>{}} style={'+(c.variant==='secondary'?'styles.secondary':'styles.button')+'}><Text style={'+(c.variant==='secondary'?'styles.label':'styles.buttonLabel')+'}>{'+l+'}</Text></Pressable>';
 case'toggle':return '<View key='+js(c.id)+' style={styles.card}><Text style={styles.body}>{'+l+'}</Text><Switch accessibilityLabel={'+l+'} disabled value={'+c.value+'}/></View>';
 case'metricGroup':return '<View key='+js(c.id)+' style={[styles.metrics,{flexDirection:'+js(s.layout.columns===2?'row':'column')+'}]}>'+c.items.map((item,i)=>'<View key="'+i+'" style={[styles.card,{flex:1}]}><Text style={styles.label}>{'+js(item.label)+'}</Text><Text style={styles.heading}>{'+js(item.value)+'}</Text></View>').join('')+'</View>';
 case'message':return '<View key='+js(c.id)+' style={[styles.card,{alignSelf:'+js(c.direction==='outgoing'?'flex-end':'flex-start')+'}]}><Text style={styles.body}>{'+l+'}</Text></View>';
 case'state':return '<View key='+js(c.id)+' style={styles.card} accessibilityRole="'+(c.state==='error'?'alert':'text')+'" accessibilityLiveRegion="polite"><Text style={styles.heading}>{'+l+'}</Text>'+description+'</View>';
 case'navigation':return '<View key='+js(c.id)+' style={styles.metrics} accessibilityRole="tablist">'+c.items.map((item,i)=>'<Pressable key="'+i+'" accessibilityRole="tab" accessibilityState={{selected:'+String(i===c.selectedIndex)+'}} onPress={()=>{}} style={styles.secondary}><Text style={styles.label}>{'+js(item)+'}</Text></Pressable>').join('')+'</View>';
 default:return '<Text key='+js(c.id)+' style={styles.body}>{'+l+'}</Text>';
 }
}
function reactNative(s){
 const c=s.tokens.colors;
 const tokens=JSON.stringify(c,null,2);
 const children=s.components.map(c=>rnWidget(c,s)).join('\n        ');
 return `// Static UI starter: no network, persistence, navigation, or real actions.
// Integrate with your app's safe-area implementation before release.
import React from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, Switch } from 'react-native';
const tokens = ${tokens};

export function BlueprintScreen() {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text accessibilityRole="header" style={styles.title}>${'{'+js(s.title)+'}'}</Text>
        <Text style={styles.muted}>${'{'+js(s.summary)+'}'}</Text>
        ${children}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  screen:{ flex:1, backgroundColor:tokens.background, direction:${js(s.direction)} },
  content:{ width:'100%', maxWidth:${s.layout.contentWidth+2*s.layout.margin}, alignSelf:'center', paddingHorizontal:${s.layout.margin}, paddingVertical:16, gap:12 },
  title:{ fontSize:24, lineHeight:32, fontWeight:'700', color:tokens.text },
  heading:{ fontSize:20, lineHeight:28, fontWeight:'700', color:tokens.text },
  body:{ fontSize:16, lineHeight:24, color:tokens.text },
  label:{ fontSize:14, lineHeight:20, fontWeight:'600', color:tokens.text },
  muted:{ fontSize:14, lineHeight:20, color:tokens.muted },
  field:{ gap:8 },
  input:{ fontSize:16, minHeight:48, borderColor:tokens.border, borderWidth:1, borderRadius:12, padding:12, color:tokens.text, backgroundColor:tokens.surface, textAlign:${js(s.direction==='rtl'?'right':'left')} },
  card:{ minHeight:48, borderRadius:12, padding:16, gap:8, backgroundColor:tokens.surface },
  button:{ minHeight:48, borderRadius:12, backgroundColor:tokens.accent, justifyContent:'center', alignItems:'center', padding:12 },
  secondary:{ minHeight:48, borderRadius:12, borderWidth:1, borderColor:tokens.border, justifyContent:'center', alignItems:'center', padding:12 },
  buttonLabel:{ fontSize:16, lineHeight:24, fontWeight:'600', color:tokens.onAccent },
  metrics:{ gap:8, flexWrap:'wrap' }
});
`;
}
export function makeSnippet({framework,...args}){
 const spec=createSpec(args);
 return {framework,language:framework==='flutter'?'dart':'jsx',pattern:spec.pattern,state:spec.state,direction:spec.direction,code:framework==='flutter'?flutter(spec):reactNative(spec),notes:['Static template only; framework compilation not performed by this service.','Use with your own app and connect navigation/business behavior separately.','Check safe areas, dynamic text, localization and contrast in the actual app.']};
}
