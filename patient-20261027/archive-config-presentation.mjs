// Presentation only: retain the catalogue text and select explicitly labelled scopes.
const scopeNames=value=>String(value).split(/[、，,／/]/u).map(name=>name.trim()).filter(Boolean);
const namesFor=(variants,variant)=>[...new Set([...(Array.isArray(variants)?variants:[]),variant].filter(name=>typeof name==='string'&&name.trim()).map(name=>name.trim()))];

function allowedLabels(labels,variant,variants){
  return labels.includes(variant)&&new Set(labels).size===labels.length&&
    (!variants.length||labels.every(label=>variants.includes(label)));
}

export function scopeTemplateText(text,variant,directionVariants=[]){
  if(typeof text!=='string'||typeof variant!=='string'||!variant.trim())return text;
  const selected=variant.trim();
  const known=Array.isArray(directionVariants)?directionVariants.filter(name=>typeof name==='string').map(name=>name.trim()):[];
  if(known.length&&!known.includes(selected))return text;

  // A single parenthesis contains semicolon-separated "scope: value" entries.
  let result=text.replace(/（([^（）\n]*)）/gu,(whole,body)=>{
    const entries=body.split(/[；;]/u);
    if(entries.length<2)return whole;
    const parsed=entries.map(entry=>entry.match(/^\s*([^：:；;]+?)\s*[：:]([\s\S]+)$/u));
    if(parsed.some(entry=>!entry))return whole;
    const labels=parsed.map(entry=>entry[1].trim());
    if(!allowedLabels(labels,selected,known))return whole;
    return `（${entries[labels.indexOf(selected)].trim()}）`;
  });

  // A series of "(scope)value" entries ends before the shared semicolon suffix.
  result=result.replace(/(?:（[^（）；;：:\n]{1,40}）[^（）；;\n]+[、，,]\s*)+（[^（）；;：:\n]{1,40}）[^（）；;\n]+/gu,whole=>{
    const markers=[...whole.matchAll(/（([^（）]+)）/gu)];
    if(markers.length<2)return whole;
    const labels=markers.map(marker=>marker[1].trim());
    if(!allowedLabels(labels,selected,known))return whole;
    const index=labels.indexOf(selected),start=markers[index].index;
    const end=markers[index+1]?.index??whole.length;
    return whole.slice(start,end).replace(/[、，,]\s*$/u,'').trimEnd();
  });
  return result;
}

export function templateRulesFor(form,variant){
  const rules=Array.isArray(form?.rules)?form.rules:[];
  if(typeof variant!=='string'||!variant.trim())return rules.slice();
  const selected=variant.trim();
  const variants=namesFor(form?.applicableVariants||form?.directionVariants||[],selected);
  return rules.filter(rule=>{
    if(typeof rule!=='string')return true;
    const match=rule.match(/^\s*（([^（）]+)）/u);
    if(!match)return true;
    const labels=scopeNames(match[1]);
    // Unknown parenthetical notes are common text, not automatically scope labels.
    if(!labels.length||!labels.every(label=>variants.includes(label)))return true;
    return labels.includes(selected);
  }).map(rule=>scopeTemplateText(rule,selected,variants));
}
