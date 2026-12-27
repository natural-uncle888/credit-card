/* v53 presentation layer. Original form controls remain the source of truth. */
(() => {
  "use strict";
  const controls = new Map();
  const searches = new Map();
  const passwords = new Map();
  const modalStack = [];
  const fieldErrors = new Map();
  const pickerSelector = 'select:not([multiple]),input[type="date"],input[type="month"]';
  let serial = 0, refreshQueued = false, invalidQueued = false, firstInvalid = null;
  const uid = prefix => `v53-${prefix}-${++serial}`;
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (className, text, label) => {
    const el = make("button", className, text);
    el.type = "button";
    if (label) el.setAttribute("aria-label", label);
    return el;
  };
  const visible = el => !!(el?.isConnected && el.getClientRects().length && !el.closest('[hidden],.hidden,[inert]'));
  const topModal = () => modalStack[modalStack.length - 1]?.backdrop;
  const isTopModal = backdrop => topModal() === backdrop;
  const focusable = root => [...root.querySelectorAll('button:not([disabled]),a[href],input:not([type="hidden"]):not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]')]
    .filter(el => el.tabIndex >= 0 && visible(el) && !el.classList.contains("v53-native-picker"));
  function focusElement(el, preventScroll = false) {
    if (el && visible(el)) {
      try { el.focus({preventScroll}); } catch { el.focus(); }
    }
  }
  function syncModalState() {
    const top = topModal();
    document.documentElement.classList.toggle("v53-modal-open", !!top);
    document.querySelectorAll(".app,.mobile-quick-nav").forEach(el => { el.inert = !!top; });
    for (const {backdrop} of modalStack) {
      backdrop.inert = backdrop !== top;
      if (backdrop === top) backdrop.removeAttribute("aria-hidden");
      else backdrop.setAttribute("aria-hidden", "true");
    }
  }
  function modalOpened(backdrop) {
    if (modalStack.some(item => item.backdrop === backdrop)) return;
    modalStack.push({backdrop, returnFocus: document.activeElement});
    syncModalState();
    queueMicrotask(() => {
      if (!backdrop.isConnected) return;
      const dialog = backdrop.querySelector(".app-dialog");
      if (!dialog) return;
      // Distinguish dialog titles when a date picker opens above a record editor.
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        const ref = dialog.getAttribute(attr);
        const child = ref && [...dialog.querySelectorAll("[id]")].find(el => el.id === ref);
        if (child) {
          child.id = uid(attr === "aria-labelledby" ? "title" : "desc");
          dialog.setAttribute(attr, child.id);
        }
      }
      enhance(backdrop);
    });
  }
  function modalClosed(backdrop) {
    const index = modalStack.findIndex(item => item.backdrop === backdrop);
    if (index < 0) return;
    const wasTop = index === modalStack.length - 1;
    const [{returnFocus}] = modalStack.splice(index, 1);
    backdrop.inert = true;
    backdrop.setAttribute("aria-hidden", "true");
    syncModalState();
    if (wasTop) {
      const next = topModal();
      const fallback = next ? focusable(next)[0] : document.querySelector(".tab-btn.active");
      focusElement(visible(returnFocus) ? returnFocus : fallback, true);
    }
  }
  document.addEventListener("keydown", event => {
    const top = topModal();
    if (!top || event.key !== "Tab") return;
    const items = focusable(top);
    if (!items.length) { event.preventDefault(); return; }
    const active = document.activeElement, first = items[0], last = items[items.length - 1];
    if (!items.includes(active) || (event.shiftKey && active === first) || (!event.shiftKey && active === last)) {
      event.preventDefault();
      focusElement(event.shiftKey ? last : first, true);
    }
  }, true);

  const pickerKind = control => control.getAttribute("type") || control.type;
  function getLabel(control) {
    const aria = control.getAttribute("aria-label");
    if (aria) return aria;
    const explicit = control.getAttribute("aria-labelledby");
    if (explicit) {
      const text = explicit.split(/\s+/).map(id => document.getElementById(id)?.textContent || "").join(" ").trim();
      if (text) return text;
    }
    const label = control.closest("label") || (control.labels && control.labels[0]);
    if (label) {
      const clone = label.cloneNode(true);
      clone.querySelectorAll("select,input,textarea,button,.v53-field-shell,.v53-field-error,small").forEach(el => el.remove());
      const text = clone.textContent.replace(/\s+/g, " ").trim();
      if (text) return text;
    }
    return control.placeholder || (pickerKind(control) === "month" ? "選擇月份" : pickerKind(control) === "date" ? "選擇日期" : "選擇項目");
  }
  const pad = n => String(n).padStart(2, "0");
  const monthKey = (y,m) => `${String(y).padStart(4,"0")}-${pad(m+1)}`;
  const dateKey = (y,m,d) => `${monthKey(y,m)}-${pad(d)}`;
  const localDate = (y,m,d) => {
    const date = new Date(0); date.setHours(12,0,0,0); date.setFullYear(y,m,d); return date;
  };
  const today = () => { const d = new Date(); return {year:d.getFullYear(), month:d.getMonth(), day:d.getDate()}; };
  function parseKey(value) {
    const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value || "");
    if (!match) return null;
    const year = Number(match[1]), month = Number(match[2])-1, day = Number(match[3] || 1);
    if (year < 1 || month < 0 || month > 11 || day < 1 || day > localDate(year,month+1,0).getDate()) return null;
    return {year,month,day};
  }
  function displayValue(control) {
    if (control.tagName === "SELECT") return control.selectedOptions[0]?.textContent?.trim() || "請選擇";
    const parts = parseKey(control.value);
    if (!parts) return pickerKind(control) === "month" ? "選擇月份" : "選擇日期";
    return `${parts.year} 年 ${pad(parts.month + 1)} 月${pickerKind(control) === "month" ? "" : ` ${pad(parts.day)} 日`}`;
  }
  function syncControl(control, entry) {
    const {trigger, value} = entry;
    const text = displayValue(control), label = getLabel(control);
    if (value.textContent !== text) value.textContent = text;
    const aria = `${label}：${text}`;
    if (trigger.getAttribute("aria-label") !== aria) trigger.setAttribute("aria-label", aria);
    const disabled = !!(control.disabled || control.readOnly);
    if (trigger.disabled !== disabled) trigger.disabled = disabled;
    trigger.classList.toggle("is-placeholder", !control.value);
    trigger.classList.toggle("is-invalid", control.classList.contains("v53-invalid"));
    if (control.required) trigger.setAttribute("data-required", "true");
    else trigger.removeAttribute("data-required");
  }
  function enhanceControl(control) {
    if (controls.has(control) || !control.parentNode) return;
    const shell = make("span","v53-field-shell");
    const trigger = button("v53-picker-trigger");
    const value = make("span","v53-picker-value");
    const icon = make("span",control.tagName === "SELECT" ? "v53-picker-icon v53-chevron" : "v53-picker-icon v53-calendar-icon");
    icon.setAttribute("aria-hidden","true");
    trigger.append(value,icon);
    trigger.setAttribute("aria-haspopup","dialog");
    trigger.setAttribute("aria-expanded","false");
    control.before(shell);
    shell.append(control,trigger);
    control.classList.add("v53-native-picker");
    control.tabIndex = -1;
    control.setAttribute("aria-hidden","true");
    const entry = {shell,trigger,value};
    controls.set(control,entry);
    syncControl(control,entry);
    trigger.addEventListener("click", event => {
      event.preventDefault();
      if (trigger.disabled || trigger.getAttribute("aria-expanded") === "true") return;
      control.tagName === "SELECT" ? openSelect(control,entry) : openCalendar(control,entry);
    });
    // Keep label clicks and programmatic focus on the visible control.
    control.addEventListener("focus", () => focusElement(trigger,true));
    control.addEventListener("click", event => event.preventDefault());
  }
  function enhanceSearch(control) {
    if (searches.has(control) || !control.parentNode) return;
    const shell = make("span","v53-search-shell");
    const clear = button("v53-search-clear","×","清除搜尋");
    control.before(shell);
    shell.append(control,clear);
    searches.set(control,{shell,clear});
    clear.addEventListener("click", event => {
      event.preventDefault();
      control.value = "";
      control.dispatchEvent(new Event("input",{bubbles:true}));
      control.focus();
    });
    clear.hidden = !control.value;
  }
  function enhancePassword(control) {
    if (passwords.has(control) || !control.parentNode || control.closest(".password-input-wrap,.v53-password-shell")) return;
    const shell = make("span","v53-password-shell");
    const toggle = button("password-toggle-btn v53-password-toggle","顯示","顯示密碼");
    toggle.setAttribute("aria-pressed","false");
    if (control.id) toggle.setAttribute("aria-controls",control.id);
    control.before(shell);
    shell.append(control,toggle);
    const setVisible = show => {
      control.type = show ? "text" : "password";
      toggle.textContent = show ? "隱藏" : "顯示";
      toggle.setAttribute("aria-label",show ? "隱藏密碼" : "顯示密碼");
      toggle.setAttribute("aria-pressed",String(show));
    };
    passwords.set(control,{toggle,setVisible,lastValue:control.value});
    toggle.addEventListener("click",event => {
      event.preventDefault();
      if (control.disabled) return;
      setVisible(control.type === "password");
      focusElement(control,true);
    });
  }
  function enhance(root = document) {
    if (root.nodeType === 1 && root.matches(pickerSelector)) enhanceControl(root);
    if (root.nodeType === 1 && root.matches('input[type="search"]') && !root.closest(".v53-picker-dialog")) enhanceSearch(root);
    root.querySelectorAll?.(pickerSelector).forEach(enhanceControl);
    if (root.nodeType === 1 && root.matches('input[type="password"]')) enhancePassword(root);
    root.querySelectorAll?.('input[type="password"]').forEach(enhancePassword);
    root.querySelectorAll?.('input[type="search"]').forEach(el => { if (!el.closest(".v53-picker-dialog")) enhanceSearch(el); });
    root.querySelectorAll?.('input[type="number"]:not([inputmode])').forEach(el => el.setAttribute("inputmode","numeric"));
  }
  function refresh() {
    refreshQueued = false;
    for (const [control,entry] of controls) {
      if (!control.isConnected) { controls.delete(control); continue; }
      syncControl(control,entry);
      if (fieldErrors.has(control) && (control.validity.valid || control.disabled || control.closest('[hidden],.hidden'))) clearError(control);
    }
    for (const [control,entry] of searches) {
      if (!control.isConnected) { searches.delete(control); continue; }
      if (entry.clear.hidden !== !control.value) entry.clear.hidden = !control.value;
      if (entry.clear.disabled !== control.disabled) entry.clear.disabled = control.disabled;
    }
    for (const [control,entry] of passwords) {
      if (!control.isConnected) { passwords.delete(control); continue; }
      if (entry.toggle.disabled !== control.disabled) entry.toggle.disabled = control.disabled;
      if (control.type === "text" && ((entry.lastValue && !control.value) || !visible(control))) entry.setVisible(false);
      entry.lastValue = control.value;
    }
    for (const [control] of fieldErrors) if (!control.isConnected) fieldErrors.delete(control);
  }
  function scheduleRefresh() {
    if (!refreshQueued) {
      refreshQueued = true;
      requestAnimationFrame(refresh);
    }
  }
  function commit(control, value) {
    if (control.disabled || control.readOnly) return;
    const previous = control.value;
    control.value = value;
    if (control.value !== previous) {
      control.dispatchEvent(new Event("input",{bubbles:true}));
      control.dispatchEvent(new Event("change",{bubbles:true}));
    }
    refresh();
  }

  function makePicker(control, entry, className, description) {
    const backdrop = make("div","app-dialog-backdrop v53-picker-backdrop");
    const pane = make("section",`app-dialog v53-picker-dialog ${className}`);
    pane.setAttribute("role","dialog");
    pane.setAttribute("aria-modal","true");
    const title = make("h3","v53-picker-title",getLabel(control));
    title.id = uid("picker-title");
    pane.setAttribute("aria-labelledby",title.id);
    const header = make("header","v53-picker-header");
    const heading = make("div","v53-picker-heading");
    heading.append(title);
    if (description) heading.append(make("p","v53-picker-subtitle",description));
    const close = button("v53-icon-button v53-close-button","×","關閉選擇器");
    header.append(heading,close);
    const body = make("div","v53-picker-body");
    const actions = make("footer","v53-picker-footer");
    pane.append(header,body,actions);
    backdrop.append(pane);
    document.body.append(backdrop);
    entry.trigger.setAttribute("aria-expanded","true");
    modalOpened(backdrop);
    let closed = false;
    const finish = (value, apply = false) => {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", escape, true);
      entry.trigger.setAttribute("aria-expanded","false");
      backdrop.classList.remove("show");
      modalClosed(backdrop);
      window.setTimeout(() => backdrop.remove(),180);
      if (apply) commit(control,value);
    };
    const escape = event => {
      if (event.key === "Escape" && isTopModal(backdrop)) {
        event.preventDefault(); event.stopImmediatePropagation(); finish();
      }
    };
    document.addEventListener("keydown",escape,true);
    close.addEventListener("click",() => finish());
    backdrop.addEventListener("click",event => { if (event.target === backdrop) finish(); });
    const cancel = button("secondary-btn","取消");
    cancel.addEventListener("click",() => finish());
    actions.append(cancel);
    requestAnimationFrame(() => { if (!closed) backdrop.classList.add("show"); });
    return {backdrop,pane,body,actions,finish,close};
  }

  function openSelect(control, entry) {
    const picker = makePicker(control,entry,"v53-select-dialog","選擇一個項目");
    const list = make("div","v53-option-list");
    list.setAttribute("role","listbox");
    list.setAttribute("aria-label",getLabel(control));
    const options = [...control.options];
    const rows = [];
    let selectedButton = null;
    for (const option of options) {
      if (option.hidden || option.parentElement?.hidden) continue;
      const row = button("v53-option");
      row.setAttribute("role","option");
      row.setAttribute("aria-selected",String(option.selected));
      row.disabled = option.disabled || (option.parentElement?.tagName === "OPTGROUP" && option.parentElement.disabled);
      const label = make("span","v53-option-label",option.label);
      const check = make("span","v53-option-check","✓");
      check.setAttribute("aria-hidden","true");
      row.append(label,check);
      if (option.selected) selectedButton = row;
      row.addEventListener("click",() => picker.finish(option.value,true));
      list.append(row);
      rows.push(row);
    }
    let search = null;
    if (rows.length > 8) {
      search = make("input","v53-option-search");
      search.type = "search"; search.placeholder = "搜尋選項"; search.setAttribute("aria-label","搜尋選項");
      const empty = make("p","v53-option-empty","沒有符合的選項");
      empty.hidden = true;
      search.addEventListener("input",() => {
        const q = search.value.trim().toLocaleLowerCase();
        rows.forEach(row => { row.hidden = !row.textContent.toLocaleLowerCase().includes(q); });
        empty.hidden = rows.some(row => !row.hidden);
      });
      picker.body.append(search,empty);
    }
    picker.body.append(list);
    const activeRows = () => rows.filter(row => !row.disabled && !row.hidden);
    list.addEventListener("keydown",event => {
      const active = activeRows(); if (!active.length) return;
      const pos = active.indexOf(document.activeElement);
      let next;
      if (event.key === "ArrowDown") next = active[Math.min(active.length-1,pos+1)];
      if (event.key === "ArrowUp") next = active[Math.max(0,pos-1)];
      if (event.key === "Home") next = active[0];
      if (event.key === "End") next = active[active.length-1];
      if (next) { event.preventDefault(); next.focus(); }
    });
    search?.addEventListener("keydown",event => {
      if (event.key === "ArrowDown" && activeRows().length) {event.preventDefault(); activeRows()[0].focus();}
    });
    requestAnimationFrame(() => {
      const focus = selectedButton && !selectedButton.disabled ? selectedButton : activeRows()[0] || picker.close;
      focusElement(focus,true);
      if (selectedButton) selectedButton.scrollIntoView({block:"nearest"});
    });
  }

  function openCalendar(control, entry) {
    const monthOnly = pickerKind(control) === "month";
    const now = today();
    const initial = parseKey(control.value) || parseKey(control.min) || now;
    let year = initial.year, month = initial.month, browseMonths = monthOnly;
    const picker = makePicker(control,entry,"v53-calendar-dialog",monthOnly ? "選擇年份與月份" : "選擇日期");
    const nav = make("div","v53-calendar-nav");
    const prev = button("v53-icon-button","‹","上一個月");
    const next = button("v53-icon-button","›","下一個月");
    const center = make("div","v53-calendar-center");
    const yearWrap = make("label","v53-year-field");
    const yearInput = make("input","v53-year-input");
    yearInput.type = "number"; yearInput.min = "1"; yearInput.max = "9999"; yearInput.step = "1"; yearInput.inputMode = "numeric";
    yearInput.setAttribute("aria-label","年份");
    yearWrap.append(yearInput,make("span","","年"));
    const monthSwitch = button("v53-month-switch","", "切換月份選擇");
    center.append(yearWrap,monthSwitch); nav.append(prev,center,next);
    const grid = make("div","v53-calendar-grid");
    const help = make("p","v53-calendar-help");
    picker.body.append(nav,grid,help);
    const current = button("secondary-btn",monthOnly ? "本月" : "今天");
    picker.actions.prepend(current);
    if (!control.required) {
      const clear = button("text-btn v53-picker-clear","清除");
      picker.actions.prepend(clear);
      clear.addEventListener("click",() => picker.finish("",true));
    }
    const within = value => (!control.min || value >= control.min) && (!control.max || value <= control.max);
    const currentKey = monthOnly ? monthKey(now.year,now.month) : dateKey(now.year,now.month,now.day);
    current.disabled = !within(currentKey);
    current.addEventListener("click",() => picker.finish(currentKey,true));
    function setYear() {
      const candidate = Number(yearInput.value);
      // Do not change the displayed year for partial/invalid typing.
      if (Number.isInteger(candidate) && candidate >= 1 && candidate <= 9999) year = candidate;
      yearInput.value = String(year);
      renderGrid();
    }
    yearInput.addEventListener("change",setYear);
    yearInput.addEventListener("keydown",event => { if (event.key === "Enter") { event.preventDefault(); event.stopPropagation(); setYear(); } });
    function move(offset) {
      if (browseMonths) year = Math.max(1,Math.min(9999,year+offset));
      else {
        const date = localDate(year,month+offset,1);
        if (date.getFullYear() < 1 || date.getFullYear() > 9999) return;
        year = date.getFullYear(); month = date.getMonth();
      }
      renderGrid();
    }
    prev.addEventListener("click",() => move(-1));
    next.addEventListener("click",() => move(1));
    monthSwitch.addEventListener("click",() => { if (!monthOnly) { browseMonths = !browseMonths; renderGrid(); } });
    function renderGrid() {
      yearInput.value = String(year);
      monthSwitch.hidden = monthOnly;
      monthSwitch.textContent = browseMonths ? "選擇月份 ▾" : `${month+1} 月 ▾`;
      prev.setAttribute("aria-label",browseMonths ? "上一年" : "上一個月");
      next.setAttribute("aria-label",browseMonths ? "下一年" : "下一個月");
      prev.disabled = year === 1 && (browseMonths || month === 0);
      next.disabled = year === 9999 && (browseMonths || month === 11);
      grid.replaceChildren();
      grid.classList.toggle("v53-month-grid",browseMonths);
      grid.classList.toggle("v53-day-grid",!browseMonths);
      const addCell = (label,key,disabled,onClick,isNow) => {
        const cell = button("v53-calendar-cell",label,key);
        cell.disabled = disabled;
        cell.dataset.key = key;
        if (key === control.value) { cell.classList.add("is-selected"); cell.setAttribute("aria-pressed","true"); }
        if (isNow) { cell.classList.add("is-today"); cell.setAttribute("aria-current","date"); }
        cell.addEventListener("click",onClick);
        grid.append(cell);
      };
      if (browseMonths) {
        for (let m=0;m<12;m++) {
          const key = monthKey(year,m);
          const first = dateKey(year,m,1), last = dateKey(year,m,localDate(year,m+1,0).getDate());
          const disabled = monthOnly ? !within(key) : (!!control.min && last < control.min) || (!!control.max && first > control.max);
          addCell(`${m+1} 月`,key,disabled,() => {
            if (monthOnly) picker.finish(key,true);
            else {month=m; browseMonths=false; renderGrid(); focusElement(grid.querySelector("button:not([disabled])"),true);}
          },year===now.year && m===now.month);
          if (!monthOnly && key === control.value.slice(0,7)) grid.lastElementChild.classList.add("is-selected");
        }
      } else {
        ["日","一","二","三","四","五","六"].forEach(label => grid.append(make("span","v53-weekday",label)));
        const start = localDate(year,month,1).getDay(), count = localDate(year,month+1,0).getDate();
        for (let i=0;i<start;i++) grid.append(make("span","v53-calendar-blank"));
        for (let day=1;day<=count;day++) {
          const key = dateKey(year,month,day);
          addCell(String(day),key,!within(key),() => picker.finish(key,true),key===currentKey);
        }
      }
      help.textContent = [control.min ? `最早：${control.min}` : "",control.max ? `最晚：${control.max}` : ""].filter(Boolean).join("　");
      help.hidden = !help.textContent;
    }
    grid.addEventListener("keydown",event => {
      const cells = [...grid.querySelectorAll("button")];
      const i = cells.indexOf(document.activeElement);
      if (i < 0) return;
      const offsets = {ArrowLeft:-1,ArrowRight:1,ArrowUp:browseMonths?-3:-7,ArrowDown:browseMonths?3:7};
      if (!(event.key in offsets)) return;
      event.preventDefault();
      const offset = offsets[event.key];
      let n = i + offset;
      while (n>=0 && n<cells.length && cells[n].disabled) n += Math.sign(offset);
      if (cells[n]) cells[n].focus();
    });
    renderGrid();
    requestAnimationFrame(() => focusElement(grid.querySelector(".is-selected:not([disabled])") || grid.querySelector(".is-today:not([disabled])") || grid.querySelector("button:not([disabled])") || yearInput,true));
  }

  function clearError(control) {
    const record = fieldErrors.get(control);
    if (!record) return;
    record.node.remove();
    control.classList.remove("v53-invalid");
    control.removeAttribute("aria-invalid");
    if (record.previousDescription) control.setAttribute("aria-describedby",record.previousDescription);
    else control.removeAttribute("aria-describedby");
    const trigger = controls.get(control)?.trigger;
    if (trigger) {trigger.classList.remove("is-invalid"); trigger.removeAttribute("aria-invalid"); trigger.removeAttribute("aria-describedby");}
    fieldErrors.delete(control);
  }
  function validationText(control) {
    const validity = control.validity;
    const label = getLabel(control);
    if (validity.valueMissing) return `請${controls.has(control) ? "選擇" : "填寫"}${label}。`;
    if (validity.typeMismatch) return control.type === "url" ? "請輸入完整網址，例如 https://example.com。" : "請確認輸入格式。";
    if (validity.badInput) return "請輸入有效的數字或日期。";
    if (validity.rangeUnderflow) return `不得小於 ${control.min}。`;
    if (validity.rangeOverflow) return `不得大於 ${control.max}。`;
    if (validity.stepMismatch) return "請輸入符合欄位要求的數值。";
    if (validity.tooShort || validity.tooLong) return "請確認輸入長度。";
    if (validity.patternMismatch) return "請確認輸入格式。";
    return control.validationMessage || "請確認這個欄位。";
  }
  function markError(control) {
    clearError(control);
    const anchor = controls.get(control)?.shell || searches.get(control)?.shell || control.closest(".password-input-wrap,.v53-password-shell") || control;
    const node = make("span","v53-field-error",validationText(control));
    node.id = uid("error");
    node.setAttribute("role","alert");
    anchor.after(node);
    control.classList.add("v53-invalid");
    control.setAttribute("aria-invalid","true");
    const previousDescription = control.getAttribute("aria-describedby") || "";
    control.setAttribute("aria-describedby",[previousDescription,node.id].filter(Boolean).join(" "));
    const trigger = controls.get(control)?.trigger;
    if (trigger) {trigger.classList.add("is-invalid"); trigger.setAttribute("aria-invalid","true"); trigger.setAttribute("aria-describedby",node.id);}
    fieldErrors.set(control,{node,previousDescription});
  }
  // Cancel browser validation bubbles while retaining browser form validity.
  document.addEventListener("invalid",event => {
    const control = event.target;
    if (!(control instanceof HTMLElement) || !control.validity || control.type === "hidden") return;
    event.preventDefault();
    for (let el=control.parentElement;el;el=el.parentElement) if(el.tagName==="DETAILS") el.open=true;
    if (control.closest('[hidden],.hidden')) return;
    markError(control);
    if (!firstInvalid) firstInvalid = control;
    if (!invalidQueued) {
      invalidQueued = true;
      requestAnimationFrame(() => {
        invalidQueued = false;
        const target = firstInvalid;
        firstInvalid = null;
        focusElement(controls.get(target)?.trigger || target);
      });
    }
  },true);
  for (const type of ["input","change"]) document.addEventListener(type,event => {
    if (fieldErrors.has(event.target) && event.target.validity.valid) clearError(event.target);
    scheduleRefresh();
  });
  document.addEventListener("reset",event => {
    for (const [control,entry] of passwords) if (event.target.contains(control) && control.type === "text") entry.setVisible(false);
    for (const [control] of fieldErrors) if (event.target.contains(control)) clearError(control);
    scheduleRefresh();
  });
  // Added history forms and other dynamic controls receive the same enhancements.
  const observer = new MutationObserver(records => {
    for (const rec of records) if(rec.type === "childList") rec.addedNodes.forEach(node => { if(node.nodeType === 1) enhance(node); });
    scheduleRefresh();
  });
  enhance(document);
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["disabled","required","readonly","selected","min","max","hidden","type"]});
  function updateVisualViewport() {
    const viewport = window.visualViewport;
    if (!viewport) return;
    document.documentElement.style.setProperty("--v53-viewport-height",`${viewport.height}px`);
    document.documentElement.style.setProperty("--v53-viewport-top",`${viewport.offsetTop}px`);
  }
  window.visualViewport?.addEventListener("resize",updateVisualViewport);
  window.visualViewport?.addEventListener("scroll",updateVisualViewport);
  updateVisualViewport();
  window.PaymentUI = {refresh,scheduleRefresh,enhance,modalOpened,modalClosed,isTopModal};
})();
