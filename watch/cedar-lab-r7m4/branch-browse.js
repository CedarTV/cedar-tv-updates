const element = (tag, text = '') => Object.assign(document.createElement(tag), {textContent:text});
const yearOf = item => /^(18|19|20|21)\d{2}$|^2200$/.test(item.year) ? String(item.year) : '';
const typeOf = item => item.type ?? item.kind;
const openers = new WeakMap();
const triggerOpeners = new WeakMap();
if (typeof window !== 'undefined') window.cedarOpenHomeBranch = (row, trigger) => (trigger===undefined ?
  openers.get(row)?.(row) : triggerOpeners.get(trigger)?.(row)) ?? false;

export function mountBranchBrowse(home) {
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('./branch-browse.css?v=5',import.meta.url);
  if (!document.querySelector('link[href="'+style.href+'"]')) document.head.append(style);

  let current, currentOpener, revision = 0;
  function clear(section) {
    if (!section) revision++;
    if (!section || section.contains(currentOpener ?? null)) current?.close();
  }
  function register(row, section, {makeCard,scope,isActive=()=>true}, trigger) {
    if (row.folders || !row.items?.length) return;
    const registered = revision;
    const launch = candidate=>{
      if (candidate!==row || registered!==revision || !isActive() || home.hidden || section.hidden ||
          !(trigger instanceof HTMLElement) || !section.contains(trigger) ||
          !trigger.getClientRects().length) return false;
      return open(trigger,row,makeCard,scope);
    };
    openers.set(row,launch);
    triggerOpeners.set(trigger,launch);
  }
  function heading(section, row, options) {
    const label = section.querySelector('h2');
    if (!label) return;
    if (row.folders) return;
    const {title,items} = row;
    label.replaceChildren(title);
    if (!items.length) return;
    const link = element('a',title);
    link.className = 'branch-heading-link';
    link.href = '#'+section.id;
    link.setAttribute('aria-label','See all in '+title);
    link.addEventListener('click',event=>{
      if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      window.cedarOpenHomeBranch(row,link);
    });
    label.replaceChildren(link);
    register(row,section,options,link);
  }

  function open(link,{title,items,style},makeCard,scope) {
    if (current || document.querySelector('dialog[open]')) return false;
    link.focus({preventScroll:true});
    const dialog = current = element('dialog');
    currentOpener = link;
    dialog.className = 'branch-browse';
    dialog.setAttribute('aria-label',title);
    const scroll = window.scrollY;
    const toolbar = element('header');
    toolbar.className = 'branch-toolbar';
    const back = element('button');
    back.className = 'branch-back';
    back.type = 'button';
    back.setAttribute('aria-label','Back to Home');
    back.onclick = ()=>dialog.close();
    const name = element('h1',title);
    name.dir = 'auto';
    name.tabIndex = -1;
    const filters = element('button','Filters');
    filters.className = 'branch-filters-toggle';
    filters.type = 'button';
    filters.setAttribute('aria-controls','branch-browse-filters');
    filters.setAttribute('aria-expanded','false');
    toolbar.append(back,name,filters);

    const results = element('div');
    results.className = 'branch-results';
    const heading = element('h2',title);
    heading.className = 'branch-desktop-title';
    heading.dir = 'auto';
    heading.setAttribute('aria-hidden','true');
    const scopeNote = element('p',scope+' Showing '+items.length+' '+(items.length===1?'title':'titles')+' from this feed.');
    scopeNote.className = 'branch-scope';

    const form = element('form');
    form.className = 'branch-controls';
    const keyword = element('input');
    keyword.type = 'search';
    keyword.maxLength = 120;
    keyword.placeholder = 'Filter by title';
    keyword.setAttribute('aria-label','Filter by title');
    const optionsPanel = element('div');
    optionsPanel.className = 'branch-options';
    optionsPanel.id = 'branch-browse-filters';
    optionsPanel.hidden = true;
    filters.onclick = ()=>{
      optionsPanel.hidden = !optionsPanel.hidden;
      filters.setAttribute('aria-expanded',String(!optionsPanel.hidden));
    };
    function field(label,input) {
      const wrapper = element('div');
      wrapper.className = 'branch-field';
      const caption = element('label',label);
      input.id = 'branch-browse-'+label.toLowerCase().replaceAll(' ','-');
      caption.htmlFor = input.id;
      wrapper.append(caption,input);
      optionsPanel.append(wrapper);
    }
    function select(label, options) {
      const control = element('select');
      for (const [value,text] of options) control.add(new Option(text,value));
      field(label,control);
      return control;
    }
    const types = [...new Set(items.map(typeOf))];
    let selectedType = '';
    const tabs = element('div');
    tabs.className = 'branch-types';
    tabs.setAttribute('role','group');
    tabs.setAttribute('aria-label','Type');
    if (types.length > 1) {
      for (const [value,label] of [['','All'],...types.map(value=>[value,value==='movie'?'Movies':'TV Shows'])]) {
        const tab = element('button',label);
        tab.type = 'button';
        tab.setAttribute('aria-pressed',String(!value));
        tab.onclick = ()=>{
          selectedType = value;
          for (const button of tabs.children) button.setAttribute('aria-pressed',String(button===tab));
          render();
        };
        tabs.append(tab);
      }
    }
    const years = [...new Set(items.map(yearOf).filter(Boolean))].sort().reverse();
    const year = years.length ? select('Year',[['','All years'],...years.map(value=>[value,value])]) : null;
    const sort = select('Sort',[['','Branch order'],['title','Title A–Z'],
      ...(years.length ? [['year','Newest first']] : [])]);
    const reset = element('button','Clear filters');
    reset.type = 'reset';
    optionsPanel.append(reset);
    form.append(keyword,optionsPanel);
    if (tabs.childElementCount) form.append(tabs);
    const status = element('p');
    status.className = 'branch-status';
    status.setAttribute('role','status');
    const grid = element('div');
    grid.className = 'branch-grid';
    grid.classList.toggle('branch-grid-wide',style==='landscape');
    function render() {
      const query = keyword.value.trim().toLocaleLowerCase();
      const matches = items.filter(item=>item.title.toLocaleLowerCase().includes(query) &&
        (!selectedType || typeOf(item)===selectedType) && (!year?.value || yearOf(item)===year.value));
      if (sort.value==='title') matches.sort((a,b)=>a.title.localeCompare(b.title));
      if (sort.value==='year') matches.sort((a,b)=>Number(yearOf(b))-Number(yearOf(a)));
      status.textContent = matches.length ? matches.length+' of '+items.length+' available titles' :
        'No titles match your filters.';
      grid.replaceChildren(...matches.map((item,index)=>{
        const card = makeCard(item,index,name);
        card.dir = 'auto';
        card.addEventListener('click',()=>card.focus({preventScroll:true}),{capture:true});
        return card;
      }));
    }
    form.addEventListener('submit',event=>event.preventDefault());
    form.addEventListener('input',event=>{if (event.target===keyword) render();});
    form.addEventListener('change',event=>{if (event.target!==keyword) render();});
    form.addEventListener('reset',event=>{
      event.preventDefault();
      keyword.value = sort.value = '';
      if (year) year.value = '';
      selectedType = '';
      for (const [index,tab] of [...tabs.children].entries()) tab.setAttribute('aria-pressed',String(index===0));
      render();
    });
    results.append(heading,form,scopeNote,status,grid);
    dialog.append(toolbar,results);
    const viewObserver = new MutationObserver(()=>{if (home.hidden && dialog.open) dialog.close();});
    viewObserver.observe(home,{attributes:true,attributeFilter:['hidden']});
    dialog.addEventListener('close',()=>{
      viewObserver.disconnect();
      if (current === dialog) current = currentOpener = null;
      dialog.remove();
      if (home.hidden || !link.isConnected || !link.getClientRects().length || document.querySelector('dialog[open]')) return;
      window.scrollTo({top:scroll,behavior:'instant'});
      link.focus({preventScroll:true});
    },{once:true});
    render();
    document.body.append(dialog);
    dialog.showModal();
    name.focus({preventScroll:true});
    return true;
  }
  return {heading,register,clear};
}
