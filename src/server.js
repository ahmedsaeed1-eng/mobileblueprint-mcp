#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {VERSION,PATTERNS,STATES,THEMES,LOCALES,FRAMEWORKS,createSpec,listPatterns} from './patterns.js';
import {makeSnippet} from './snippets.js';
const server=new McpServer({name:'mobileblueprint-mcp',version:VERSION});
const schema={
 pattern:z.enum(PATTERNS).describe('Screen pattern to design'),
 locale:z.enum(LOCALES).default('en').describe('English or Arabic sample copy'),
 theme:z.enum(THEMES).default('light'),
 width:z.number().int().min(320).max(768).default(390).describe('Logical viewport width'),
 state:z.enum(STATES).default('default').describe('Data state. State-only patterns use their own state.')
};
const annotations={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false};
const result=data=>({content:[{type:'text',text:JSON.stringify(data,null,2)}],structuredContent:data});
server.registerTool('list_mobile_patterns',{description:'List nine built-in original mobile UI design patterns and their supported states.',inputSchema:{},annotations},async()=>result({patterns:listPatterns()}));
server.registerTool('create_screen_spec',{description:'Create a deterministic mobile design blueprint with semantic components, design tokens, accessibility and RTL/LTR layout. No project changes.',inputSchema:schema,annotations},async args=>result(createSpec(args)));
server.registerTool('generate_ui_snippet',{description:'Generate a static illustrative Flutter or React Native screen starter. No execution, network, persistence or real interactions.',inputSchema:{...schema,framework:z.enum(FRAMEWORKS)},annotations},async args=>result(makeSnippet(args)));
await server.connect(new StdioServerTransport());
