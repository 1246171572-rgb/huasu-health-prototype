export const eventFrame=(event,data)=>`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;

// Shared by the browser and its host proxy. No business fields live here.
export async function consumeEventStream(response,onEvent){
  if(!response.body?.getReader)throw Error('回复连接不可用。');
  const reader=response.body.getReader(),decoder=new TextDecoder();
  let buffer='',event='message',data=[];
  const line=async value=>{
    if(value===''){
      if(data.length)await onEvent(event,JSON.parse(data.join('\n')));
      event='message';data=[];
    }else if(value.startsWith('event:'))event=value.slice(6).trim();
    else if(value.startsWith('data:'))data.push(value.slice(5).replace(/^ /,''));
  };
  let complete=false;
  try{
    while(true){
      const part=await reader.read();buffer+=decoder.decode(part.value||new Uint8Array(),{stream:!part.done});
      let at;while((at=buffer.indexOf('\n'))!==-1){await line(buffer.slice(0,at).replace(/\r$/,''));buffer=buffer.slice(at+1);}
      if(part.done){if(buffer)await line(buffer.replace(/\r$/,''));await line('');complete=true;break;}
    }
  }finally{if(!complete)await reader.cancel().catch(()=>{});reader.releaseLock();}
}
