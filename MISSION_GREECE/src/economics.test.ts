import test from 'node:test';
import assert from 'node:assert/strict';
import {debtRatio,debtDynamics,allocationChange,distribution,equilibrium,correctLoop,GAME_LOCATIONS,modelFrame} from './economics';
test('Eight locations represent seven games, the voting experiment spans two screens',()=>{assert.equal(GAME_LOCATIONS.length,8);assert.equal(new Set(GAME_LOCATIONS).size,8);assert.ok(GAME_LOCATIONS.includes('C04')&&GAME_LOCATIONS.includes('C05'))});
test('Debt ratio presets and invalid values',()=>{assert.equal(debtRatio(100,100),100);assert.equal(debtRatio(100,80),125);assert.ok(Math.abs(debtRatio(100,120)-83.333333)<.00001);for(const gdp of [0,-10,NaN])assert.throws(()=>debtRatio(100,gdp));assert.throws(()=>debtRatio(-1,100));});
test('Extended quest uses percentage units consistently and rejects invalid growth',()=>{const r=debtDynamics(150,4,-6,3,0);assert.ok(Math.abs(r.change-18.9574468)<.00001);assert.ok(Math.abs(r.next-168.9574468)<.00001);assert.throws(()=>debtDynamics(150,4,-100,3,0));assert.throws(()=>debtDynamics(150,4,-101,3,0));});
test('Loanable funds intersections lie on both actual curves',()=>{const a=equilibrium(90,10),b=equilibrium(90,35);assert.equal(a.y,90-a.x);assert.equal(a.y,10+a.x);assert.equal(b.y,90-b.x);assert.equal(b.y,35+b.x);assert.ok(b.x<a.x&&b.y>a.y);});
test('AD-AS shift lowers output and price while SRAS remains fixed',()=>{const a=equilibrium(100,0),b=equilibrium(75,0);assert.equal(a.y,a.x);assert.equal(b.y,b.x);assert.ok(b.x<a.x&&b.y<a.y);});
test('Recovery allocation cannot exceed 100 or turn negative',()=>{assert.deepEqual(allocationChange([0,0,0,0],0,-5),[0,0,0,0]);assert.deepEqual(allocationChange([25,30,25,20],0,5),[25,30,25,20]);assert.deepEqual(allocationChange([20,30,25,20],0,5),[25,30,25,20]);});
test('Voting zero cases and proportions',()=>{assert.deepEqual(distribution([0,0,0]),[0,0,0]);assert.deepEqual(distribution([2,1,1]),[50,25,25]);});
test('Banking sequence rejects incomplete, incorrect and accepts exact loop',()=>{assert.equal(correctLoop([0,1,2]),false);assert.equal(correctLoop([1,0,2,3]),false);assert.equal(correctLoop([0,1,2,3]),true);});

test('Every animated model frame lies on its demand and supply equations',()=>{for(const fiscal of [false,true])for(const t of [0,.1,.25,.5,.75,.9,1]){const e=modelFrame(fiscal,t);assert.ok(Math.abs(e.y-(e.demand-e.x))<1e-10);assert.ok(Math.abs(e.y-(e.supply+e.x))<1e-10);}assert.deepEqual(modelFrame(false,-1),modelFrame(false,0));assert.deepEqual(modelFrame(true,2),modelFrame(true,1));});
