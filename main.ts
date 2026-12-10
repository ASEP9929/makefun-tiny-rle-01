F=require('fs'),p='/input/',i=F.readdirSync(p)[0]
F.writeFileSync('/output/'+i.slice(0,-2)+'out',(F.readFileSync(p+i)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>m.length+c||''))
