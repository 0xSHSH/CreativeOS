import {validate,website,artwork} from '../../../lib/projects.mjs'
import {score} from '../../../lib/sound.mjs'
import sharp from 'sharp'
export async function POST(req){
 if(req.headers.get('x-studio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json'))return new Response(null,{status:403})
 if(Number(req.headers.get('content-length'))>18000)return new Response(null,{status:413})
 try{
  const {project,format}=await req.json(),p=validate(project)
  const types={json:'application/json',svg:'image/svg+xml',png:'image/png',wav:'audio/wav',html:'text/html'}
  if(!Object.hasOwn(types,format))throw Error()
  const data=format==='json'?JSON.stringify(p,null,2):format==='html'?website(p,p.kind==='Game'):format==='wav'?score(p.duration,110,60/p.tempo):format==='png'?await sharp(Buffer.from(artwork(p))).png().toBuffer():artwork(p,p.kind==='Motion')
  return new Response(data,{headers:{'Content-Type':types[format],'Content-Disposition':'attachment; filename="studio.'+format+'"','X-Content-Type-Options':'nosniff','Content-Security-Policy':"sandbox"}})
 }catch{return new Response('Invalid export',{status:400})}
}
