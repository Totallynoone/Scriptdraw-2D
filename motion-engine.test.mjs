"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

const html=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
const workerMatch=html.match(/<script type="text\/plain" id="worker-source">([\s\S]*?)<\/script>/);
assert.ok(workerMatch,"worker source must exist in index.html");
const engineMatch=workerMatch[1].match(/const MotionEngine=\(function\(\)\{[\s\S]*?\}\)\(\);/);
assert.ok(engineMatch,"embedded MotionEngine must exist");
const MotionEngine=vm.runInNewContext(engineMatch[0]+"\nMotionEngine;",{});

function track(type,name,values,easing){
 return {id:"track-"+name,name,type,keyframes:values.map(function(v,i){return{id:"kf-"+name+"-"+i,time:v[0],value:v[1],easing:easing||"linear"};})};
}
function plain(value){return JSON.parse(JSON.stringify(value));}

test("numeric interpolation and boundary clamping",function(){
 const motion=MotionEngine.prepare({version:1,parameters:[track("number","x",[[0,0],[5,100]])]});
 assert.equal(MotionEngine.evaluate(motion,-2).x,0);
 assert.equal(MotionEngine.evaluate(motion,2.5).x,50);
 assert.equal(MotionEngine.evaluate(motion,8).x,100);
});
test("single keyframe and empty tracks are safe",function(){
 const motion=MotionEngine.prepare({version:1,parameters:[track("number","one",[[2,42]]),track("number","empty",[])]});
 assert.equal(MotionEngine.evaluate(motion,0).one,42);
 assert.equal("empty" in MotionEngine.evaluate(motion,2),false);
 assert.deepEqual(plain(MotionEngine.evaluate(null,1)),{});
});
test("easing functions return finite deterministic values",function(){
 const names=["linear","easeIn","easeOut","easeInOut","backOut","elasticOut"];
 for(const name of names){
  const motion=MotionEngine.prepare({version:1,parameters:[track("number","v",[[0,0],[1,100]],name)]});
  assert.equal(MotionEngine.evaluate(motion,0).v,0);
  assert.equal(MotionEngine.evaluate(motion,1).v,100);
  assert.ok(Number.isFinite(MotionEngine.evaluate(motion,.5).v),name+" midpoint must be finite");
 }
 assert.ok(MotionEngine.evaluate(MotionEngine.prepare({parameters:[track("number","v",[[0,0],[1,100]],"backOut")]}),.5).v>100);
});
test("angle uses shortest path; vector and RGBA interpolate component-wise",function(){
 const motion=MotionEngine.prepare({version:1,parameters:[
  track("angle","rotation",[[0,350],[1,10]]),
  track("vec2","position",[[0,{x:0,y:100}],[1,{x:200,y:300}]]),
  track("color","tint",[[0,{r:0,g:100,b:200,a:0}],[1,{r:100,g:200,b:0,a:1}]])
 ]});
 const mid=MotionEngine.evaluate(motion,.5);
 assert.equal(mid.rotation,360);
 assert.deepEqual(plain(mid.position),{x:100,y:200});
 assert.deepEqual(plain(mid.tint),{r:50,g:150,b:100,a:.5});
});
test("discrete tracks hold the outgoing value until the next keyframe",function(){
 const motion=MotionEngine.prepare({version:1,parameters:[track("discrete","visible",[[0,true],[1,false]])]});
 assert.equal(MotionEngine.evaluate(motion,.99).visible,true);
 assert.equal(MotionEngine.evaluate(motion,1).visible,false);
});
test("unsorted keyframes and duplicate timestamps resolve stably",function(){
 const motion=MotionEngine.prepare({version:1,parameters:[{id:"x",name:"x",type:"number",keyframes:[
  {id:"end",time:4,value:200},{id:"dup-a",time:2,value:50},{id:"dup-b",time:2,value:150},{id:"start",time:0,value:0}
 ]}]});
 assert.equal(MotionEngine.evaluate(motion,1).x,25);
 assert.equal(MotionEngine.evaluate(motion,2).x,150);
 assert.equal(MotionEngine.evaluate(motion,3).x,175);
});
test("malformed tracks and non-finite values are skipped without crashing",function(){
 const motion=MotionEngine.prepare({version:1,parameters:[
  {id:"bad",name:"bad",type:"number",keyframes:[{id:"nan",time:NaN,value:4}]},
  {id:"ok",name:"ok",type:"number",keyframes:[{id:"a",time:0,value:10},{id:"b",time:2,value:30}]},
  {id:"unsafe",name:"__proto__",type:"number",keyframes:[{id:"x",time:0,value:1}]}
 ]});
 const result=MotionEngine.evaluate(motion,1);
 assert.equal(result.ok,20);
 assert.equal("bad" in result,false);
 assert.equal(Object.prototype.hasOwnProperty.call(result,"__proto__"),false);
});
