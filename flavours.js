export const FLAVOURS=[
{id:'rhubarb',name:'Rhubarb & Pink Pepper',short:'Rhubarb',notes:'Tart rhubarb, warm pink pepper, a dry fizzy finish.',bg:'#ff5d8f',can:'#ff2e72',accent:'#ffd166',price:99},
{id:'passion',name:'Passionfruit & Lime Leaf',short:'Passion',notes:'Bright passionfruit, lime leaf, sunshine in a can.',bg:'#ffc93c',can:'#ff9f1c',accent:'#2ec4b6',price:99},
{id:'pea',name:'Butterfly Pea & Lemon',short:'Pea Lemon',notes:'Colour-shifting butterfly pea with a lemon snap.',bg:'#5b8cff',can:'#4361ee',accent:'#ff70a6',price:109},
{id:'cucumber',name:'Cucumber & Mint',short:'Cucumber',notes:'Cool cucumber, fresh mint, spa-day sparkle.',bg:'#43d9a3',can:'#06d6a0',accent:'#118ab2',price:99}];
export const packTotal=cart=>cart.reduce((s,id)=>s+(FLAVOURS.find(f=>f.id===id)?.price||0),0);
export const canAdd=cart=>cart.length<12;
