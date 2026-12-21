export const DEVICE_CATALOGUE_SEED_VERSION='20261110-device-catalogue';
export const DEVICE_CATALOGUE_MOCK_FILL_VERSION='20261110-device-catalogue-complete';
const seeds=[
 {id:'mock-ring',name:'智能戒指',type:'戒指',manufacturer:'星澜智能科技',model:'R-01',cooperation:'智能穿戴设备合作',productId:'mock-device-product-ring',status:'启用',description:'用于日常活动与睡眠记录。'},
 {id:'mock-watch',name:'健康手表',type:'手表',manufacturer:'星澜智能科技',model:'W-01',cooperation:'智能穿戴设备合作',productId:'mock-device-product-watch',status:'启用',description:'用于日常活动记录和佩戴管理。'},
 {id:'mock-robot',name:'检测机器人',type:'检测机器人',manufacturer:'澄川智能科技',model:'B-01',cooperation:'门店健康记录设备合作',productId:'mock-device-product-robot',status:'启用',description:'用于门店健康资料采集与记录。'}
];
const mockFixtures=new Map([...seeds,{id:'wearable-config-1',name:'日常活动手环',type:'可穿戴手环',manufacturer:'云衡设备科技',model:'H-01',cooperation:'智能穿戴设备合作',productId:'mock-device-product-band',status:'未接入',description:'日常活动资料采集设备'}].map(row=>[row.id,row]));
const clean=value=>String(value??'').trim();
const required=new Set(['name','type','manufacturer','status']);
export const isDeviceConfigurationStopped=status=>['停用','已停用'].includes(status);

export function deviceCatalogueRows(state={},source=[]){
 const rows=(Array.isArray(state.catalogue)?state.catalogue:Array.isArray(source)?source:[]).map(row=>({...row}));
 if(state.catalogueSeedVersion!==DEVICE_CATALOGUE_SEED_VERSION){
  for(const seed of seeds)if(!rows.some(row=>row.id===seed.id||row.type===seed.type))rows.push({...seed});
 }
 return rows;
}

export function prepareDeviceCatalogueMock(state={},source=[]){
 const rows=deviceCatalogueRows(state,source);
 if(state.catalogueMockFillVersion===DEVICE_CATALOGUE_MOCK_FILL_VERSION)return {rows,state,changed:false};
 const filled=rows.map(row=>{
  const fixture=mockFixtures.get(row.id);if(!fixture)return row;
  const next={...row};
  for(const [key,value] of Object.entries(fixture)){
   const legacyPlaceholder=row.id==='wearable-config-1'&&row.name==='日常活动手环'&&key==='manufacturer'&&row[key]==='待配置';
   if(!clean(row[key])||legacyPlaceholder)next[key]=value;
  }
  return next;
 });
 return {rows:filled,state:{...state,catalogue:filled,catalogueSeedVersion:DEVICE_CATALOGUE_SEED_VERSION,catalogueMockFillVersion:DEVICE_CATALOGUE_MOCK_FILL_VERSION},changed:true};
}

export function saveDeviceCatalogue(rows,draft,fields,id){
 const existing=id?rows.find(row=>row.id===id):null;
 if(id&&!existing)throw Error('未找到设备配置');
 const values={};
 for(const item of fields){
  const value=clean(draft[item.key]);
  if(required.has(item.key)&&!value)throw Error('请填写'+item.label);
  if(item.options&&!item.options.includes(value)&&value!==existing?.[item.key])throw Error('请核对'+item.label);
  if(value.length>1000)throw Error(item.label+'内容过长');
  values[item.key]=value;
 }
 if(rows.some(row=>row.id!==id&&clean(row.name)===values.name))throw Error('设备名称已存在');
 const row={...existing,...values,id:id||'device-config-'+globalThis.crypto.randomUUID()};
 return existing?rows.map(item=>item.id===id?row:item):[...rows,row];
}

export function toggleDeviceConfiguration(row,previousStatuses={}){
 const previous={...previousStatuses};
 let status;
 if(isDeviceConfigurationStopped(row.status)){
  status=previous[row.id]||(row.status==='已停用'?'未接入':'启用');
  delete previous[row.id];
 }else{
  previous[row.id]=row.status;
  status=row.status==='未接入'?'已停用':'停用';
 }
 return {row:{...row,status},previousStatuses:previous};
}

export function deviceProductChoices(products=[],selected=''){
 const allowed=products.filter(row=>!row.medicalGrade&&!row.externalOnly&&!row.requiresHospital&&row.serviceGrade!=='医疗级'&&row.type!=='医疗服务');
 const choices=allowed.map(row=>[row.id,row.name]);
 if(selected&&!choices.some(([id])=>id===selected))choices.push([selected,'原关联商品已停用或不在当前目录']);
 return [['','未配置'],...choices];
}
