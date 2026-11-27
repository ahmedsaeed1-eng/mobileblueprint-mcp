import test from 'node:test';
import assert from 'node:assert/strict';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';
test('official MCP client lists and calls tools through stdio',async()=>{
 const client=new Client({name:'mobileblueprint-test',version:'1.0.0'});
 const transport=new StdioClientTransport({command:process.execPath,args:['src/server.js'],stderr:'pipe'});
 await client.connect(transport);
 try{
 const listed=await client.listTools();
 assert.deepEqual(listed.tools.map(t=>t.name).sort(),['create_screen_spec','generate_ui_snippet','list_mobile_patterns']);
 for(const t of listed.tools){assert.equal(t.annotations.readOnlyHint,true);assert.equal(t.annotations.openWorldHint,false);}
 const p=await client.callTool({name:'list_mobile_patterns',arguments:{}});assert.equal(p.structuredContent.patterns.length,9);
 const s=await client.callTool({name:'create_screen_spec',arguments:{pattern:'dashboard',locale:'ar',theme:'dark',width:768}});
 assert.equal(s.structuredContent.direction,'rtl');assert.equal(s.structuredContent.layout.columns,2);assert.equal(s.structuredContent.theme,'dark');
 assert.deepEqual(JSON.parse(s.content[0].text),s.structuredContent);
 const sn=await client.callTool({name:'generate_ui_snippet',arguments:{pattern:'chat',locale:'ar',framework:'flutter'}});
 assert.match(sn.structuredContent.code,/TextDirection.rtl/);assert.match(sn.structuredContent.code,/اكتب رسالة/);
 const rn=await client.callTool({name:'generate_ui_snippet',arguments:{pattern:'navigation',framework:'react-native'}});
 assert.match(rn.structuredContent.code,/accessibilityRole="tab"/);
 assert.equal((await client.callTool({name:'create_screen_spec',arguments:{pattern:'dashboard',width:99999}})).isError,true);
 assert.equal((await client.callTool({name:'create_screen_spec',arguments:{pattern:'nonexistent'}})).isError,true);
 assert.equal((await client.callTool({name:'generate_ui_snippet',arguments:{pattern:'form',framework:'illegal'}})).isError,true);
 }finally{await client.close();}
});
