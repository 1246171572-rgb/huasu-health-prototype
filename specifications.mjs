const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const colIndex = label => [...label].reduce((sum, c) => sum * 26 + c.charCodeAt(0) - 64, 0) - 1;
const column = index => String.fromCharCode(65 + index);
let books = [], activeSheet;
const search = document.querySelector('#field-search');
function renderTable() {
  const sheet = activeSheet, query = search.value.trim().toLocaleLowerCase();
  const merged = new Map(), covered = new Set();
  for (const range of sheet.merges) {
    const [start,end] = range.split(':');
    const a = start.match(/^([A-Z]+)(\d+)$/), b = (end || start).match(/^([A-Z]+)(\d+)$/);
    const left=colIndex(a[1]), right=colIndex(b[1]), top=Number(a[2]), bottom=Number(b[2]);
    merged.set(start,{cols:right-left+1,rows:bottom-top+1});
    for(let row=top;row<=bottom;row++)for(let col=left;col<=right;col++)if(row!==top||col!==left)covered.add(column(col)+row);
  }
  const rows = sheet.rows.filter(row => !query || (sheet.fieldHead && row.number <= sheet.fieldHead) || Object.values(row.cells).some(v => v.toLocaleLowerCase().includes(query)));
  const table = document.querySelector('#sheet-table');
  table.className = sheet.fieldHead ? '' : 'overview';
  const widths=sheet.fieldHead?[180,190,260,170,220,350,100,300]:Array(sheet.columns).fill(240);
  table.innerHTML = `<caption style="position:absolute;clip:rect(0,0,0,0)">${escape(sheet.name)}</caption><colgroup>${widths.map(w=>`<col style="width:${w}px">`).join('')}</colgroup><tbody>${rows.map(row=>{
    const heading = sheet.fieldHead ? row.number===5 || row.number===sheet.fieldHead : row.number===1;
    const classes=[heading?'section-header':'',row.number===(sheet.fieldHead||1)?'first-header':'',sheet.fieldHead&&row.number===1?'title-row':'',sheet.fieldHead&&row.number>5&&row.number<sheet.fieldHead-3?'workflow':''].filter(Boolean).join(' ');
    if(sheet.fieldHead && row.number===1)return `<tr class="title-row"><td colspan="${sheet.columns}">${escape(row.cells.A1)}</td></tr>`;
    return `<tr class="${classes}">${Array.from({length:sheet.columns},(_,i)=>{
      const ref=column(i)+row.number;if(covered.has(ref))return '';
      const merge=merged.get(ref), tag=heading?'th':'td';
      return `<${tag}${heading?' scope="col"':''}${merge?` colspan="${merge.cols}" rowspan="${merge.rows}"`:''}>${escape(row.cells[ref]||'')}</${tag}>`;
    }).join('')}</tr>`;
  }).join('')}</tbody>`;
  if(!rows.length)table.innerHTML='<tbody><tr><td class="empty">当前工作表没有匹配的内容，请尝试其他关键词。</td></tr></tbody>';
  const total=sheet.fieldHead?sheet.rows.filter(r=>r.number>sheet.fieldHead).length:null;
  document.querySelector('#result-count').textContent=total===null?`共 ${sheet.columns} 个大模块，内容与原版 Excel 同步。`:`显示 ${rows.filter(r=>r.number>sheet.fieldHead).length} / ${total} 条字段定义。流程在字段表上方。`;
}
function render() {
  const params=new URLSearchParams(location.search), book=books.find(b=>b.id===params.get('book'))||books[0];
  const chosen=Number(params.get('sheet')||0), index=Number.isInteger(chosen)&&chosen>=0&&chosen<book.sheets.length?chosen:0;
  activeSheet=book.sheets[index];
  document.title=`${book.title} · 模块字段与流程 · 华溯健康`;
  document.querySelector('#books').innerHTML=books.map(b=>`<a href="?book=${b.id}" ${b.id===book.id?'class="active" aria-current="page"':''}>${escape(b.title)}</a>`).join('');
  document.querySelector('#sheets').innerHTML=book.sheets.map((s,i)=>`<a href="?book=${book.id}&sheet=${i}" ${i===index?'class="active" aria-current="page"':''}>${escape(s.name.replace(/^\d+_/,''))}</a>`).join('');
  document.querySelector('#sheet-title').textContent=activeSheet.name.replace(/^\d+_/,'');
  document.querySelector('#sheet-info').textContent=`${book.title} · 共 ${book.sheets.length} 个工作表 · 表格版本 ${book.version}`;
  const download=document.querySelector('#download');download.hidden=false;download.href=`specifications/${book.id}.xlsx`;download.download=book.filename;
  document.querySelector('#sheet-hint').textContent=activeSheet.fieldHead?'上方是箭头业务流程，下方是逐字段明细。表格可横向滚动，关键词查找保留流程和表头。':'首行是大模块，下方依次是二级子模块；选择其他工作表查看具体字段与箭头流程。';
  renderTable();
}
search.addEventListener('input',renderTable);
try {
  const response=await fetch('specifications/workbooks.json');if(!response.ok)throw Error('表格暂时无法加载，请返回展示首页下载 Excel。');
  books=await response.json();render();
} catch(error) {document.querySelector('#sheet-title').textContent='表格加载失败';document.querySelector('#sheet-info').textContent=error.message;}
