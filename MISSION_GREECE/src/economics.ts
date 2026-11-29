/** Values are classroom model units unless explicitly labelled historical. */
export const GAME_LOCATIONS = ['A02','A03','B05','C01','C04','C05','C06','D04'] as const;
export const LOOP = ['Sovereign debt stress','Banking weakness','Credit contraction and recession','Weaker public finances'];
export const POLICY = ['Fiscal governance','Productive investment','Competitiveness and reforms','Debt and financial stability'];
export const REFERENCE_ALLOCATION = [25,30,25,20];
export function debtRatio(debt:number,gdp:number){if(!Number.isFinite(debt)||!Number.isFinite(gdp)||debt<0||gdp<=0)throw new Error('Debt must be non-negative; nominal GDP must be strictly positive.');return debt/gdp*100;}
export function debtDynamics(previous:number,interest:number,growth:number,primary:number,sfa:number){if(![previous,interest,growth,primary,sfa].every(Number.isFinite)||previous<0||growth<=-100)throw new Error('Use finite numbers, non-negative initial debt and nominal growth above −100%.');const change=primary+((interest/100-growth/100)/(1+growth/100))*previous+sfa;return {change,next:previous+change};}
export function allocationChange(values:number[],index:number,delta:number){const n=values.map((v,i)=>i===index?v+delta:v);return n.every(x=>x>=0)&&n.reduce((a,b)=>a+b,0)<=100?n:values;}
export function distribution(v:number[]){const n=v.reduce((a,b)=>a+b,0);return v.map(x=>n?100*x/n:0);}
/** Demand y = d − x; supply y = s + x. Saving fall raises intercept; AD fall lowers demand intercept. */
export function equilibrium(demandIntercept:number,supplyIntercept:number){const x=(demandIntercept-supplyIntercept)/2;return {x,y:demandIntercept-x};}
export function correctLoop(order:number[]){return order.length===4&&order.every((v,i)=>v===i);}
/** Normalized teaching coordinates. A03 fixes saving at a quantity; B05 fixes SRAS. */
export function modelFrame(fiscal:boolean, progress:number) {
  const t = Math.min(1, Math.max(0, progress));
  if (fiscal) {
    const demand = 100 - 25 * t;
    return { demand, supply: 0, ...equilibrium(demand, 0) };
  }
  const saving = 40 - 12.5 * t;
  return { demand: 90, supply: saving, x: saving, y: 90 - saving };
}
