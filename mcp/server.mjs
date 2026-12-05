import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { Lab } from "./lab.mjs";
import { ACTIONS } from "./fixture.mjs";

const lab = new Lab();
const server = new McpServer({ name:"newtouch-lab", version:"0.1.0" });
const reply = value => ({ content:[{ type:"text", text:JSON.stringify(value,null,2) }] });
const guarded = fn => async args => {
  try { return reply(await fn(args)); }
  catch (error) { return { isError:true, content:[{type:"text",text:String(error.message)}] }; }
};
server.registerTool("lab_open", {description:"Open a new, isolated offline test page. No existing browser tabs are accessed.",inputSchema:{},annotations:{readOnlyHint:false,destructiveHint:false,openWorldHint:false}},guarded(()=>lab.open()));
server.registerTool("lab_inspect", {description:"Inspect the synthetic lab counter and theme.",inputSchema:{},annotations:{readOnlyHint:true,openWorldHint:false}},guarded(()=>lab.inspect()));
server.registerTool("lab_activate", {description:"Activate one of three fixed buttons on the synthetic QA page only.",inputSchema:{action:z.enum(ACTIONS)},annotations:{readOnlyHint:false,destructiveHint:false,openWorldHint:false}},guarded(({action})=>lab.activate(action)));
server.registerTool("lab_close", {description:"Close the isolated browser launched by Newtouch.",inputSchema:{},annotations:{readOnlyHint:false,destructiveHint:false,openWorldHint:false}},guarded(()=>lab.close()));

const transport = new StdioServerTransport();
let stopping = false;
async function shutdown() {
  if (stopping) return;
  stopping = true;
  try { await lab.close(); } finally { await server.close(); }
}
process.once("SIGINT",()=>{void shutdown()});
process.once("SIGTERM",()=>{void shutdown()});
await server.connect(transport);
transport.onclose=()=>{void lab.close()};
