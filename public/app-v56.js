const STORAGE_KEY = "credit-card-reminder-v5";
const LEGACY_KEYS = ["credit-card-reminder-v4", "credit-card-reminder-v2", "credit-card-reminder-v1"];

const form = document.querySelector("#cardForm");
const cardList = document.querySelector("#cardList");
const emptyState = document.querySelector("#emptyState");
const filterSelect = document.querySelector("#filterSelect");
const typeFilterSelect = document.querySelector("#typeFilterSelect");
const searchInput = document.querySelector("#searchInput");
const billBulkToolbar = document.querySelector("#billBulkToolbar");
const selectAllBills = document.querySelector("#selectAllBills");
const selectedBillsCount = document.querySelector("#selectedBillsCount");
const markSelectedBillsPaidBtn = document.querySelector("#markSelectedBillsPaidBtn");
const uploadSelectedBillsCalendarBtn = document.querySelector("#uploadSelectedBillsCalendarBtn");
const deleteSelectedBillsBtn = document.querySelector("#deleteSelectedBillsBtn");
const monthDueCount = document.querySelector("#monthDueCount");
const monthDueList = document.querySelector("#monthDueList");
const monthDueSelection = document.querySelector("#monthDueSelection");
const monthDueSelectedCount = document.querySelector("#monthDueSelectedCount");
const monthDueSelectedTotal = document.querySelector("#monthDueSelectedTotal");
const clearMonthDueSelectionBtn = document.querySelector("#clearMonthDueSelection");
const priorityDueCount = document.querySelector("#priorityDueCount");
const priorityDueList = document.querySelector("#priorityDueList");
const billFilterChipButtons = document.querySelectorAll("[data-bill-filter-chip]");
const billFilterChipCounts = {
  all: document.querySelector("#chipAllCount"),
  overdue: document.querySelector("#chipOverdueCount"),
  week: document.querySelector("#chipWeekCount"),
  month: document.querySelector("#chipMonthCount"),
  auto: document.querySelector("#chipAutoCount")
};
const resetBtn = document.querySelector("#resetBtn");
const formTitle = document.querySelector("#formTitle");
const installBtn = document.querySelector("#installBtn");
const exportBtn = document.querySelector("#exportBtn");
const importBtn = document.querySelector("#importBtn");
const importFile = document.querySelector("#importFile");
const historyList = document.querySelector("#historyList");
const clearHistoryBtn = document.querySelector("#clearHistoryBtn");
const toggleHistoryBtn = document.querySelector("#toggleHistoryBtn");
const historyMonthInput = document.querySelector("#historyMonthInput");
const historyPrevMonthBtn = document.querySelector("#historyPrevMonthBtn");
const historyNextMonthBtn = document.querySelector("#historyNextMonthBtn");
const historyCurrentMonthBtn = document.querySelector("#historyCurrentMonthBtn");
const historyAverage = document.querySelector("#historyAverage");
const historyMonthChange = document.querySelector("#historyMonthChange");
const historyMonthChangeHint = document.querySelector("#historyMonthChangeHint");
const historyMonthTotalLabel = document.querySelector("#historyMonthTotalLabel");
const historyMonthTotalHint = document.querySelector("#historyMonthTotalHint");
const historyCategoryList = document.querySelector("#historyCategoryList");
const historyCategorySubtitle = document.querySelector("#historyCategorySubtitle");
const historyTrendList = document.querySelector("#historyTrendList");
const historyDetailTitle = document.querySelector("#historyDetailTitle");
const historyDetailSubtitle = document.querySelector("#historyDetailSubtitle");
const notifyBtn = document.querySelector("#notifyBtn");
const testNotifyBtn = document.querySelector("#testNotifyBtn");
const backupReminder = document.querySelector("#backupReminder");
const backupReminderText = document.querySelector("#backupReminderText");
const backupNowBtn = document.querySelector("#backupNowBtn");
const googleClientIdInput = document.querySelector("#googleClientId");
const saveGoogleClientIdBtn = document.querySelector("#saveGoogleClientIdBtn");
const googleCalendarStatus = document.querySelector("#googleCalendarStatus");
const disconnectGoogleCalendarBtn = document.querySelector("#disconnectGoogleCalendarBtn");
const googleDriveStatus = document.querySelector("#googleDriveStatus");
const backupToGoogleDriveBtn = document.querySelector("#backupToGoogleDriveBtn");
const restoreFromGoogleDriveBtn = document.querySelector("#restoreFromGoogleDriveBtn");
const accountWorkspace = document.querySelector("#accountWorkspace");
const accountFormDetails = document.querySelector("#accountFormDetails");
const accountImportDetails = document.querySelector("#accountImportDetails");
const accountSubtabButtons = document.querySelectorAll("[data-account-view]");
const accountSubtabPanels = document.querySelectorAll("[data-account-view-panel]");
const accountSearchInput = document.querySelector("#accountSearchInput");
const importBrowserPasswordsBtn = document.querySelector("#importBrowserPasswordsBtn");
const browserPasswordImportFile = document.querySelector("#browserPasswordImportFile");
const accountForm = document.querySelector("#accountForm");
const accountList = document.querySelector("#accountList");
const accountEmptyState = document.querySelector("#accountEmptyState");
const resetAccountBtn = document.querySelector("#resetAccountBtn");
const accountVaultLock = document.querySelector("#accountVaultLock");
const accountVaultForm = document.querySelector("#accountVaultForm");
const accountVaultPassword = document.querySelector("#accountVaultPassword");
const unlockAccountBtn = document.querySelector("#unlockAccountBtn");
const forgotMasterPasswordBtn = document.querySelector("#forgotMasterPasswordBtn");
const accountVaultStatus = document.querySelector("#accountVaultStatus");
const lockAccountBtn = document.querySelector("#lockAccountBtn");
const changeMasterPasswordBtn = document.querySelector("#changeMasterPasswordBtn");
const changeMasterPasswordForm = document.querySelector("#changeMasterPasswordForm");
const newMasterPassword = document.querySelector("#newMasterPassword");
const confirmMasterPassword = document.querySelector("#confirmMasterPassword");
const cancelChangeMasterPasswordBtn = document.querySelector("#cancelChangeMasterPasswordBtn");
const accountBulkToolbar = document.querySelector("#accountBulkToolbar");
const selectAllAccounts = document.querySelector("#selectAllAccounts");
const selectedAccountsCount = document.querySelector("#selectedAccountsCount");
const deleteSelectedAccountsBtn = document.querySelector("#deleteSelectedAccountsBtn");
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll("[data-tab-panel]");
const billSubtabPanels = document.querySelectorAll("[data-bill-view-panel]");
const statementDateField = document.querySelector("#statementDateField");
const dueDateField = document.querySelector("#dueDateField");
const monthlyPaymentDayField = document.querySelector("#monthlyPaymentDayField");
const minimumAmountField = document.querySelector("#minimumAmountField");
const dateAmountTitle = document.querySelector("#dateAmountTitle");
const dateAmountHint = document.querySelector("#dateAmountHint");
const paymentScheduleHint = document.querySelector("#paymentScheduleHint");
const bankNameLabelText = document.querySelector("#bankNameLabelText");
const cardNameLabelText = document.querySelector("#cardNameLabelText");
const statementDateLabelText = document.querySelector("#statementDateLabelText");
const dueDateLabelText = document.querySelector("#dueDateLabelText");
const monthlyPaymentDayLabelText = document.querySelector("#monthlyPaymentDayLabelText");
const amountLabelText = document.querySelector("#amountLabelText");
const rentExtraField = document.querySelector("#rentExtraField");
const rentTotalPreview = document.querySelector("#rentTotalPreview");
const recurrenceIntervalField = document.querySelector("#recurrenceIntervalField");
const customCycleMonthsField = document.querySelector("#customCycleMonthsField");
const toggleAccountPasswordInput = document.querySelector("#toggleAccountPasswordInput");
const dashboardElements = {
  monthPaid: document.querySelector("#dashboardMonthPaid"),
  monthPaidCount: document.querySelector("#dashboardMonthPaidCount"),
  monthUnpaid: document.querySelector("#dashboardMonthUnpaid"),
  monthUnpaidCount: document.querySelector("#dashboardMonthUnpaidCount"),
  overdueCount: document.querySelector("#dashboardOverdueCount"),
  overdueAmount: document.querySelector("#dashboardOverdueAmount"),
  monthExpected: document.querySelector("#dashboardMonthExpected")
};

let loadedState = { cards: [], history: [], encryptedAccounts: null, legacyAccounts: [], settings: defaultSettings() };
let cards = [];
let history = [];
let encryptedAccounts = null;
let settings = defaultSettings();
let accounts = [];
let legacyAccounts = [];
let accountVaultUnlocked = false;
let accountVaultPasswordCache = "";
let deferredPrompt = null;
let isHistoryExpanded = false;
let selectedHistoryMonth = getMonthKeyFromDate(new Date());
let googleTokenClient = null;
let googleAccessToken = "";
let accountSearchKeyword = "";
let selectedAccountIds = new Set();
let selectedBillIds = new Set();
let selectedMonthDueIds = new Set();
let activeDashboardFilter = "";
let activeBillView = "list";
let activeTodoKind = "urgent";
let activeHistoryView = "detail";
let activeMainTab = "bills";
let billSelectionMode = false;
let accountSelectionMode = false;
let paidGroupOpen = false;
let paidGroupOverride=null;
let billReturn = null;
let accountReturnScroll = 0;
let billFormDirty = false;
let accountFormDirty = false;
let billLayout = "list";
const billSortSelect = document.querySelector("#billSortSelect");
const V56=globalThis.PaymentViewModel;
const validBillSorts = V56.choices.sort;
let workspaceFilters={...V56.defaults};
let billGroupMode="auto",billSecondarySort="default",billDensity="comfortable",billSummaryMode="show",billPaidMode="collapse";
function scopedUiKey(key) {
  return window.PaymentCloud?.scopeId?.("payment-manager-ui-v56:"+key)||"payment-manager-ui-v56:"+key;
}
function getUiPreference(key, fallback) {
  try { return localStorage.getItem(scopedUiKey(key)) || (["bill-layout","bill-sort"].includes(key)?localStorage.getItem("payment-manager-ui-v55:"+key):null) || fallback; } catch { return fallback; }
}
function setUiPreference(key, value) {
  try { localStorage.setItem(scopedUiKey(key),value); } catch {}
}
function scrollPage(top=0) { window.scrollTo({top:Math.max(0,top),behavior:"auto"}); }
function updateWorkspaceState() {
  const accountView = document.querySelector(".account-subtab-btn.active")?.dataset.accountView || "list";
  document.body?.classList.toggle("v55-form-active", (activeMainTab === "bills" && activeBillView === "form") || (activeMainTab === "accounts" && accountVaultUnlocked && accountView === "form"));
  document.body?.classList.toggle("v55-has-add", (activeMainTab==="bills" && activeBillView==="list") || (activeMainTab==="accounts" && accountVaultUnlocked && accountView==="list"));
  const header = document.querySelector("#billPageHead");
  if (header) header.hidden = activeBillView !== "list";
}
function switchHistoryView(view, options={}) {
  activeHistoryView = ["detail","analysis","forecast"].includes(view) ? view : "detail";
  document.querySelectorAll("[data-history-view]").forEach(button => {
    const active = button.dataset.historyView === activeHistoryView;
    button.classList.toggle("active",active); button.setAttribute("aria-pressed",String(active));
  });
  document.querySelectorAll("[data-history-view-panel]").forEach(panel => panel.hidden = panel.dataset.historyViewPanel !== activeHistoryView);
  const monthPanel = document.querySelector("#historyMonthPanel");
  if (monthPanel) monthPanel.hidden = activeHistoryView === "forecast";
  switchTab("history", options); window.PaymentUI?.scheduleRefresh();
}
async function leaveBillEditor() {
  if (form?.dataset.saving) return;
  if (billFormDirty && !await showAppConfirm("尚未儲存的變更將會取消，確定返回嗎？",{title:"取消編輯",confirmText:"放棄變更",type:"warning"})) return;
  resetForm(); returnFromBillForm();
}
function returnFromBillForm() {
  const destination = billReturn || {tab:"bills",scroll:0};
  billReturn = null;
  switchBillView("list",{scroll:false});
  switchTab(destination.tab,{scroll:false});
  requestAnimationFrame(()=>scrollPage(destination.scroll));
}
function openNewBill() {
  if (activeBillView === "form") { switchTab("bills"); return; }
  billReturn = {tab:activeMainTab,scroll:window.scrollY};
  resetForm(); switchBillView("form");
}
async function returnFromAccountForm() {
  if (accountFormDirty && !await showAppConfirm("尚未儲存的帳號變更將會取消，確定返回嗎？",{title:"取消編輯",confirmText:"放棄變更",type:"warning"})) return;
  resetAccountForm(); switchAccountView("list",{scroll:false}); requestAnimationFrame(()=>scrollPage(accountReturnScroll));
}


const ACCOUNT_MAX_UNLOCK_ATTEMPTS = 5;
const ACCOUNT_LOCKOUT_MS = 60 * 60 * 1000;
const GOOGLE_SCOPES = "https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/drive.appdata";
const GOOGLE_DRIVE_BACKUP_FILE_NAME = "payment-manager-backup.json";
const BILL_TYPE_CONFIGS = {
  "credit-card": {
    schedule: "credit-card",
    defaultAmountMode: "variable",
    bankLabel: "銀行名稱",
    cardLabel: "信用卡 / 帳單名稱（選填）",
    bankPlaceholder: "例如：玉山銀行、台新銀行",
    cardPlaceholder: "例如：U Bear 卡、FlyGo 卡，可不填",
    title: "帳單日、截止日與金額",
    hint: "信用卡需要帳單日、繳費截止日與最低應繳金額。金額通常每期不同，預設為浮動金額。",
    note: "信用卡帳單會顯示帳單日、繳費截止日、應繳金額與最低應繳金額。"
  },
  utilities: {
    schedule: "due-only",
    defaultAmountMode: "variable",
    bankLabel: "繳費單位",
    cardLabel: "帳單名稱 / 戶號備註（選填）",
    bankPlaceholder: "例如：台電、自來水、瓦斯或天然氣公司",
    cardPlaceholder: "例如：家裡電費、瓦斯費、天然氣費，可不填",
    title: "截止日與金額",
    hint: "水電、瓦斯與天然氣通常只需要繳費截止日與本期金額，不需要填信用卡帳單日。",
    note: "水電、瓦斯與天然氣屬於每期金額可能不同的帳單，已繳後建立下期時金額會清空，方便下期重新輸入。"
  },
  telecom: {
    schedule: "due-only",
    defaultAmountMode: "variable",
    bankLabel: "電信 / 網路公司",
    cardLabel: "門號 / 帳單名稱（選填）",
    bankPlaceholder: "例如：中華電信、遠傳、台灣大哥大",
    cardPlaceholder: "例如：手機門號、家用網路，可不填",
    title: "截止日與金額",
    hint: "電信與網路通常只需要繳費截止日與本期金額。若每月固定也可以把金額模式改成固定。",
    note: "電信與網路預設為浮動金額，也可改為固定金額。"
  },
  insurance: {
    schedule: "due-only",
    defaultAmountMode: "fixed",
    bankLabel: "保險公司",
    cardLabel: "保單 / 項目名稱（選填）",
    bankPlaceholder: "例如：國泰人壽、富邦產險",
    cardPlaceholder: "例如：汽車保險、醫療險，可不填",
    title: "繳費日期與金額",
    hint: "保險費通常沒有信用卡帳單日，填繳費截止日即可；若金額固定，下期會自動保留。",
    note: "保險費預設為固定金額，已繳後建立下期會保留金額。"
  },
  subscription: {
    schedule: "monthly",
    defaultAmountMode: "fixed",
    bankLabel: "服務名稱",
    cardLabel: "方案 / 用途（選填）",
    bankPlaceholder: "例如：Netflix、Spotify、iCloud",
    cardPlaceholder: "例如：家庭方案、雲端空間，可不填",
    title: "每月扣款日與金額",
    hint: "訂閱制只需要付款日期與每期金額，可在基本資料選月繳或年繳等週期。",
    note: "訂閱與會員依所選週期建立下期；可設定到期日及續約提醒。"
  },
  rent: {
    schedule: "monthly",
    defaultAmountMode: "fixed",
    bankLabel: "房東 / 租屋名稱",
    cardLabel: "房租名稱（選填）",
    bankPlaceholder: "例如：房東王先生、台中租屋處",
    cardPlaceholder: "例如：每月房租，可不填",
    title: "每月付款日與房租總額",
    hint: "房租可填固定房租，收到帳單時再手動加上水費與電費，系統會自動加總本期應繳。",
    note: "房租不需要帳單日；固定房租會保留到下期，水費與電費會在建立下期時清空。"
  },
  management: {
    schedule: "monthly",
    defaultAmountMode: "fixed",
    bankLabel: "社區 / 管委會名稱",
    cardLabel: "管理費名稱（選填）",
    bankPlaceholder: "例如：XX 社區管委會",
    cardPlaceholder: "例如：每月管理費，可不填",
    title: "每月付款日與金額",
    hint: "管理費可選每月、每季或自訂週期；季繳請填完整本期付款日期。",
    note: "管理費不需要帳單日，依所選週期續建，固定金額會保留。"
  },
  loan: {
    schedule: "monthly",
    defaultAmountMode: "fixed",
    bankLabel: "銀行 / 貸款單位",
    cardLabel: "貸款名稱（選填）",
    bankPlaceholder: "例如：房貸銀行、車貸公司",
    cardPlaceholder: "例如：房貸、車貸、分期，可不填",
    title: "每月扣款日與金額",
    hint: "貸款請填本次待繳第幾期、總期數、本期付款日期及每期金額。既有未設定期數的貸款可在結束管理選「分期」。",
    note: "貸款預設為固定金額，下期會保留金額。"
  },
  other: {
    schedule: "due-only",
    defaultAmountMode: "variable",
    bankLabel: "單位 / 公司名稱",
    cardLabel: "項目名稱（選填）",
    bankPlaceholder: "例如：繳費單位或公司名稱",
    cardPlaceholder: "例如：停車費、學費、其他費用，可不填",
    title: "截止日與金額",
    hint: "其他費用只需要填繳費截止日與金額；固定金額可自行切換。",
    note: "其他類型預設為浮動金額。"
  }
};

Object.assign(BILL_TYPE_CONFIGS, {"parking": {"schedule": "monthly", "defaultAmountMode": "fixed", "bankLabel": "停車場 / 管理單位", "cardLabel": "項目名稱（選填）", "bankPlaceholder": "停車場 / 管理單位", "cardPlaceholder": "例如：停車／月租車位", "title": "本期付款日與金額", "hint": "請依實際帳單設定付款日期、金額及重複週期。", "note": "日期與週期由你依帳單設定；一次性費用請選手動、不建立下期。"}, "education": {"schedule": "due-only", "defaultAmountMode": "variable", "bankLabel": "學校 / 補習班", "cardLabel": "項目名稱（選填）", "bankPlaceholder": "學校 / 補習班", "cardPlaceholder": "例如：教育／學費", "title": "本期付款日與金額", "hint": "請依實際帳單設定付款日期、金額及重複週期。", "note": "日期與週期由你依帳單設定；一次性費用請選手動、不建立下期。"}, "tax": {"schedule": "due-only", "defaultAmountMode": "variable", "bankLabel": "稽徵機關", "cardLabel": "項目名稱（選填）", "bankPlaceholder": "稽徵機關", "cardPlaceholder": "例如：汽車牌照稅、房屋稅、地價稅", "title": "本期付款日與金額", "hint": "請依實際帳單設定付款日期、金額及重複週期。", "note": "日期與週期由你依帳單設定；一次性費用請選手動、不建立下期。"}, "vehicle-fee": {"schedule": "due-only", "defaultAmountMode": "variable", "bankLabel": "繳費單位", "cardLabel": "項目名稱（選填）", "bankPlaceholder": "繳費單位", "cardPlaceholder": "例如：汽機車燃料使用費", "title": "本期付款日與金額", "hint": "請依實際帳單設定付款日期、金額及重複週期。", "note": "日期與週期由你依帳單設定；一次性費用請選手動、不建立下期。"}, "social-insurance": {"schedule": "due-only", "defaultAmountMode": "variable", "bankLabel": "投保 / 繳費單位", "cardLabel": "項目名稱（選填）", "bankPlaceholder": "投保 / 繳費單位", "cardPlaceholder": "例如：健保／勞保費", "title": "本期付款日與金額", "hint": "請依實際帳單設定付款日期、金額及重複週期。", "note": "日期與週期由你依帳單設定；一次性費用請選手動、不建立下期。"}, "shopping-installment": {"schedule": "monthly", "defaultAmountMode": "fixed", "bankLabel": "商家 / 分期單位", "cardLabel": "項目名稱（選填）", "bankPlaceholder": "商家 / 分期單位", "cardPlaceholder": "例如：購物分期", "title": "本期付款日與金額", "hint": "請依實際帳單設定付款日期、金額及重複週期。", "note": "已列入信用卡帳單的分期，請勾選僅追蹤，避免重複計入支出。"}});

const FIXED_PAYMENT_TYPES = new Set(["rent", "management", "subscription", "loan"]);

const fields = {
  trackingOnly: document.querySelector("#trackingOnly"),
  coverageStartDate: document.querySelector("#coverageStartDate"),
  coverageEndDate: document.querySelector("#coverageEndDate"),
  leaseEndDate: document.querySelector("#leaseEndDate"),

  planType: document.querySelector("#planType"),
  totalPeriods: document.querySelector("#totalPeriods"),
  currentPeriod: document.querySelector("#currentPeriod"),
  subscriptionEndDate: document.querySelector("#subscriptionEndDate"),
  renewalRemindDays: document.querySelector("#renewalRemindDays"),
  cardId: document.querySelector("#cardId"),
  billType: document.querySelector("#billType"),
  bankName: document.querySelector("#bankName"),
  cardName: document.querySelector("#cardName"),
  statementDate: document.querySelector("#statementDate"),
  dueDate: document.querySelector("#dueDate"),
  amount: document.querySelector("#amount"),
  rentWaterAmount: document.querySelector("#rentWaterAmount"),
  rentElectricAmount: document.querySelector("#rentElectricAmount"),
  amountMode: document.querySelector("#amountMode"),
  minimumAmount: document.querySelector("#minimumAmount"),
  monthlyPaymentDay: document.querySelector("#monthlyPaymentDay"),
  paymentMethod: document.querySelector("#paymentMethod"),
  billingMode: document.querySelector("#billingMode"),
  recurrenceInterval: document.querySelector("#recurrenceInterval"),
  customCycleMonths: document.querySelector("#customCycleMonths"),
  paymentAccount: document.querySelector("#paymentAccount"),
  remindDays: document.querySelector("#remindDays"),
  note: document.querySelector("#note")
};

const accountFields = {
  accountId: document.querySelector("#accountId"),
  service: document.querySelector("#accountService"),
  username: document.querySelector("#accountUsername"),
  password: document.querySelector("#accountPassword"),
  url: document.querySelector("#accountUrl"),
  note: document.querySelector("#accountNote")
};


function getDialogIcon(type) {
  if (type === "danger") return "!";
  if (type === "success") return "✓";
  if (type === "warning") return "!";
  return "i";
}

function createDialogElements() {
  const backdrop = document.createElement("div");
  backdrop.className = "app-dialog-backdrop";
  backdrop.setAttribute("role", "presentation");

  const dialog = document.createElement("section");
  dialog.className = "app-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "appDialogTitle");
  dialog.setAttribute("aria-describedby", "appDialogMessage");

  backdrop.appendChild(dialog);
  document.body.appendChild(backdrop);
  window.PaymentUI?.modalOpened(backdrop);
  return { backdrop, dialog };
}

function closeDialog(backdrop) {
  backdrop.classList.remove("show");
  window.PaymentUI?.modalClosed(backdrop);
  window.setTimeout(() => backdrop.remove(), 180);
}

function showAppDialog({
  title = "提醒",
  message = "",
  type = "info",
  confirmText = "確認",
  cancelText = "取消",
  showCancel = false,
  actionText = "",
  actionUrl = ""
} = {}) {
  return new Promise(resolve => {
    const { backdrop, dialog } = createDialogElements();
    const messageHtml = String(message)
      .split("\n")
      .filter(Boolean)
      .map(line => `<p>${escapeHtml(line)}</p>`)
      .join("") || "<p></p>";
    const actionButtonHtml = actionUrl
      ? `<button type="button" class="secondary-btn app-dialog-link-btn" data-dialog-action="open-link">${escapeHtml(actionText || "開啟連結")}</button>`
      : "";

    dialog.classList.add(`dialog-${type}`);
    dialog.innerHTML = `
      <div class="app-dialog-icon" aria-hidden="true">${getDialogIcon(type)}</div>
      <div class="app-dialog-content">
        <h3 id="appDialogTitle">${escapeHtml(title)}</h3>
        <div id="appDialogMessage" class="app-dialog-message">${messageHtml}</div>
        <div class="app-dialog-actions">
          ${actionButtonHtml}
          ${showCancel ? `<button type="button" class="secondary-btn" data-dialog-action="cancel">${escapeHtml(cancelText)}</button>` : ""}
          <button type="button" class="primary-btn${type === "danger" ? " danger-action" : ""}" data-dialog-action="confirm">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

    const confirmButton = dialog.querySelector('[data-dialog-action="confirm"]');
    const cancelButton = dialog.querySelector('[data-dialog-action="cancel"]');
    const openLinkButton = dialog.querySelector('[data-dialog-action="open-link"]');
    let settled = false;
    let onKeydown;
    const finish = value => {
      if (settled) return;
      settled = true;
      if (onKeydown) document.removeEventListener("keydown", onKeydown);
      closeDialog(backdrop);
      resolve(value);
    };

    confirmButton?.addEventListener("click", () => finish(true));
    cancelButton?.addEventListener("click", () => finish(false));
    openLinkButton?.addEventListener("click", () => {
      window.open(actionUrl, "_blank", "noopener,noreferrer");
      finish(true);
    });
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop && showCancel) finish(false);
    });

    onKeydown = event => {
      if (event.defaultPrevented || (window.PaymentUI && !window.PaymentUI.isTopModal(backdrop))) return;
      if (event.key === "Escape" && showCancel) { event.preventDefault(); finish(false); }
      // Buttons and links already have native keyboard activation; do not turn Cancel into Confirm.
      if (event.key === "Enter" && !event.target?.closest?.("button,a,input,textarea,select")) {
        event.preventDefault(); finish(true);
      }
    };
    document.addEventListener("keydown", onKeydown);

    requestAnimationFrame(() => {
      backdrop.classList.add("show");
      (type === "danger" && cancelButton ? cancelButton : confirmButton)?.focus();
    });
  });
}

function showAppAlert(message, options = {}) {
  return showAppDialog({
    title: options.title || "提醒",
    message,
    type: options.type || "info",
    confirmText: options.confirmText || "知道了"
  });
}

function showAppConfirm(message, options = {}) {
  return showAppDialog({
    title: options.title || "請確認",
    message,
    type: options.type || "warning",
    confirmText: options.confirmText || "確認",
    cancelText: options.cancelText || "取消",
    showCancel: true
  });
}

function showAppChoiceDialog({
  title = "請選擇",
  message = "",
  type = "warning",
  choices = []
} = {}) {
  return new Promise(resolve => {
    const { backdrop, dialog } = createDialogElements();
    const messageHtml = String(message)
      .split("\n")
      .filter(Boolean)
      .map(line => `<p>${escapeHtml(line)}</p>`)
      .join("") || "<p></p>";
    const choiceHtml = choices.map((choice, index) => {
      const buttonClass = choice.variant === "primary"
        ? "primary-btn"
        : choice.variant === "danger"
          ? "primary-btn danger-action"
          : "secondary-btn";
      return `<button type="button" class="${buttonClass}" data-choice-index="${index}">${escapeHtml(choice.label)}</button>`;
    }).join("");

    dialog.classList.add(`dialog-${type}`);
    dialog.innerHTML = `
      <div class="app-dialog-icon" aria-hidden="true">${getDialogIcon(type)}</div>
      <div class="app-dialog-content">
        <h3 id="appDialogTitle">${escapeHtml(title)}</h3>
        <div id="appDialogMessage" class="app-dialog-message">${messageHtml}</div>
        <div class="app-dialog-actions app-dialog-choice-actions">${choiceHtml}</div>
      </div>
    `;

    let settled = false;
    let onKeydown;
    const finish = value => {
      if (settled) return;
      settled = true;
      if (onKeydown) document.removeEventListener("keydown", onKeydown);
      closeDialog(backdrop);
      resolve(value);
    };

    dialog.querySelectorAll("[data-choice-index]").forEach(button => {
      button.addEventListener("click", () => {
        const choice = choices[Number(button.dataset.choiceIndex)];
        finish(choice?.value ?? null);
      });
    });

    backdrop.addEventListener("click", event => {
      if (event.target === backdrop) finish(null);
    });

    onKeydown = event => {
      if (event.defaultPrevented || (window.PaymentUI && !window.PaymentUI.isTopModal(backdrop))) return;
      if (event.key === "Escape") { event.preventDefault(); finish(null); }
    };
    document.addEventListener("keydown", onKeydown);

    requestAnimationFrame(() => {
      backdrop.classList.add("show");
      dialog.querySelector('[data-choice-index="0"]')?.focus();
    });
  });
}

function showAppToast(message, type = "success") {
  let toast = document.querySelector(".app-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "app-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.className = `app-toast toast-${type}`;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showAppToast.timer);
  showAppToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

const DB_NAME = "payment-manager-db";
const DB_VERSION = 1;
const DB_STORE = "keyval";
const MAIN_STATE_ID = STORAGE_KEY;
const SNAPSHOT_ID = "payment-manager-versions-v1";
const MAX_SNAPSHOTS = 30;
const NOTIFIED_ID = "payment-manager-notified-v1";
const LEGACY_CLAIM_ID = "payment-manager-v54-legacy-owner-v1";
let dbPromise = null;

function supportsIndexedDB() {
  return "indexedDB" in window;
}

function openAppDatabase() {
  if (!supportsIndexedDB()) {
    return Promise.reject(new Error("此瀏覽器不支援 IndexedDB。"));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = event => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("IndexedDB 開啟失敗。"));
    request.onblocked = () => reject(new Error("IndexedDB 升級被其他分頁阻擋，請關閉同網站其他分頁後重試。"));
  });

  return dbPromise;
}

function storageId(id, legacy = false) {
  return legacy ? id : (window.PaymentCloud?.scopeId(id) || id);
}

async function idbGet(id, legacy = false) {
  const db = await openAppDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readonly");
    const store = tx.objectStore(DB_STORE);
    const request = store.get(storageId(id, legacy));
    request.onsuccess = () => resolve(request.result?.value ?? null);
    request.onerror = () => reject(request.error || new Error("IndexedDB 讀取失敗。"));
  });
}

function makeSnapshot(value, reason) {
  return { id: crypto.randomUUID(), createdAt: new Date().toISOString(), reason,
    data: JSON.parse(JSON.stringify(value)) };
}

async function idbSet(id, value, reason = "自動儲存前", legacy = false) {
  const db = await openAppDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    const store = tx.objectStore(DB_STORE);
    const key = storageId(id, legacy);
    const snapshotKey = storageId(SNAPSHOT_ID, legacy);
    const write = () => store.put({ id: key, value, updatedAt: new Date().toISOString() });
    if (id === MAIN_STATE_ID) {
      const previous = store.get(key);
      previous.onsuccess = () => {
        const old = previous.result?.value;
        if (!old || JSON.stringify(old) === JSON.stringify(value)) { write(); return; }
        const versions = store.get(snapshotKey);
        versions.onsuccess = () => {
          const list = Array.isArray(versions.result?.value) ? versions.result.value : [];
          store.put({ id: snapshotKey, value: [makeSnapshot(old, reason), ...list].slice(0, MAX_SNAPSHOTS) });
          write();
        };
      };
    } else write();
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error || new Error("IndexedDB 儲存失敗。"));
    tx.onabort = () => reject(tx.error || new Error("IndexedDB 儲存中止。"));
  });
}

async function migrateLocalStorageToIndexedDB() {
  const current = readJson(STORAGE_KEY);
  if (current) {
    const migrated = validateLoadState(current);
    await idbSet(MAIN_STATE_ID, migrated, "舊版資料移轉", true);
    return migrated;
  }

  for (const key of LEGACY_KEYS) {
    const legacy = readJson(key);
    if (legacy) {
      const migrated = validateLoadState(Array.isArray(legacy) ? { cards: legacy, history: [] } : legacy);
      await idbSet(MAIN_STATE_ID, migrated, "舊版資料移轉", true);
      return migrated;
    }
  }

  return null;
}

async function claimLegacyState(owner) {
  if (!owner) throw new Error("未確認舊版資料歸屬。");
  const db = await openAppDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    const store = tx.objectStore(DB_STORE);
    const request = store.get(LEGACY_CLAIM_ID);
    let denied = false;
    request.onsuccess = () => {
      const existing = request.result?.value;
      if (existing && existing !== owner) { denied = true; tx.abort(); return; }
      store.put({ id: LEGACY_CLAIM_ID, value: owner, updatedAt: new Date().toISOString() });
    };
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error || new Error("無法標記舊版資料歸屬。"));
    tx.onabort = () => reject(new Error(denied ? "這份舊版資料已標記為另一個 Google 帳號。" : "無法標記舊版資料歸屬。"));
  });
}

async function loadState(owner) {
  const claimedOwner = await idbGet(LEGACY_CLAIM_ID, true);
  if (claimedOwner && claimedOwner !== owner) throw new Error("這份舊版資料已標記為另一個 Google 帳號。");
  const current = await idbGet(MAIN_STATE_ID, true);
  if (current) return validateLoadState(current);

  const migrated = await migrateLocalStorageToIndexedDB();
  if (migrated) return migrated;

  return { cards: [], history: [], encryptedAccounts: null, legacyAccounts: [], settings: defaultSettings() };
}

function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function defaultSettings() {
  return {
    lastExportedAt: "",
    lastGoogleDriveBackupAt: "",
    googleDriveBackupFileId: "",
    googleClientId: "",
    accountVaultSecurity: { failedAttempts: 0, lockedUntil: 0 }
  };
}

// Neon is authoritative. A local snapshot is a secondary copy only.
function saveState(reason = "自動儲存前") {
  const payload = { cards, history, encryptedAccounts, settings };
  if (!encryptedAccounts && legacyAccounts.length > 0) payload.accounts = legacyAccounts;
  return persistPayload(payload, reason);
}

function persistPayload(payload, reason = "自動儲存前") {
  const snapshot = JSON.parse(JSON.stringify(payload));
  const write = saveState.lastSavePromise.then(async () => {
    try {
      await window.PaymentCloud.save(snapshot);
      saveState.lastError = null;
      // A local quota failure must not misreport an already committed Neon write.
      try { await idbSet(MAIN_STATE_ID, snapshot, reason); }
      catch { window.PaymentCloud.notifyCacheError(); }
      void renderBackupVersions();
      return true;
    } catch (error) {
      saveState.lastError = error;
      showAppToast(error?.message || "雲端資料尚未確認儲存，請重新載入。", "danger");
      return false;
    }
  });
  saveState.lastSavePromise = write;
  return write;
}

saveState.lastSavePromise = Promise.resolve(true);
saveState.lastError = null;

async function requireSavedState() {
  if (!await saveState()) throw new Error("Neon 資料儲存失敗，請重新載入後重試。");
}

function validateLoadState(data) {
  const normalized = normalizeState(data);
  const sourceCards = Array.isArray(data) ? data : data?.cards;
  const sourceHistory = Array.isArray(data?.history) ? data.history : [];
  const sourceAccounts = Array.isArray(data?.accounts) ? data.accounts : (Array.isArray(data?.legacyAccounts) ? data.legacyAccounts : []);
  if (Array.isArray(sourceCards) && normalized.cards.length !== sourceCards.length ||
      normalized.history.length !== sourceHistory.length ||
      normalized.legacyAccounts.length !== sourceAccounts.length ||
      data?.encryptedAccounts && !normalized.encryptedAccounts) {
    throw new Error("資料中有無法辨識的紀錄，已停止載入以避免遺失。請先確認原始備份。");
  }
  return normalized;
}

function normalizeState(data) {
  const importedCards = Array.isArray(data) ? data : data?.cards;
  const importedHistory = Array.isArray(data?.history) ? data.history : [];
  const importedAccounts = Array.isArray(data?.accounts) ? data.accounts : (Array.isArray(data?.legacyAccounts) ? data.legacyAccounts : []);
  return {
    cards: Array.isArray(importedCards) ? importedCards.map(normalizeCard).filter(Boolean) : [],
    history: importedHistory.map(normalizeHistoryItem).filter(Boolean),
    encryptedAccounts: isEncryptedAccountsPayload(data?.encryptedAccounts) ? data.encryptedAccounts : null,
    legacyAccounts: importedAccounts.map(normalizeAccount).filter(Boolean),
    settings: { ...defaultSettings(), ...(data?.settings || {}), ...(data?.settings?.billViews!==undefined?{billViews:V56.store(data.settings.billViews)}:{}) }
  };
}

function isEncryptedAccountsPayload(payload) {
  return Boolean(
    payload
    && typeof payload === "object"
    && typeof payload.salt === "string"
    && typeof payload.iv === "string"
    && typeof payload.data === "string"
  );
}

function normalizeBillType(type) {
  const allowed = Object.keys(BILL_TYPE_CONFIGS);
  return allowed.includes(type) ? type : "credit-card";
}

function getBillTypeConfig(type) {
  return BILL_TYPE_CONFIGS[normalizeBillType(type)] || BILL_TYPE_CONFIGS["credit-card"];
}

function getBillScheduleType(type) {
  return getBillTypeConfig(type).schedule;
}

function isMonthlyPaymentType(type) {
  return getBillScheduleType(type) === "monthly";
}

function isCreditCardBillType(type) {
  return getBillScheduleType(type) === "credit-card";
}

function isFixedPaymentType(type) {
  return isMonthlyPaymentType(type);
}

function normalizeAmountMode(mode) {
  return mode === "fixed" ? "fixed" : "variable";
}

function getDefaultAmountMode(type) {
  return getBillTypeConfig(type).defaultAmountMode || "variable";
}

function shouldCarryAmount(card) {
  return normalizeAmountMode(card?.amountMode || getDefaultAmountMode(card?.billType)) === "fixed";
}

const RECURRENCE_MONTH_MAP = {
  monthly: 1,
  bimonthly: 2,
  quarterly: 3,
  semiannual: 6,
  yearly: 12
};

function normalizeRecurrenceInterval(value) {
  return ["monthly", "bimonthly", "quarterly", "semiannual", "yearly", "custom"].includes(value) ? value : "monthly";
}

function normalizeCustomCycleMonths(value) {
  const number = Math.round(Number(value || 0));
  return Math.min(36, Math.max(1, number || 1));
}

function getRecurrenceMonths(card) {
  const interval = normalizeRecurrenceInterval(card?.recurrenceInterval);
  if (interval === "custom") return normalizeCustomCycleMonths(card?.customCycleMonths);
  return RECURRENCE_MONTH_MAP[interval] || 1;
}

function getRecurrenceText(card) {
  if (card?.billingMode === "manual") return "不建立下期";
  const interval = normalizeRecurrenceInterval(card?.recurrenceInterval);
  if (interval === "monthly") return "每月";
  if (interval === "bimonthly") return "每 2 個月";
  if (interval === "quarterly") return "每季 / 每 3 個月";
  if (interval === "semiannual") return "每半年";
  if (interval === "yearly") return "每年";
  return `每 ${getRecurrenceMonths(card)} 個月`;
}

function getMonthlyPaymentDay(card) {
  const value = Number(card?.recurringDay || 0);
  if (value >= 1 && value <= 31) return value;
  if (isValidDateString(card?.dueDate || "")) return Number(String(card.dueDate).slice(-2));
  return 1;
}

function getNextDueDateFromDay(day, baseDate = new Date()) {
  const safeDay = Math.min(31, Math.max(1, Number(day || 1)));
  const today = dateOnly(baseDate);
  const makeDate = (year, monthIndex) => {
    const lastDay = new Date(year, monthIndex + 1, 0).getDate();
    const actualDay = Math.min(safeDay, lastDay);
    return new Date(year, monthIndex, actualDay);
  };
  let target = makeDate(today.getFullYear(), today.getMonth());
  if (target < today) target = makeDate(today.getFullYear(), today.getMonth() + 1);
  return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, "0")}-${String(target.getDate()).padStart(2, "0")}`;
}

function getBillTypeText(type) {
  return {
    "credit-card": "信用卡",
    utilities: "水電、瓦斯與天然氣",
    telecom: "電信與網路",
    insurance: "保險費",
    subscription: "訂閱與會員",
    rent: "房租",
    management: "管理費",
    loan: "貸款",
    "parking": "停車／月租車位",
    "education": "教育／學費",
    "tax": "稅費（牌照稅／房屋稅／地價稅）",
    "vehicle-fee": "汽機車燃料使用費",
    "social-insurance": "健保／勞保費",
    "shopping-installment": "購物分期",
    other: "其他"
  }[normalizeBillType(type)] || "信用卡";
}

function normalizeAccount(account) {
  if (!account || typeof account !== "object") return null;
  if (!String(account.service || "").trim() || !String(account.username || "").trim()) return null;
  return {
    id: String(account.id || crypto.randomUUID()),
    service: String(account.service || "").trim(),
    username: String(account.username || "").trim(),
    password: String(account.password || ""),
    url: String(account.url || "").trim(),
    note: String(account.note || "").trim(),
    createdAt: account.createdAt || new Date().toISOString(),
    updatedAt: account.updatedAt || new Date().toISOString()
  };
}


const ACCOUNT_CRYPTO_VERSION = 1;
const ACCOUNT_KDF_ITERATIONS = 250000;

function bytesToBase64(bytes) {
  let binary = "";
  bytes.forEach(byte => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

function textToBytes(text) {
  return new TextEncoder().encode(text);
}

function bytesToText(bytes) {
  return new TextDecoder().decode(bytes);
}

async function deriveAccountKey(masterPassword, saltBytes) {
  const passwordKey = await crypto.subtle.importKey(
    "raw",
    textToBytes(masterPassword),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations: ACCOUNT_KDF_ITERATIONS,
      hash: "SHA-256"
    },
    passwordKey,
    {
      name: "AES-GCM",
      length: 256
    },
    false,
    ["encrypt", "decrypt"]
  );
}

async function encryptAccountsData(accountsData, masterPassword, existingSaltBase64 = "") {
  const saltBytes = existingSaltBase64
    ? base64ToBytes(existingSaltBase64)
    : crypto.getRandomValues(new Uint8Array(16));
  const ivBytes = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAccountKey(masterPassword, saltBytes);

  const encryptedBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: ivBytes },
    key,
    textToBytes(JSON.stringify(accountsData))
  );

  return {
    version: ACCOUNT_CRYPTO_VERSION,
    algorithm: "AES-GCM",
    kdf: "PBKDF2",
    iterations: ACCOUNT_KDF_ITERATIONS,
    salt: bytesToBase64(saltBytes),
    iv: bytesToBase64(ivBytes),
    data: bytesToBase64(new Uint8Array(encryptedBuffer))
  };
}

async function decryptAccountsData(encryptedPayload, masterPassword) {
  const saltBytes = base64ToBytes(encryptedPayload.salt);
  const ivBytes = base64ToBytes(encryptedPayload.iv);
  const encryptedBytes = base64ToBytes(encryptedPayload.data);
  const key = await deriveAccountKey(masterPassword, saltBytes);

  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: ivBytes },
    key,
    encryptedBytes
  );

  const parsed = JSON.parse(bytesToText(new Uint8Array(decryptedBuffer)));
  return Array.isArray(parsed) ? parsed.map(normalizeAccount).filter(Boolean) : [];
}


function getAccountVaultSecurity() {
  const security = settings.accountVaultSecurity && typeof settings.accountVaultSecurity === "object"
    ? settings.accountVaultSecurity
    : {};
  return {
    failedAttempts: Number(security.failedAttempts) || 0,
    lockedUntil: Number(security.lockedUntil) || 0
  };
}

function setAccountVaultSecurity(nextSecurity) {
  settings.accountVaultSecurity = {
    ...getAccountVaultSecurity(),
    ...(nextSecurity || {})
  };
  void saveState();
}

function getAccountLockoutRemainingMs() {
  const { lockedUntil } = getAccountVaultSecurity();
  return Math.max(0, lockedUntil - Date.now());
}

function formatAccountLockoutRemaining(ms) {
  const totalMinutes = Math.ceil(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours > 0 && minutes > 0) return `${hours} 小時 ${minutes} 分鐘`;
  if (hours > 0) return `${hours} 小時`;
  return `${Math.max(1, minutes)} 分鐘`;
}

function resetAccountUnlockAttempts() {
  setAccountVaultSecurity({ failedAttempts: 0, lockedUntil: 0 });
}

function recordAccountUnlockFailure() {
  const security = getAccountVaultSecurity();
  const failedAttempts = security.failedAttempts + 1;
  if (failedAttempts >= ACCOUNT_MAX_UNLOCK_ATTEMPTS) {
    const lockedUntil = Date.now() + ACCOUNT_LOCKOUT_MS;
    setAccountVaultSecurity({ failedAttempts, lockedUntil });
    return { locked: true, failedAttempts, lockedUntil };
  }
  setAccountVaultSecurity({ failedAttempts, lockedUntil: 0 });
  return { locked: false, failedAttempts, lockedUntil: 0 };
}

function updateAccountLockoutUI() {
  const remainingMs = getAccountLockoutRemainingMs();
  const isLockedOut = remainingMs > 0 && !accountVaultUnlocked;
  if (accountVaultPassword) accountVaultPassword.disabled = isLockedOut;
  if (unlockAccountBtn) unlockAccountBtn.disabled = isLockedOut;
  if (isLockedOut) {
    setAccountVaultStatus(`主密碼輸入錯誤已達 ${ACCOUNT_MAX_UNLOCK_ATTEMPTS} 次，請 ${formatAccountLockoutRemaining(remainingMs)} 後再試，或選擇重設帳號資料。`, "warning");
  } else if (!accountVaultUnlocked) {
    const security = getAccountVaultSecurity();
    if (security.lockedUntil) setAccountVaultSecurity({ lockedUntil: 0, failedAttempts: 0 });
  }
}

async function resetEncryptedAccountVault() {
  const firstConfirmed = await showAppConfirm(
    "忘記主密碼時無法還原已加密的帳號資料。你可以刪除所有帳號資料並重新開始；帳單與繳費紀錄不會被刪除。要繼續嗎？",
    { title: "重設帳號資料", type: "danger", confirmText: "繼續重設" }
  );
  if (!firstConfirmed) return;

  const finalConfirmed = await showAppConfirm(
    "再次確認：這會永久刪除帳號分頁內的所有帳號、密碼與備註資料，刪除後無法復原。",
    { title: "永久刪除帳號資料", type: "danger", confirmText: "刪除並重新開始" }
  );
  if (!finalConfirmed) return;

  encryptedAccounts = null;
  legacyAccounts = [];
  accounts = [];
  accountVaultUnlocked = false;
  accountVaultPasswordCache = "";
  selectedAccountIds.clear();
  resetAccountForm();
  hideChangeMasterPasswordForm();
  resetAccountUnlockAttempts();
  if (!await saveState()) return false;
  updateAccountVaultUI();
  renderAccounts();
  setAccountVaultStatus("帳號資料已刪除。請輸入新的主密碼重新建立帳號資料庫。", "success");
  await showAppAlert("帳號資料已全部刪除，可以用新的主密碼重新開始。", { type: "success", title: "已重設" });
}

async function saveEncryptedAccounts() {
  if (!accountVaultUnlocked || !accountVaultPasswordCache) {
    showAppAlert("帳號資料尚未解鎖，請先輸入主密碼。", { type: "warning" });
    return false;
  }

  encryptedAccounts = await encryptAccountsData(
    accounts,
    accountVaultPasswordCache,
    encryptedAccounts?.salt || ""
  );
  legacyAccounts = [];
  if (!await saveState()) return false;
  return true;
}

async function unlockAccountVault(masterPassword) {
  const password = String(masterPassword || "");
  const remainingMs = getAccountLockoutRemainingMs();
  if (remainingMs > 0) {
    const message = `主密碼輸入錯誤已達 ${ACCOUNT_MAX_UNLOCK_ATTEMPTS} 次，請 ${formatAccountLockoutRemaining(remainingMs)} 後再試，或選擇重設帳號資料。`;
    setAccountVaultStatus(message, "warning");
    await showAppAlert(message, { type: "warning", title: "帳號資料暫時鎖定" });
    updateAccountLockoutUI();
    return false;
  }

  if (password.length < 8) {
    emphasizeAccountVaultError("主密碼至少需要 8 碼。", { showToast: false });
    return false;
  }

  try {
    if (!encryptedAccounts) {
      accounts = legacyAccounts.length > 0 ? [...legacyAccounts] : [];
      encryptedAccounts = await encryptAccountsData(accounts, password);
      legacyAccounts = [];
      accountVaultUnlocked = true;
      accountVaultPasswordCache = password;
      resetAccountUnlockAttempts();
      if (!await saveState()) return false;
      setAccountVaultStatus("帳號資料已建立加密保護。", "success");
      updateAccountVaultUI();
      renderAccounts();
      return true;
    }

    accounts = await decryptAccountsData(encryptedAccounts, password);
    accountVaultUnlocked = true;
    accountVaultPasswordCache = password;
    resetAccountUnlockAttempts();
    setAccountVaultStatus("帳號資料已解鎖。", "success");
    updateAccountVaultUI();
    renderAccounts();
    return true;
  } catch {
    accountVaultUnlocked = false;
    accountVaultPasswordCache = "";
    accounts = [];
    const failure = recordAccountUnlockFailure();
    if (failure.locked) {
      const message = `主密碼輸入錯誤已達 ${ACCOUNT_MAX_UNLOCK_ATTEMPTS} 次，帳號資料已暫時鎖定。請 1 小時後再試，或選擇重設帳號資料。`;
      emphasizeAccountVaultError(message, { showToast: true });
      await showAppAlert(message, { type: "warning", title: "帳號資料暫時鎖定" });
    } else {
      emphasizeAccountVaultError(`主密碼錯誤，請重新輸入。剩餘 ${ACCOUNT_MAX_UNLOCK_ATTEMPTS - failure.failedAttempts} 次機會。`, { showToast: true });
    }
    updateAccountVaultUI();
    renderAccounts();
    return false;
  }
}

async function changeAccountMasterPassword(nextPassword, confirmPassword) {
  const newPassword = String(nextPassword || "");
  const confirmedPassword = String(confirmPassword || "");

  if (!accountVaultUnlocked || !accountVaultPasswordCache) {
    setAccountVaultStatus("請先解鎖帳號資料，再更改主密碼。", "error");
    return false;
  }

  if (newPassword.length < 8) {
    emphasizeAccountVaultError("新主密碼至少需要 8 碼。", { showToast: false });
    newMasterPassword?.focus();
    return false;
  }

  if (newPassword !== confirmedPassword) {
    setAccountVaultStatus("兩次輸入的新主密碼不一致。", "error");
    showAppToast("兩次輸入的新主密碼不一致。", "error");
    confirmMasterPassword?.focus();
    confirmMasterPassword?.select();
    return false;
  }

  if (newPassword === accountVaultPasswordCache) {
    setAccountVaultStatus("新主密碼與目前主密碼相同，不需要更改。", "error");
    showAppToast("新主密碼與目前主密碼相同。", "error");
    newMasterPassword?.focus();
    newMasterPassword?.select();
    return false;
  }

  try {
    encryptedAccounts = await encryptAccountsData(accounts, newPassword);
    accountVaultPasswordCache = newPassword;
    legacyAccounts = [];
    if (!await saveState()) return false;
    hideChangeMasterPasswordForm();
    setAccountVaultStatus("主密碼已更新，之後請使用新主密碼解鎖。", "success");
    return true;
  } catch {
    setAccountVaultStatus("主密碼更新失敗，請稍後再試。", "error");
    return false;
  }
}

function showChangeMasterPasswordForm() {
  changeMasterPasswordForm?.classList.remove("hidden");
  newMasterPassword?.focus();
}

function hideChangeMasterPasswordForm() {
  changeMasterPasswordForm?.classList.add("hidden");
  if (newMasterPassword) newMasterPassword.value = "";
  if (confirmMasterPassword) confirmMasterPassword.value = "";
}

function lockAccountVault() {
  accountVaultUnlocked = false;
  accountVaultPasswordCache = "";
  accounts = [];
  resetAccountForm();
  hideChangeMasterPasswordForm();
  setAccountVaultStatus("帳號資料已鎖定。", "");
  updateAccountVaultUI();
  renderAccounts();
}

function setAccountVaultStatus(message, type = "") {
  if (!accountVaultStatus) return;
  accountVaultStatus.textContent = message || "";
  accountVaultStatus.classList.toggle("success", type === "success");
  accountVaultStatus.classList.toggle("error", type === "error");
  accountVaultStatus.classList.toggle("warning", type === "warning");
  accountVaultLock?.classList.toggle("has-error", type === "error");
  accountVaultForm?.classList.toggle("has-error", type === "error");
  accountVaultPassword?.classList.toggle("input-error", type === "error");
}

function emphasizeAccountVaultError(message, { showToast = true } = {}) {
  setAccountVaultStatus(message, "error");
  accountVaultForm?.classList.remove("shake-error");
  accountVaultPassword?.classList.remove("input-shake");

  // 重新觸發動畫
  void accountVaultForm?.offsetWidth;
  void accountVaultPassword?.offsetWidth;

  accountVaultForm?.classList.add("shake-error");
  accountVaultPassword?.classList.add("input-shake");
  accountVaultPassword?.focus();
  accountVaultPassword?.select();

  window.setTimeout(() => {
    accountVaultForm?.classList.remove("shake-error");
    accountVaultPassword?.classList.remove("input-shake");
  }, 520);

  if (showToast) showAppToast(message, "error");
}

function updateAccountVaultUI() {
  accountVaultLock?.classList.toggle("unlocked", accountVaultUnlocked);
  accountVaultLock?.classList.toggle("locked", !accountVaultUnlocked);
  accountWorkspace?.classList.toggle("hidden", !accountVaultUnlocked);
  accountFormDetails?.classList.toggle("hidden", !accountVaultUnlocked);
  accountImportDetails?.classList.toggle("hidden", !accountVaultUnlocked);
  accountList?.classList.toggle("hidden", !accountVaultUnlocked);
  accountEmptyState?.classList.toggle("hidden", accountVaultUnlocked && accounts.length > 0);
  lockAccountBtn?.classList.toggle("hidden", !accountVaultUnlocked);
  changeMasterPasswordBtn?.classList.toggle("hidden", !accountVaultUnlocked);
  forgotMasterPasswordBtn?.classList.toggle("hidden", accountVaultUnlocked);
  updateAccountLockoutUI();
  if (!accountVaultUnlocked) hideChangeMasterPasswordForm();
  updateWorkspaceState();
}


function normalizeMoneyInput(value) {
  const cleaned = String(value ?? "")
    .replace(/[,，\s]/g, "")
    .replace(/^NT\$?/i, "")
    .replace(/^\$/i, "");
  const number = Number(cleaned || 0);
  return Number.isFinite(number) ? Math.max(0, number) : 0;
}

function formatMoneyInputElement(input) {
  if (!input) return;
  const value = normalizeMoneyInput(input.value);
  input.value = value > 0 ? value.toLocaleString("zh-TW", { maximumFractionDigits: 0 }) : "";
}

function unformatMoneyInputElement(input) {
  if (!input) return;
  input.value = input.value.replace(/[,，\s]/g, "");
}

function getRentExtraAmounts(card) {
  if (normalizeBillType(card?.billType) !== "rent") {
    return { base: 0, water: 0, electric: 0, total: normalizeMoneyInput(card?.amount) };
  }
  const water = normalizeMoneyInput(card?.rentWaterAmount);
  const electric = normalizeMoneyInput(card?.rentElectricAmount);
  let base = normalizeMoneyInput(card?.rentBaseAmount);
  if (!base) {
    const total = normalizeMoneyInput(card?.amount);
    base = Math.max(0, total - water - electric);
  }
  const total = base + water + electric;
  return { base, water, electric, total };
}

function calculateRentTotalFromForm() {
  const base = normalizeMoneyInput(fields.amount?.value);
  const water = normalizeMoneyInput(fields.rentWaterAmount?.value);
  const electric = normalizeMoneyInput(fields.rentElectricAmount?.value);
  return { base, water, electric, total: base + water + electric };
}

function renderRentTotalPreview() {
  if (!rentTotalPreview) return;
  const { total } = calculateRentTotalFromForm();
  rentTotalPreview.textContent = formatMoney(total);
}

function getRentBreakdownText(card) {
  const { base, water, electric } = getRentExtraAmounts(card);
  const parts = [`固定房租 ${formatMoney(base)}`];
  if (water > 0) parts.push(`水費 ${formatMoney(water)}`);
  if (electric > 0) parts.push(`電費 ${formatMoney(electric)}`);
  return parts.join(" + ");
}

function normalizeAnchorDay(value, dateString) {
  const day = Number(value);
  return Number.isInteger(day) && day >= 1 && day <= 31
    ? day : Number(String(dateString).slice(-2));
}

function normalizeCard(card) {
  if (!card || typeof card !== "object") return null;
  if (!String(card.bankName || "").trim()) return null;
  const billType = normalizeBillType(card.billType);
  const scheduleType = getBillScheduleType(billType);
  const monthlyPayment = scheduleType === "monthly";
  const creditCardBill = scheduleType === "credit-card";
  if (!isValidDateString(card.dueDate)) return null;
  if (creditCardBill && !isValidDateString(card.statementDate)) return null;
  const recurringDay = monthlyPayment ? Math.min(31, Math.max(1, Number(card.recurringDay || String(card.dueDate).slice(-2)))) : 0;
  const amountMode = normalizeAmountMode(card.amountMode || getDefaultAmountMode(billType));
  const rentAmounts = getRentExtraAmounts({ ...card, billType });
  const normalizedAmount = billType === "rent" ? rentAmounts.total : normalizeMoneyInput(card.amount);

  return {
    id: String(card.id || crypto.randomUUID()),
    billType,
    trackingOnly: billType === "shopping-installment" && card.trackingOnly === true,
    coverageStartDate: billType === "insurance" && isValidDateString(card.coverageStartDate) ? card.coverageStartDate : "",
    coverageEndDate: billType === "insurance" && isValidDateString(card.coverageEndDate) ? card.coverageEndDate : "",
    leaseEndDate: billType === "rent" && isValidDateString(card.leaseEndDate) ? card.leaseEndDate : "",
    bankName: String(card.bankName).trim(),
    cardName: String(card.cardName || "").trim(),
    statementDate: creditCardBill ? card.statementDate : "",
    dueDate: creditCardBill ? moveWeekendToNextBusinessDay(card.dueDate) : card.dueDate,
    recurringDay,
    dueDay: monthlyPayment ? recurringDay : normalizeAnchorDay(card.dueDay, card.dueDate),
    dueCycleDate: isValidDateString(card.dueCycleDate) ? card.dueCycleDate : card.dueDate,
    statementDay: creditCardBill ? normalizeAnchorDay(card.statementDay, card.statementDate) : 0,
    amount: normalizedAmount,
    amountPending: typeof card.amountPending === "boolean" ? card.amountPending : normalizedAmount === 0,
    lastPaymentHistoryId: String(card.lastPaymentHistoryId || ""),
    planType: ["installment", "subscription"].includes(card.planType) ? card.planType : "none",
    totalPeriods: Math.max(1, Math.min(1200, Math.trunc(Number(card.totalPeriods) || 12))),
    currentPeriod: Math.max(1, Math.min(1200, Math.trunc(Number(card.currentPeriod) || 1))),
    subscriptionEndDate: isValidDateString(card.subscriptionEndDate) ? card.subscriptionEndDate : "",
    renewalRemindDays: Math.max(0, Math.min(365, Math.trunc(Number(card.renewalRemindDays ?? 30)))),
    cycleCompleted: Boolean(card.cycleCompleted),
    rentBaseAmount: billType === "rent" ? rentAmounts.base : 0,
    rentWaterAmount: billType === "rent" ? rentAmounts.water : 0,
    rentElectricAmount: billType === "rent" ? rentAmounts.electric : 0,
    amountMode,
    minimumAmount: creditCardBill ? Math.max(0, Number(card.minimumAmount || 0)) : 0,
    paymentMethod: card.paymentMethod === "auto" ? "auto" : "manual",
    billingMode: card.billingMode === "manual" ? "manual" : "recurring",
    recurrenceInterval: normalizeRecurrenceInterval(card.recurrenceInterval),
    customCycleMonths: normalizeCustomCycleMonths(card.customCycleMonths),
    paymentAccount: String(card.paymentAccount || "").trim(),
    remindDays: Math.max(0, Number(card.remindDays ?? 3)),
    note: String(card.note || "").trim(),
    isPaid: Boolean(card.isPaid),
    googleCalendarEventId: card.googleCalendarEventId ? String(card.googleCalendarEventId) : "",
    googleCalendarEventHtmlLink: card.googleCalendarEventHtmlLink ? String(card.googleCalendarEventHtmlLink) : "",
    googleCalendarSyncedAt: card.googleCalendarSyncedAt ? String(card.googleCalendarSyncedAt) : "",
    googleCalendarMode: card.googleCalendarMode === "merge" ? "merge" : (card.googleCalendarEventId ? "single" : ""),
    googleCalendarDueDate: card.googleCalendarDueDate ? String(card.googleCalendarDueDate) : "",
    googleCalendarBillIds: Array.isArray(card.googleCalendarBillIds) ? card.googleCalendarBillIds.map(String) : [],
    lastPaidAt: card.lastPaidAt || undefined,
    lastPaidSummary: card.lastPaidSummary || undefined
  };
}

function normalizeHistoryItem(item) {
  if (!item || typeof item !== "object") return null;
  if (!String(item.bankName || "").trim() || !isValidDateString(item.dueDate)) return null;
  return {
    id: String(item.id || crypto.randomUUID()),
    sourceCardId: String(item.sourceCardId || ""),
    beforePayment: item.beforePayment ? normalizeCard(item.beforePayment) : null,
    correctedAt: String(item.correctedAt || ""),
    trackingOnly: normalizeBillType(item.billType) === "shopping-installment" && item.trackingOnly === true,
    billType: normalizeBillType(item.billType),
    bankName: String(item.bankName).trim(),
    cardName: String(item.cardName || "").trim(),
    statementDate: isValidDateString(item.statementDate) ? item.statementDate : "",
    dueDate: item.dueDate,
    recurringDay: Math.min(31, Math.max(0, Number(item.recurringDay || 0))),
    amount: normalizeMoneyInput(item.amount),
    rentBaseAmount: normalizeBillType(item.billType) === "rent" ? getRentExtraAmounts(item).base : 0,
    rentWaterAmount: normalizeBillType(item.billType) === "rent" ? getRentExtraAmounts(item).water : 0,
    rentElectricAmount: normalizeBillType(item.billType) === "rent" ? getRentExtraAmounts(item).electric : 0,
    amountMode: normalizeAmountMode(item.amountMode || getDefaultAmountMode(item.billType)),
    minimumAmount: isCreditCardBillType(item.billType) ? Math.max(0, Number(item.minimumAmount || 0)) : 0,
    paymentMethod: item.paymentMethod === "auto" ? "auto" : "manual",
    billingMode: item.billingMode === "manual" ? "manual" : "recurring",
    recurrenceInterval: normalizeRecurrenceInterval(item.recurrenceInterval),
    customCycleMonths: normalizeCustomCycleMonths(item.customCycleMonths),
    paymentAccount: String(item.paymentAccount || "").trim(),
    paidAt: item.paidAt || new Date().toISOString(),
    periodDate: isValidDateString(item.periodDate) ? item.periodDate : item.dueDate
  };
}

function getBackupFileName() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `payment-manager-backup-${yyyy}${mm}${dd}.json`;
}

function switchBillView(viewName, options = {}) {
  if (viewName === "todo") { switchTab("todo",options); return; }
  if (viewName === "forecast") { switchHistoryView("forecast",options); return; }
  activeBillView = viewName === "form" ? "form" : "list";
  billSubtabPanels.forEach(panel => {
    const active = panel.dataset.billViewPanel === activeBillView;
    panel.classList.toggle("active", active); panel.hidden = !active;
  });
  document.querySelectorAll("[data-bill-overview]").forEach(element => element.hidden = activeBillView !== "list");
  switchTab("bills",options);
  updateWorkspaceState(); window.PaymentUI?.scheduleRefresh();
}

function showTodoKind(kind, options = {}) {
  activeTodoKind = ["urgent","overdue","week","pending","renewal"].includes(kind) ? kind : "urgent";
  const section = ["overdue","week"].includes(activeTodoKind) ? "urgent" : activeTodoKind;
  document.querySelectorAll("[data-todo-section]").forEach(element => element.hidden = element.dataset.todoSection !== section);
  document.querySelectorAll("[data-todo-kind]").forEach(button => {
    const active = button.dataset.todoKind === section;
    button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));
  });
  const title = document.querySelector("[data-todo-section=urgent] h2");
  if (title) title.textContent = activeTodoKind === "overdue" ? "逾期帳單" : activeTodoKind === "week" ? "七天內到期" : "近期到期與逾期";
  renderPriorityDueList();
  switchBillView("todo", options);
}

function renderBillReminderStrip() {
  const host = document.querySelector("#billReminderStrip");
  if (!host) return;
  const due = getPriorityDueCards();
  const items = [
    {kind:"overdue",label:"逾期",count:due.filter(card=>card.diffDays<0).length},
    {kind:"week",label:"七天內",count:due.filter(card=>card.diffDays>=0).length},
    {kind:"pending",label:"待補金額",count:cards.filter(card=>!card.isPaid && isAmountPending(card)).length},
    {kind:"renewal",label:"訂閱與分期",count:new Set([...getRenewalReminders().map(item=>item.card.id), ...getInstallmentCards().filter(card=>!card.cycleCompleted).map(card=>card.id)]).size}
  ];
  const todoIds = new Set([...due.map(card=>card.id), ...cards.filter(card=>!card.isPaid && isAmountPending(card)).map(card=>card.id), ...getRenewalReminders().map(item=>item.card.id), ...getInstallmentCards().filter(card=>!card.cycleCompleted).map(card=>card.id)]);
  const navCount=document.querySelector("#todoNavCount");
  if(navCount){navCount.textContent=String(todoIds.size);navCount.hidden=!todoIds.size;}
  host.innerHTML = items.filter(item=>item.count).map(item=>`<button type="button" class="reminder-chip reminder-${item.kind}" data-reminder-kind="${item.kind}">${item.label} <b>${item.count}</b></button>`).join("") || '<span class="reminder-clear">目前沒有待處理提醒</span>';
}

function setBillFormSectionsOpen(mode = "basic") {
  const sections = document.querySelectorAll("#cardForm .bill-form-details");
  sections.forEach((section, index) => {
    if (mode === "all") section.open = true;
    else section.open = index < 2;
  });
}

function openInvalidBillFormSection(event) {
  const section = event.target?.closest?.(".bill-form-details");
  if (section) section.open = true;
}

function switchAccountView(viewName, options = {}) {
  const targetView = viewName === "form" ? "form" : "list";
  accountSubtabButtons.forEach(button => {
    const active = button.dataset.accountView === targetView;
    button.classList.toggle("active",active); button.setAttribute("aria-selected",String(active));
  });
  accountSubtabPanels.forEach(panel => {
    const active = panel.dataset.accountViewPanel === targetView;
    panel.classList.toggle("active",active); panel.hidden = !active;
  });
  updateWorkspaceState(); window.PaymentUI?.scheduleRefresh();
  if (options.scroll !== false) scrollPage();
}

function switchTab(tabName, options = {}) {
  if (!["bills","todo","history","accounts","settings"].includes(tabName)) tabName = "bills";
  activeMainTab = tabName;
  tabButtons.forEach(button => {
    const active = button.dataset.tab === tabName;
    button.classList.toggle("active",active); button.setAttribute("aria-selected",String(active));
    if(active) button.setAttribute("aria-current","page"); else button.removeAttribute("aria-current");
  });
  tabPanels.forEach(panel => {
    const active = panel.dataset.tabPanel === tabName;
    panel.classList.toggle("active",active); panel.hidden = !active;
  });
  if(tabName === "accounts") updateAccountVaultUI();
  const menu=document.querySelector(".cloud-status-menu"); if(menu) menu.open=false;
  updateWorkspaceState(); window.PaymentUI?.scheduleRefresh();
  if(options.scroll !== false) scrollPage();
}

function buildBackupPayload() {
  const backup = {
    app: "payment-manager",
    version: 9,
    exportedAt: new Date().toISOString(),
    cards,
    history,
    encryptedAccounts,
    settings
  };

  if (!encryptedAccounts && legacyAccounts.length > 0) {
    backup.accounts = legacyAccounts;
  }

  return backup;
}

async function exportData() {
  const backup = buildBackupPayload();

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = getBackupFileName();
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  settings.lastExportedAt = new Date().toISOString();
  if (!await saveState()) return false;
  renderBackupReminder();
  renderGoogleCalendarSettings();
  renderGoogleDriveSettings();
}

function isValidDateString(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || "")) && !Number.isNaN(new Date(value).getTime());
}

function readImportedState(data) {
  const normalized = normalizeState(data);
  const importedCards = Array.isArray(data) ? data : data?.cards;
  if (!Array.isArray(importedCards)) return null;
  if (normalized.cards.length !== importedCards.length) return null;
  return normalized;
}


function buildImportPreviewMessage(imported) {
  const currentUnpaid = cards.filter(card => !card.isPaid).length;
  const importUnpaid = imported.cards.filter(card => !card.isPaid).length;
  const importSynced = imported.cards.filter(card => card.googleCalendarEventId).length;
  const importEncryptedAccounts = imported.encryptedAccounts ? "有" : "無";
  const importLegacyAccounts = imported.legacyAccounts?.length || 0;
  const lastExportText = imported.settings?.lastExportedAt
    ? formatDateTime(imported.settings.lastExportedAt)
    : "備份檔未記錄";

  return [
    "請先確認備份內容，可選擇覆蓋目前資料或合併匯入。",
    "",
    "目前 Neon 資料：",
    `帳單 ${cards.length} 筆，其中未繳 ${currentUnpaid} 筆`,
    `繳費紀錄 ${history.length} 筆`,
    encryptedAccounts ? "帳號資料：有加密資料" : `帳號資料：${legacyAccounts.length} 筆舊版資料`,
    "",
    "匯入檔案：",
    `帳單 ${imported.cards.length} 筆，其中未繳 ${importUnpaid} 筆`,
    `已同步 Google 日曆標記 ${importSynced} 筆`,
    `繳費紀錄 ${imported.history.length} 筆`,
    `帳號資料：加密資料 ${importEncryptedAccounts}；舊版資料 ${importLegacyAccounts} 筆`,
    `備份時間：${lastExportText}`,
    "",
    "此操作不會主動刪除 Google 日曆上的既有事件，只會還原 App 內保存的資料與同步標記。"
  ].join("\n");
}

async function mergeImportedState(imported) {
  if (imported.legacyAccounts?.length) {
    await showAppAlert("這份備份含未加密帳號資料。請先在 v53 加密後重新匯出，避免遺失帳號資料。", {title:"需要先加密帳號",type:"warning"});
    throw new Error("舊版帳號需先加密。");
  }
  const cardMap = new Map(cards.map(item => [item.id, item]));
  imported.cards.forEach(item => cardMap.set(item.id, item));
  const historyMap = new Map(history.map(item => [item.id, item]));
  imported.history.forEach(item => historyMap.set(item.id, item));
  const legacyMap = new Map(legacyAccounts.map(item => [item.id, item]));
  if (!encryptedAccounts && !imported.encryptedAccounts) imported.legacyAccounts.forEach(item => legacyMap.set(item.id, item));
  await applyImportedState({
    cards: [...cardMap.values()], history: [...historyMap.values()],
    encryptedAccounts: encryptedAccounts || imported.encryptedAccounts,
    legacyAccounts: encryptedAccounts || imported.encryptedAccounts ? [] : [...legacyMap.values()],
    settings: { ...settings, ...imported.settings, googleClientId: settings.googleClientId || imported.settings?.googleClientId || "", ...((settings.billViews!==undefined||imported.settings?.billViews!==undefined)?{billViews:V56.mergeStores(settings.billViews,imported.settings?.billViews)}:{}) }
  }, "合併匯入前");
  return { cards: imported.cards.length, history: imported.history.length };
}

async function applyImportedState(imported, reason = "還原覆蓋前") {
  if (imported.legacyAccounts?.length) {
    await showAppAlert("匯入檔案包含未加密帳號。為保護密碼，請先在舊版 v53 使用主密碼加密後再匯出；Neon 不接受明文帳號。", { title: "需要先加密帳號", type: "warning" });
    throw new Error("舊版帳號需先加密。");
  }
  const payload = { cards: imported.cards, history: imported.history,
    encryptedAccounts: imported.encryptedAccounts || null, settings: imported.settings || defaultSettings() };
  if (!payload.encryptedAccounts && imported.legacyAccounts?.length) payload.accounts = imported.legacyAccounts;
  if (!await persistPayload(payload, reason)) throw new Error("儲存或還原前快照建立失敗，目前資料未被覆蓋。");
  cards = imported.cards; history = imported.history;
  encryptedAccounts = payload.encryptedAccounts; legacyAccounts = imported.legacyAccounts || [];
  settings = payload.settings; accounts = []; accountVaultUnlocked = false; accountVaultPasswordCache = "";
  selectedAccountIds.clear(); selectedBillIds.clear(); selectedMonthDueIds.clear();
  resetForm(); resetAccountForm(); hideChangeMasterPasswordForm();
  render(); updateAccountVaultUI();
}

async function importData(file) {
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    const imported = readImportedState(data);

    if (!imported) {
      await showAppAlert("匯入失敗：這個檔案格式不符合繳費管理的備份資料。", { type: "danger", title: "匯入失敗" });
      return;
    }

    const previewMessage = buildImportPreviewMessage(imported);
    const choice = await showAppChoiceDialog({
      title: "匯入資料預覽",
      type: "warning",
      message: previewMessage,
      choices: [
        { label: "合併匯入", value: "merge", variant: "primary" },
        { label: "覆蓋目前資料", value: "overwrite", variant: "danger" },
        { label: "取消", value: "cancel" }
      ]
    });
    if (choice === "overwrite") {
      await applyImportedState(imported);
      await showAppAlert("匯入完成，Neon 資料已還原。", { type: "success", title: "匯入完成" });
      return;
    }
    if (choice === "merge") {
      const result = await mergeImportedState(imported);
      await showAppAlert(`合併完成。新增/更新帳單 ${result.cards} 筆、繳費紀錄 ${result.history} 筆。`, { type: "success", title: "合併完成" });
    }
  } catch {
    await showAppAlert("匯入失敗：請確認選到的是 JSON 備份檔。", { type: "danger", title: "匯入失敗" });
  } finally {
    importFile.value = "";
  }
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0
  });
}


function formatDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "時間格式無法辨識";
  return date.toLocaleString("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatDate(value) {
  if (!value) return "未設定日期";
  const text = String(value);
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return `${match[1]}/${match[2]}/${match[3]}`;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "日期格式無法辨識";
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;
}

function dateOnly(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toDateInputValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseDateInput(value) {
  if (!isValidDateString(value)) return null;
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function moveWeekendToNextBusinessDay(dateString) {
  const date = parseDateInput(dateString);
  if (!date) return dateString;
  const day = date.getDay();
  if (day === 6) date.setDate(date.getDate() + 2);
  if (day === 0) date.setDate(date.getDate() + 1);
  return toDateInputValue(date);
}

function normalizeCreditCardDueDate(card) {
  return isCreditCardBillType(card?.billType) ? moveWeekendToNextBusinessDay(card.dueDate) : card.dueDate;
}

function getDiffDays(dueDateString, now = new Date()) {
  const today = dateOnly(now);
  const dueDate = parseDateInput(dueDateString);
  return dueDate ? Math.round((dueDate - today) / 86400000) : NaN;
}

function addMonthsToDate(dateString, months = 1, anchorDay = Number(String(dateString).slice(-2))) {
  if (!isValidDateString(dateString)) return dateString;
  const [year, month, day] = dateString.split("-").map(Number);
  const targetMonthIndex = month - 1 + Math.max(1, Number(months || 1));
  const lastDayOfTargetMonth = new Date(year, targetMonthIndex + 1, 0).getDate();
  const safeDay = Math.min(Math.max(1, Math.min(31, Number(anchorDay) || day)), lastDayOfTargetMonth);
  return toDateInputValue(new Date(year, targetMonthIndex, safeDay));
}

function addOneMonth(dateString) {
  return addMonthsToDate(dateString, 1);
}

function addPaymentHistory(card, paidAt = new Date().toISOString()) {
  const periodDate = isValidDateString(card.dueDate) ? card.dueDate : toDateInputValue(new Date());
  const historyId = crypto.randomUUID();
  const beforePayment = JSON.parse(JSON.stringify(card));
  history.unshift({
    id: historyId,
    sourceCardId: card.id,
    beforePayment,
    trackingOnly: card.trackingOnly === true,
    billType: card.billType || "credit-card",
    bankName: card.bankName,
    cardName: card.cardName,
    statementDate: card.statementDate,
    dueDate: card.dueDate,
    periodDate,
    recurringDay: card.recurringDay || 0,
    amount: Number(card.amount || 0),
    rentBaseAmount: normalizeBillType(card.billType) === "rent" ? Number(card.rentBaseAmount || 0) : 0,
    rentWaterAmount: normalizeBillType(card.billType) === "rent" ? Number(card.rentWaterAmount || 0) : 0,
    rentElectricAmount: normalizeBillType(card.billType) === "rent" ? Number(card.rentElectricAmount || 0) : 0,
    amountMode: normalizeAmountMode(card.amountMode || getDefaultAmountMode(card.billType)),
    minimumAmount: Number(card.minimumAmount || 0),
    paymentMethod: card.paymentMethod || "manual",
    billingMode: card.billingMode || "recurring",
    recurrenceInterval: normalizeRecurrenceInterval(card.recurrenceInterval),
    customCycleMonths: normalizeCustomCycleMonths(card.customCycleMonths),
    paymentAccount: card.paymentAccount || "",
    paidAt
  });
  card.lastPaymentHistoryId = historyId;
}

function moveToNextBillingCycle(card) {
  if (!hasNextPlannedCycle(card)) {
    markPaidWithoutNextCycle(card);
    card.cycleCompleted = true;
    clearGoogleSyncFields(card);
    return;
  }
  const previousStatementDate = card.statementDate;
  const previousDueDate = card.dueDate;
  const previousAmount = Number(card.amount || 0);
  const previousMinimumAmount = Number(card.minimumAmount || 0);
  const previousRentBaseAmount = Number(card.rentBaseAmount || 0);
  const previousRentWaterAmount = Number(card.rentWaterAmount || 0);
  const previousRentElectricAmount = Number(card.rentElectricAmount || 0);
  const paidAt = new Date().toISOString();
  const monthlyPayment = isMonthlyPaymentType(card.billType);
  const creditCardBill = isCreditCardBillType(card.billType);
  const carryAmount = shouldCarryAmount(card);
  const cycleMonths = getRecurrenceMonths(card);

  addPaymentHistory(card, paidAt);
  if (card.planType === "installment") card.currentPeriod += 1;
  card.cycleCompleted = false;

  card.statementDay = creditCardBill ? normalizeAnchorDay(card.statementDay, card.statementDate) : 0;
  card.dueDay = monthlyPayment ? getMonthlyPaymentDay(card) : normalizeAnchorDay(card.dueDay, card.dueDate);
  card.statementDate = creditCardBill ? addMonthsToDate(card.statementDate, cycleMonths, card.statementDay) : "";
  card.dueCycleDate = addMonthsToDate(card.dueCycleDate || card.dueDate, cycleMonths, card.dueDay);
  card.dueDate = creditCardBill ? moveWeekendToNextBusinessDay(card.dueCycleDate) : card.dueCycleDate;
  if (normalizeBillType(card.billType) === "rent") {
    card.rentBaseAmount = previousRentBaseAmount || previousAmount;
    card.rentWaterAmount = 0;
    card.rentElectricAmount = 0;
    card.amount = card.rentBaseAmount;
  } else {
    card.amount = carryAmount ? previousAmount : 0;
    card.rentBaseAmount = 0;
    card.rentWaterAmount = 0;
    card.rentElectricAmount = 0;
  }
  card.amountPending = normalizeBillType(card.billType) === "rent" ? false : (!carryAmount || Boolean(card.amountPending));
  card.minimumAmount = creditCardBill ? 0 : 0;
  if (!monthlyPayment) card.recurringDay = 0;
  card.isPaid = false;
  card.lastPaidAt = paidAt;
  card.lastPaidSummary = {
    statementDate: previousStatementDate,
    dueDate: previousDueDate,
    amount: previousAmount,
    rentBaseAmount: previousRentBaseAmount,
    rentWaterAmount: previousRentWaterAmount,
    rentElectricAmount: previousRentElectricAmount,
    minimumAmount: previousMinimumAmount
  };
  clearGoogleSyncFields(card);
}

function markPaidWithoutNextCycle(card) {
  const paidAt = new Date().toISOString();
  addPaymentHistory(card, paidAt);
  card.isPaid = true;
  if (["installment", "subscription"].includes(card.planType) && !hasNextPlannedCycle(card)) card.cycleCompleted = true;
  card.lastPaidAt = paidAt;
  card.lastPaidSummary = {
    statementDate: card.statementDate,
    dueDate: card.dueDate,
    amount: Number(card.amount || 0),
    rentBaseAmount: Number(card.rentBaseAmount || 0),
    rentWaterAmount: Number(card.rentWaterAmount || 0),
    rentElectricAmount: Number(card.rentElectricAmount || 0),
    minimumAmount: Number(card.minimumAmount || 0)
  };
}

async function confirmAndMarkCardPaid(card) {
  if (isAmountPending(card)) {
    await showAppAlert("請先補登金額；若確定為零元，請填入 0，再標記已繳。", { title: "金額尚未確認", type: "warning" });
    return false;
  }
  if (card.isPaid) return false;
  const isManualMode = card.billingMode === "manual" || !hasNextPlannedCycle(card);
  const message = card.trackingOnly
    ? `確認「${getDisplayName(card)}」本期已列入信用卡帳單？\n\n僅更新分期進度並保留追蹤紀錄，不增加支出。${isManualMode ? "本次不再建立下一期。" : "完成後建立下一期。"}`
    : isManualMode
    ? `確定「${getDisplayName(card)}」已繳費嗎？\n\n本次只會留下繳費紀錄，不會建立下一期帳單。`
    : `確定「${getDisplayName(card)}」已繳費，並建立下一期帳單嗎？`;
  const confirmed = await showAppConfirm(message, {
    title: "確認繳費狀態",
    type: "success",
    confirmText: card.trackingOnly ? "確認本期" : isManualMode ? "標記已繳" : "建立下一期"
  });
  if (!confirmed) return false;

  const cardSnapshot = { ...card };
  try {
    await askRemoveGoogleReminderForPaidCard(cardSnapshot);
  } catch (error) {
    await showAppAlert(
      `Google 日曆同步失敗，尚未變更繳費狀態：${error.message || "請稍後再試。"}`,
      { type: "danger", title: "Google 日曆同步失敗" }
    );
    return false;
  }

  const previousHistory = [...history];
  if (isManualMode) {
    markPaidWithoutNextCycle(card);
    if (card.planType !== "none" && !hasNextPlannedCycle(card)) card.cycleCompleted = true;
    if (cardSnapshot.googleCalendarEventId) clearGoogleSyncFields(card);
  } else {
    moveToNextBillingCycle(card);
  }
  if (!await saveState()) {
    Object.keys(card).forEach(key => delete card[key]);
    Object.assign(card, cardSnapshot);
    history = previousHistory;
    return false;
  }
  showAppToast(card.trackingOnly ? "分期追蹤已更新，不計入支出。" : "繳費狀態已更新。", "success");
  return true;
}

function getNotificationTier(card) {
  if (card.isPaid) return { key: "paid", text: card.cycleCompleted ? "已結束" : "已繳費", type: "success" };
  const diffDays = getDiffDays(card.dueDate);
  if (diffDays < 0) return { key: "overdue", text: `已逾期 ${Math.abs(diffDays)} 天`, type: "danger" };
  if (diffDays === 0) return { key: "today", text: "今天截止", type: "danger" };
  if (diffDays <= 3) return { key: "critical", text: `緊急提醒，剩 ${diffDays} 天`, type: "danger" };
  if (diffDays <= 7) return { key: "soon", text: `重要提醒，剩 ${diffDays} 天`, type: "warning" };
  if (diffDays <= Number(card.remindDays || 0)) return { key: "remind", text: `普通提醒，剩 ${diffDays} 天`, type: "normal" };
  return { key: "normal", text: `剩 ${diffDays} 天`, type: "normal" };
}

function getStatus(card) {
  return getNotificationTier(card);
}

function isUrgent(card) {
  const diff = getDiffDays(card.dueDate);
  return !card.isPaid && diff >= 0 && diff <= Number(card.remindDays || 0);
}

function getDueTone(card) {
  return getNotificationTier(card).key;
}

function getDueToneText(card) {
  const diff = getDiffDays(card.dueDate);
  if (diff < 0) return `逾期 ${Math.abs(diff)} 天`;
  if (diff === 0) return "今天截止";
  return `${diff} 天後`;
}

function getPriorityDueCards() {
  return cards
    .filter(card => !card.isPaid && isValidDateString(card.dueDate))
    .map(card => ({ ...card, diffDays: getDiffDays(card.dueDate) }))
    .filter(card => card.diffDays <= 7)
    .sort((a, b) => a.diffDays - b.diffDays || getDisplayName(a).localeCompare(getDisplayName(b), "zh-Hant"));
}

function getPriorityDueLabel(card) {
  if (card.diffDays < 0) return `逾期 ${Math.abs(card.diffDays)} 天`;
  if (card.diffDays === 0) return "今天";
  if (card.diffDays === 1) return "明天";
  return `${card.diffDays} 天後`;
}

function renderPriorityDueList() {
  if (!priorityDueList) return;
  const list = getPriorityDueCards().filter(card => activeTodoKind === "overdue" ? card.diffDays < 0 : activeTodoKind === "week" ? card.diffDays >= 0 : true);
  if (priorityDueCount) priorityDueCount.textContent = String(list.length);

  if (list.length === 0) {
    priorityDueList.classList.add("empty");
    priorityDueList.innerHTML = `<div class="priority-empty"><strong>近期都處理好了</strong><span>目前沒有逾期或 7 天內到期的未繳帳單。</span></div>`;
    return;
  }

  priorityDueList.classList.remove("empty");
  priorityDueList.innerHTML = list.map(card => {
    const tone = card.diffDays <= 0 ? "danger" : card.diffDays <= 3 ? "warning" : "soon";
    const amountText = isAmountPending(card) ? "金額待輸入" : formatMoney(card.amount);
    return `
      <article class="priority-due-item ${tone}">
        <div class="priority-due-status">
          <strong>${escapeHtml(getPriorityDueLabel(card))}</strong>
          <span>${escapeHtml(formatDate(card.dueDate).replace(/^\d{4}\//, ""))}</span>
        </div>
        <div class="priority-due-main">
          <strong>${escapeHtml(getDisplayName(card))}</strong>
          <span>${escapeHtml(getBillTypeText(card.billType))} · ${escapeHtml(getPaymentMethodText(card))}</span>
        </div>
        <b class="priority-due-amount">${escapeHtml(amountText)}</b>
        <div class="priority-due-actions">
          ${isAmountPending(card) ? `<button type="button" class="small-btn" data-home-amount-id="${escapeHtml(card.id)}">填金額</button>` : ""}
          <button type="button" class="small-btn" data-home-detail-id="${escapeHtml(card.id)}">查看</button>
          <button type="button" class="small-btn pay" data-home-pay-id="${escapeHtml(card.id)}">已繳</button>
        </div>
      </article>
    `;
  }).join("");
}

function getCurrentMonthDueCards() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  return cards
    .filter(card => !card.isPaid && isValidDateString(card.dueDate))
    .map(card => ({ ...card, diffDays: getDiffDays(card.dueDate), due: new Date(`${card.dueDate}T00:00:00`) }))
    .filter(card => card.due.getFullYear() === year && card.due.getMonth() === month)
    .sort((a, b) => a.due - b.due || getDisplayName(a).localeCompare(getDisplayName(b), "zh-Hant"));
}

function updateMonthDueSelection(list = getCurrentMonthDueCards()) {
  if (!monthDueSelection || !monthDueSelectedCount || !monthDueSelectedTotal) return;
  const availableIds = new Set(list.map(card => card.id));
  selectedMonthDueIds = new Set([...selectedMonthDueIds].filter(id => availableIds.has(id)));
  const selectedCards = list.filter(card => selectedMonthDueIds.has(card.id));
  const total = selectedCards.reduce((sum, card) => sum + getAccountingAmount(card), 0);

  monthDueSelection.hidden = list.length === 0;
  monthDueSelection.classList.toggle("has-selection", selectedCards.length > 0);
  monthDueSelectedCount.textContent = selectedCards.length;
  const pendingCount = selectedCards.filter(isAmountPending).length;
  monthDueSelectedTotal.textContent = formatMoney(total) + (pendingCount ? `（另有 ${pendingCount} 筆待補）` : "");
  if (clearMonthDueSelectionBtn) clearMonthDueSelectionBtn.disabled = selectedCards.length === 0;
}

function renderMonthDueList() {
  if (!monthDueList || !monthDueCount) return;
  const list = getCurrentMonthDueCards();
  monthDueCount.textContent = list.length;
  updateMonthDueSelection(list);
  if (list.length === 0) {
    monthDueList.textContent = "本月沒有待繳項目。";
    monthDueList.classList.add("empty");
    return;
  }
  monthDueList.classList.remove("empty");
  monthDueList.innerHTML = list.map(card => {
    const selected = selectedMonthDueIds.has(card.id);
    const amountText = isAmountPending(card) ? "待輸入" : formatMoney(card.amount);
    return `
    <button type="button" class="month-due-item${selected ? " selected" : ""}" data-month-due-select="${escapeHtml(card.id)}" aria-pressed="${selected ? "true" : "false"}">
      <span class="month-due-check" aria-hidden="true">${selected ? "✓" : ""}</span>
      <span class="month-due-date">${escapeHtml(formatDate(card.dueDate).replace(/^\d{4}\//, ""))}</span>
      <span class="month-due-main">
        <strong>${escapeHtml(getDisplayName(card))}</strong>
        <em>${escapeHtml(getBillTypeText(card.billType))}｜${escapeHtml(getPaymentMethodText(card))}${card.paymentAccount ? `｜${escapeHtml(card.paymentAccount)}` : ""}</em>
      </span>
      <b>${amountText}</b>
    </button>
  `;
  }).join("");
}

function getRentPartLabel(part) {
  if (part === "base") return "固定房租";
  if (part === "water") return "水費";
  if (part === "electric") return "電費";
  return "金額";
}

function getRentPartAmount(card, part) {
  const amounts = getRentExtraAmounts(card);
  if (part === "base") return amounts.base;
  if (part === "water") return amounts.water;
  if (part === "electric") return amounts.electric;
  return amounts.total;
}

function getBillListAmountHtml(card) {
  const amount = Number(card.amount || 0);
  if (normalizeBillType(card.billType) === "rent") {
    const { base, water, electric } = getRentExtraAmounts(card);
    return `
      <strong>${isAmountPending(card) && !card.isPaid ? "待輸入" : formatMoney(amount)}</strong>
      <details class="rent-breakdown-fold"><summary>房租水電明細</summary><div class="rent-quick-breakdown" aria-label="房租明細快速編輯">
        ${getRentQuickEditButton(card, "base", base)}
        ${getRentQuickEditButton(card, "water", water)}
        ${getRentQuickEditButton(card, "electric", electric)}
      </div></details>
    `;
  }
  if (isAmountPending(card) && !card.isPaid) {
    return `
      <button type="button" class="inline-amount-btn" data-action="quick-amount" data-id="${escapeHtml(card.id)}" aria-label="輸入 ${escapeHtml(getDisplayName(card))} 的繳費金額">
        待輸入
      </button>
    `;
  }
  return `<strong>${formatMoney(amount)}</strong>`;
}

function getRentQuickEditButton(card, part, amount) {
  const label = getRentPartLabel(part);
  const text = part === "base" && isAmountPending(card) ? `${label} 待輸入` : `${label} ${formatMoney(amount)}`;
  return `
    <button type="button" class="rent-quick-btn ${Number(amount || 0) > 0 ? "" : "empty"}" data-action="quick-rent-amount" data-rent-part="${escapeHtml(part)}" data-id="${escapeHtml(card.id)}" aria-label="快速編輯 ${escapeHtml(getDisplayName(card))} 的${escapeHtml(label)}">
      ${escapeHtml(text)}
    </button>
  `;
}

function showQuickAmountDialog(card, options = {}) {
  return new Promise(resolve => {
    const label = options.label || "繳費金額";
    const currentAmount = Number(options.currentAmount || 0);
    const min = Number(options.min ?? 1);
    const allowZero = min <= 0;
    const { backdrop, dialog } = createDialogElements();
    dialog.classList.add("dialog-info", "quick-amount-dialog");
    dialog.innerHTML = `
      <div class="app-dialog-icon" aria-hidden="true">$</div>
      <div class="app-dialog-content">
        <h3 id="appDialogTitle">輸入${escapeHtml(label)}</h3>
        <div id="appDialogMessage" class="app-dialog-message quick-amount-content">
          <p><strong>${escapeHtml(getDisplayName(card))}</strong></p>
          <p>${escapeHtml(getDueDateLabel(card))}：${escapeHtml(card.dueDate || "未設定")}</p>
          <label class="quick-amount-field">
            <span>${escapeHtml(label)}</span>
            <input type="number" inputmode="numeric" min="${allowZero ? 0 : 1}" step="1" id="quickAmountInput" placeholder="例如：10000" value="${currentAmount > 0 ? currentAmount : ""}" autocomplete="off" />
          </label>
          <p class="quick-amount-hint">儲存後會直接更新清單，不需要進入編輯頁。${allowZero ? "確定本期金額為零時，請輸入 0；空白不代表零元。" : ""}</p>
        </div>
        <div class="app-dialog-actions">
          <button type="button" class="secondary-btn" data-dialog-action="cancel">取消</button>
          <button type="button" class="primary-btn" data-dialog-action="confirm">儲存金額</button>
        </div>
      </div>
    `;

    const input = dialog.querySelector("#quickAmountInput");
    const confirmButton = dialog.querySelector('[data-dialog-action="confirm"]');
    const cancelButton = dialog.querySelector('[data-dialog-action="cancel"]');
    let settled = false;
    let onKeydown;
    const finish = value => {
      if (settled) return;
      settled = true;
      if (onKeydown) document.removeEventListener("keydown", onKeydown);
      closeDialog(backdrop);
      resolve(value);
    };
    const submit = () => {
      const amount = Math.round(Number(input?.value || 0));
      if (!String(input?.value || "").trim() || !Number.isFinite(amount) || amount < min) {
        input?.classList.add("input-error");
        showAppToast(allowZero ? "請輸入 0 以上的金額。" : "請輸入大於 0 的金額。", "error");
        input?.focus();
        return;
      }
      finish(amount);
    };

    confirmButton?.addEventListener("click", submit);
    cancelButton?.addEventListener("click", () => finish(null));
    input?.addEventListener("input", () => input.classList.remove("input-error"));
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop) finish(null);
    });
    onKeydown = event => {
      if (event.defaultPrevented || (window.PaymentUI && !window.PaymentUI.isTopModal(backdrop))) return;
      if (event.key === "Escape") { event.preventDefault(); finish(null); }
      if (event.key === "Enter" && !event.target?.closest?.("button,a")) { event.preventDefault(); submit(); }
    };
    document.addEventListener("keydown", onKeydown);
    requestAnimationFrame(() => {
      backdrop.classList.add("show");
      input?.focus();
      input?.select();
    });
  });
}

async function quickUpdateCardAmount(card) {
  const amount = await showQuickAmountDialog(card, { min: 0, currentAmount: card.amount });
  if (amount === null) return;
  const oldCard = { ...card };
  if (normalizeBillType(card.billType) === "rent") {
    card.rentBaseAmount = amount;
    const rentAmounts = getRentExtraAmounts(card);
    card.amount = rentAmounts.total;
  } else {
    card.amount = amount;
  }
  card.isPaid = false;
  card.amountPending = false;
  if (!await saveState()) { Object.assign(card, oldCard); return false; }
  render();
  showAppToast("金額已更新。", "success");
  if (oldCard.googleCalendarEventId) {
    try {
      await handleGoogleSyncAfterEdit(oldCard, card);
    } catch (error) {
      await showAppAlert(
        `金額已儲存，但 Google 日曆同步失敗：${error.message || "請稍後再試。"}`,
        { type: "danger", title: "Google 日曆同步失敗" }
      );
    }
  }
}

async function quickUpdateRentPart(card, part) {
  if (normalizeBillType(card.billType) !== "rent") return;
  const safePart = ["base", "water", "electric"].includes(part) ? part : "base";
  const label = getRentPartLabel(safePart);
  const currentAmount = getRentPartAmount(card, safePart);
  const amount = await showQuickAmountDialog(card, {
    label,
    currentAmount,
    min: safePart === "base" ? 1 : 0
  });
  if (amount === null) return;
  const oldCard = { ...card };
  if (safePart === "base") card.rentBaseAmount = amount;
  if (safePart === "water") card.rentWaterAmount = amount;
  if (safePart === "electric") card.rentElectricAmount = amount;
  const rentAmounts = getRentExtraAmounts(card);
  card.amount = rentAmounts.total;
  card.isPaid = false;
  if (safePart === "base") card.amountPending = false;
  if (!await saveState()) { Object.assign(card, oldCard); return false; }
  render();
  showAppToast(`${label}已更新，本期房租合計 ${formatMoney(card.amount)}。`, "success");
  if (oldCard.googleCalendarEventId) {
    try {
      await handleGoogleSyncAfterEdit(oldCard, card);
    } catch (error) {
      await showAppAlert(
        `金額已儲存，但 Google 日曆同步失敗：${error.message || "請稍後再試。"}`,
        { type: "danger", title: "Google 日曆同步失敗" }
      );
    }
  }
}

function renderDueOverview() {
  renderPriorityDueList();
  renderMonthDueList();
}

function getPaymentMethodText(card) {
  return card.paymentMethod === "auto" ? "自動扣繳" : "手動繳費";
}

function getBillingModeText(card) {
  return card.billingMode === "manual" ? "手動" : `循環：${getRecurrenceText(card)}`;
}

function getAmountModeText(card) {
  return shouldCarryAmount(card) ? "固定金額" : "浮動金額";
}

function getDueDateLabel(card) {
  return isMonthlyPaymentType(card.billType) ? "本期付款日" : "截止日";
}

function getGoogleSyncState(card) {
  if (!card.googleCalendarEventId) {
    return { text: "Google 日曆：尚未同步", type: "normal", buttonText: "上傳 Google 日曆" };
  }
  if (card.googleCalendarMode === "merge") {
    return { text: "Google 日曆：已合併提醒", type: "success", buttonText: "重新同步" };
  }
  return { text: "Google 日曆：已同步", type: "success", buttonText: "重新同步" };
}

function clearGoogleSyncFields(card) {
  if (!card) return;
  card.googleCalendarEventId = "";
  card.googleCalendarEventHtmlLink = "";
  card.googleCalendarSyncedAt = "";
  card.googleCalendarMode = "";
  card.googleCalendarDueDate = "";
  card.googleCalendarBillIds = [];
}

function applyGoogleSyncFields(cardList, event, mode) {
  const billIds = cardList.map(item => item.id);
  const syncedAt = new Date().toISOString();
  cardList.forEach(card => {
    card.googleCalendarEventId = event?.id || "";
    card.googleCalendarEventHtmlLink = event?.htmlLink || "";
    card.googleCalendarSyncedAt = syncedAt;
    card.googleCalendarMode = mode;
    card.googleCalendarDueDate = card.dueDate;
    card.googleCalendarBillIds = [...billIds];
  });
}

function clearGoogleSyncFieldsByEvent(eventId, exceptCardIds = []) {
  if (!eventId) return;
  const except = new Set(exceptCardIds);
  cards.forEach(card => {
    if (card.googleCalendarEventId === eventId && !except.has(card.id)) {
      clearGoogleSyncFields(card);
    }
  });
}

function getGoogleSyncedCardsByEvent(eventId, dueDate = "", excludeIds = []) {
  if (!eventId) return [];
  const excluded = new Set(excludeIds);
  return cards
    .filter(card => card.googleCalendarEventId === eventId && !excluded.has(card.id) && !card.isPaid && (!dueDate || card.dueDate === dueDate))
    .sort((a, b) => getDisplayName(a).localeCompare(getDisplayName(b), "zh-Hant"));
}

function renderBackupReminder() {
  if (!backupReminder || !backupReminderText) return;
  if (cards.length === 0) {
    backupReminder.classList.add("hidden");
    return;
  }

  const last = settings?.lastExportedAt ? new Date(settings.lastExportedAt) : null;
  const now = new Date();
  const days = last && !Number.isNaN(last.getTime())
    ? Math.floor((dateOnly(now) - dateOnly(last)) / (1000 * 60 * 60 * 24))
    : null;

  if (days !== null && days < 30) {
    backupReminder.classList.add("hidden");
    return;
  }

  backupReminderText.textContent = days === null
    ? "你還沒有匯出過備份。換手機或清除瀏覽器資料前，建議先匯出。"
    : `你已經 ${days} 天沒有匯出備份。建議匯出一份 JSON 檔保存。`;
  backupReminder.classList.remove("hidden");
}

function getCurrentMonthPaidHistory() {
  return history.filter(item => isHistoryInCurrentBillMonth(item));
}


function getVisibleBillIds() {
  return getSelectableBills(getFilteredCards()).map(card => card.id);
}

function updateBillBulkToolbar(filteredCards = getFilteredCards()) {
  if (!billBulkToolbar) return;
  selectedBillIds = new Set([...selectedBillIds].filter(id => cards.some(card => card.id === id)));
  const visibleIds = getSelectableBills(filteredCards).map(card => card.id);
  const visibleSelectedCount = visibleIds.filter(id => selectedBillIds.has(id)).length;
  const totalSelectedCount = selectedBillIds.size;

  billBulkToolbar.classList.toggle("hidden", !billSelectionMode || filteredCards.length === 0);
  const selectedCards = cards.filter(card => selectedBillIds.has(card.id));
  const pendingCount = selectedCards.filter(isAmountPending).length;
  if (selectedBillsCount) selectedBillsCount.textContent = `已選 ${totalSelectedCount} 筆${totalSelectedCount > visibleSelectedCount ? "（含其他篩選）" : ""}`;
  const total = document.querySelector("#selectedBillsTotal");
  if (total) total.textContent = formatMoney(selectedCards.reduce((sum,card)=>sum+getAccountingAmount(card),0)) + (pendingCount ? `，另有 ${pendingCount} 筆待補` : "");
  const clear = document.querySelector("#clearBillSelection");
  if (clear) clear.disabled = totalSelectedCount === 0;
  [markSelectedBillsPaidBtn, uploadSelectedBillsCalendarBtn, deleteSelectedBillsBtn].forEach(button => {
    if (button) button.disabled = totalSelectedCount === 0;
  });
  if (selectAllBills) {
    selectAllBills.checked = visibleIds.length > 0 && visibleSelectedCount === visibleIds.length;
    selectAllBills.indeterminate = visibleSelectedCount > 0 && visibleSelectedCount < visibleIds.length;
    selectAllBills.disabled = visibleIds.length === 0;
  }
}

async function markSelectedBillsPaid() {
  const selectedCards = cards.filter(card => selectedBillIds.has(card.id) && !card.isPaid);
  if (selectedCards.length === 0) {
    showAppToast("已選帳單沒有需要標記的未繳項目。", "warning");
    return;
  }
  if (selectedCards.some(isAmountPending)) {
    await showAppAlert("已選帳單包含待補金額項目，請先補登金額再批次繳費。", { title: "金額尚未確認", type: "warning" });
    return;
  }
  const confirmed = await showAppConfirm(
    `確定要將已選的 ${selectedCards.length} 筆未繳帳單標記為已繳嗎？\n\n循環帳單會建立下一期；手動帳單只會留下繳費紀錄。`,
    { title: "批次標記已繳", type: "success", confirmText: "批次標記" }
  );
  if (!confirmed) return;

  const beforeCards = JSON.parse(JSON.stringify(cards));
  const beforeHistory = [...history];
  for (const card of selectedCards) {
    const cardSnapshot = { ...card };
    try {
      await askRemoveGoogleReminderForPaidCard(cardSnapshot);
    } catch (error) {
      await showAppAlert(
        `「${getDisplayName(card)}」Google 日曆同步失敗，批次操作已停止：${error.message || "請稍後再試。"}`,
        { type: "danger", title: "Google 日曆同步失敗" }
      );
      if (!await saveState()) { cards = beforeCards; history = beforeHistory; render(); return false; }
      render();
      return;
    }
    if (card.billingMode === "manual") {
      markPaidWithoutNextCycle(card);
      if (cardSnapshot.googleCalendarEventId) clearGoogleSyncFields(card);
    } else {
      moveToNextBillingCycle(card);
    }
  }

  if (!await saveState()) { cards = beforeCards; history = beforeHistory; render(); return false; }
  render();
  selectedBillIds.clear();
  updateBillBulkToolbar();
  showAppToast(`已批次更新 ${selectedCards.length} 筆帳單。`, "success");
}

async function uploadSelectedBillsToCalendar() {
  if (!settings.googleClientId) {
    await showAppAlert(
      "請先到「設定」貼上你的 Google OAuth Client ID，再使用批次加入日曆。",
      { type: "warning", title: "尚未設定 Google 日曆" }
    );
    switchTab("settings");
    googleClientIdInput?.focus();
    return;
  }
  const selectedCards = cards.filter(card => selectedBillIds.has(card.id) && !card.isPaid);
  if (selectedCards.length === 0) {
    showAppToast("請選取未繳帳單再加入 Google 日曆。", "warning");
    return;
  }
  const confirmed = await showAppConfirm(
    `確定要將已選的 ${selectedCards.length} 筆未繳帳單加入或更新 Google 日曆提醒嗎？`,
    { title: "批次加入日曆", type: "info", confirmText: "開始同步" }
  );
  if (!confirmed) return;

  let successCount = 0;
  for (const card of selectedCards) {
    try {
      await uploadToGoogleCalendar(card, { silent: true });
      successCount += 1;
    } catch (error) {
      await showAppAlert(
        `「${getDisplayName(card)}」加入 Google 日曆失敗，批次操作已停止：${error.message || "請稍後再試。"}`,
        { type: "danger", title: "Google 日曆同步失敗" }
      );
      render();
      return;
    }
  }
  if (!await saveState()) return false;
  render();
  showAppToast(`已同步 ${successCount} 筆帳單到 Google 日曆。`, "success");
}

async function deleteSelectedBills() {
  const selectedCards = cards.filter(card => selectedBillIds.has(card.id));
  if (selectedCards.length === 0) return;
  const confirmed = await showAppConfirm(
    `確定要刪除已選的 ${selectedCards.length} 筆帳單嗎？此動作無法復原。`,
    { title: "批次刪除帳單", type: "danger", confirmText: "刪除已選" }
  );
  if (!confirmed) return;

  for (const card of selectedCards) {
    try {
      const shouldContinueLocalDelete = await handleGoogleSyncAfterDelete({ ...card });
      if (!shouldContinueLocalDelete) return;
    } catch (error) {
      await showAppAlert(
        `「${getDisplayName(card)}」Google 日曆同步失敗，批次刪除已停止：${error.message || "請稍後再試。"}`,
        { type: "danger", title: "Google 日曆同步失敗" }
      );
      return;
    }
  }

  const selectedIds = new Set(selectedCards.map(card => card.id));
  cards = cards.filter(card => !selectedIds.has(card.id));
  selectedBillIds.clear();
  if (!await saveState()) return false;
  render();
  showAppToast(`已刪除 ${selectedCards.length} 筆帳單。`, "success");
}

function renderDashboardSummary() {
  const unpaid = cards.filter(card => !card.trackingOnly && !card.isPaid && isValidDateString(card.dueDate));
  const overdue = unpaid.filter(card => getDiffDays(card.dueDate) < 0);
  const monthUnpaid = getCurrentMonthDueCards().filter(card => !card.trackingOnly);
  const monthPaid = getCurrentMonthPaidHistory().filter(item => !item.trackingOnly);
  const sumAmount = list => list.reduce((sum, item) => sum + getAccountingAmount(item), 0);
  const paidTotal = sumAmount(monthPaid);
  const monthUnpaidTotal = sumAmount(monthUnpaid);

  if (dashboardElements.monthPaid) dashboardElements.monthPaid.textContent = formatMoney(paidTotal);
  if (dashboardElements.monthPaidCount) dashboardElements.monthPaidCount.textContent = `${monthPaid.length} 筆紀錄`;
  if (dashboardElements.monthUnpaid) dashboardElements.monthUnpaid.textContent = formatMoney(monthUnpaidTotal);
  if (dashboardElements.monthUnpaidCount) dashboardElements.monthUnpaidCount.textContent = `${monthUnpaid.length} 筆帳單`;
  if (dashboardElements.overdueCount) dashboardElements.overdueCount.textContent = overdue.length;
  if (dashboardElements.overdueAmount) dashboardElements.overdueAmount.textContent = formatMoney(sumAmount(overdue));
  if (dashboardElements.monthExpected) dashboardElements.monthExpected.textContent = formatMoney(paidTotal + monthUnpaidTotal);
  const amountNotice = document.querySelector("#pendingAmountSummary");
  if (amountNotice) {
    const count = monthUnpaid.filter(isAmountPending).length;
    amountNotice.textContent = count ? `本月另有 ${count} 筆金額待補；以上合計僅含已知金額。` : "本月待繳金額已填齊。";
  }
}

function renderSummary() {
  renderDashboardSummary();
  renderDueOverview();
}

function applyDashboardFilter(list) {
  if (!activeDashboardFilter) return list;
  if (activeDashboardFilter === "today") return list.filter(card => !card.isPaid && getDiffDays(card.dueDate) === 0);
  if (activeDashboardFilter === "week") return list.filter(card => {
    const diff = getDiffDays(card.dueDate);
    return !card.isPaid && diff >= 0 && diff <= 7;
  });
  if (activeDashboardFilter === "overdue") return list.filter(card => !card.isPaid && getDiffDays(card.dueDate) < 0);
  if (activeDashboardFilter === "auto") return list.filter(card => !card.isPaid && card.paymentMethod === "auto");
  if (activeDashboardFilter === "unpaid-month" || activeDashboardFilter === "month-total") {
    const now = new Date();
    return list.filter(card => {
      if (card.isPaid || !isValidDateString(card.dueDate)) return false;
      const due = parseDateInput(card.dueDate);
      return due && due.getFullYear() === now.getFullYear() && due.getMonth() === now.getMonth();
    });
  }
  return list;
}

function updateBillFilterChips() {
  if (!billFilterChipButtons.length) return;
  const now = new Date();
  const unpaid = cards.filter(card => !card.isPaid);
  const stats = {
    all: cards.length,
    overdue: unpaid.filter(card => isValidDateString(card.dueDate) && getDiffDays(card.dueDate) < 0).length,
    week: unpaid.filter(card => {
      if (!isValidDateString(card.dueDate)) return false;
      const diff = getDiffDays(card.dueDate);
      return diff >= 0 && diff <= 7;
    }).length,
    month: unpaid.filter(card => {
      const due = parseDateInput(card.dueDate);
      return due && due.getFullYear() === now.getFullYear() && due.getMonth() === now.getMonth();
    }).length,
    auto: unpaid.filter(card => card.paymentMethod === "auto").length
  };
  Object.entries(stats).forEach(([key, value]) => {
    const el = billFilterChipCounts[key];
    if (el) el.textContent = String(value);
  });
  billFilterChipButtons.forEach(button => {
    const filter = button.dataset.billFilterChip;
    const isStatusDropdownClear = !filterSelect || filterSelect.value === "all";
    const cfg=currentBillConfig();
    const active = isStatusDropdownClear && (filter === "all" ? !activeDashboardFilter&&cfg.type==="all"&&!cfg.keyword&&!V56.advancedCount(cfg) : activeDashboardFilter === filter);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function getFilteredCards() {
  const filter = filterSelect.value;
  const typeFilter = typeFilterSelect?.value || "all";
  const keyword = searchInput.value.trim().slice(0,120).toLowerCase();
  let sortedCards = [...cards];

  if (keyword) {
    sortedCards = sortedCards.filter(card => [getDisplayName(card),getBillTypeText(card.billType),card.note,card.paymentAccount].some(value=>String(value||"").toLowerCase().includes(keyword)));
  }

  if (typeFilter !== "all") {
    sortedCards = sortedCards.filter(card => normalizeBillType(card.billType) === typeFilter);
  }

  if (filter === "paid") sortedCards = sortedCards.filter(card => card.isPaid);
  else if (filter === "unpaid") sortedCards = sortedCards.filter(card => !card.isPaid);
  else if (filter === "urgent") sortedCards = sortedCards.filter(isUrgent);
  else if (filter === "overdue") sortedCards = sortedCards.filter(card => !card.isPaid && getDiffDays(card.dueDate) < 0);
  else if (filter === "completed") sortedCards=sortedCards.filter(card=>card.cycleCompleted);
  const cfg=currentBillConfig();
  sortedCards=sortedCards.filter(card=>V56.matchesAdvanced(card,cfg,isAmountPending(card)));
  const sorted=sortBillsForWorkspace(applyDashboardFilter(sortedCards),cfg.sort,new Date(),cfg.secondary);
  return groupSortedBills(sorted,cfg);

}

function billGroup(card, today = new Date()) {
  if (card.isPaid || card.cycleCompleted) return 5;
  if (!isValidDateString(card.dueDate)) return 4;
  const diff = getDiffDays(card.dueDate,today);
  return diff < 0 ? 0 : diff === 0 ? 1 : diff <= 3 ? 2 : diff <= 7 ? 3 : 4;
}
const billGroupLabels = ["已逾期","今日到期","1–3 天內到期","4–7 天內到期","其他未繳","已繳及已結束"];
function sortBillsForWorkspace(source, sort="priority", today=new Date(), secondary="default") {
  const cmpName=(a,b)=>getDisplayName(a).localeCompare(getDisplayName(b),"zh-Hant");
  const cmpDue=(a,b)=>String(a.dueDate||"9999").localeCompare(String(b.dueDate||"9999"));
  const compareKey=(key,a,b)=>{
    if(key==="priority")return billGroup(a,today)-billGroup(b,today);
    if(key==="due")return cmpDue(a,b);
    if(key==="due-desc")return -cmpDue(a,b);
    if(key==="name")return cmpName(a,b);
    if(key==="name-desc")return -cmpName(a,b);
    if(key==="type")return getBillTypeText(a.billType).localeCompare(getBillTypeText(b.billType),"zh-Hant");
    if(key==="payment")return getPaymentMethodText(a).localeCompare(getPaymentMethodText(b),"zh-Hant");
    if(key.startsWith("amount-")){
      const pending=Number(isAmountPending(a))-Number(isAmountPending(b));
      return pending || (sortDirection(key))*(Number(a.amount||0)-Number(b.amount||0));
    }
    return 0;
  };
  const sortDirection=key=>key==="amount-desc"?-1:1;
  return [...source].sort((a,b)=>compareKey(sort,a,b)||(secondary!=="default"?compareKey(secondary,a,b):0)||cmpDue(a,b)||cmpName(a,b)||String(a.id||"").localeCompare(String(b.id||"")));
}
function currentBillConfig() {
  return V56.config({...workspaceFilters,type:typeFilterSelect?.value||"all",status:filterSelect?.value||"all",keyword:searchInput?.value.trim().slice(0,120)||"",quick:activeDashboardFilter,sort:billSortSelect?.value||"priority",secondary:billSecondarySort,group:billGroupMode});
}
function effectiveGroup(cfg=currentBillConfig()) {
  return cfg.group==="auto"?(cfg.sort==="priority"?"priority":"none"):cfg.group;
}
function billGroupDescriptor(card,mode,today=new Date()) {
  if(mode==="priority"){
    const n=billGroup(card,today);return {key:String(n),label:billGroupLabels[n],rank:n,paid:n===5};
  }
  if(mode==="status"){const paid=!!(card.isPaid||card.cycleCompleted);return {key:paid?"paid":"unpaid",label:paid?"已繳及已結束":"未繳",rank:paid?1:0,paid};}
  if(mode==="month"){const month=String(card.dueDate||"").slice(0,7);return {key:month||"unknown",label:month?month.replace("-"," 年 ")+" 月":"未設定月份",rank:month||"9999-99",paid:false};}
  if(mode==="type"){const key=normalizeBillType(card.billType);return {key,label:getBillTypeText(key),rank:getBillTypeText(key),paid:false};}
  if(mode==="payment"){const auto=card.paymentMethod==="auto";return {key:auto?"auto":"manual",label:auto?"自動扣繳":"手動繳費",rank:auto?1:0,paid:false};}
  return null;
}
function groupSortedBills(sorted,cfg=currentBillConfig()) {
  const mode=effectiveGroup(cfg);
  if(mode==="none")return sorted;
  const today=new Date();
  const buckets=new Map();
  for(const card of sorted){
    const desc=billGroupDescriptor(card,mode,today);
    if(!buckets.has(desc.key))buckets.set(desc.key,{desc,rows:[]});
    buckets.get(desc.key).rows.push(card);
  }
  return [...buckets.values()].sort((a,b)=>typeof a.desc.rank==="number"?a.desc.rank-b.desc.rank:String(a.desc.rank).localeCompare(String(b.desc.rank),"zh-Hant")).flatMap(bucket=>bucket.rows);
}
function isDefaultBillGroupView() { return effectiveGroup()==="priority"; }
function isPaidCollapsibleGroup(card,cfg=currentBillConfig()){return !!billGroupDescriptor(card,effectiveGroup(cfg))?.paid;}
function shouldOpenPaidGroup() {
  const cfg=currentBillConfig();
  if(paidGroupOverride!==null)return paidGroupOverride;
  return paidGroupOpen || billPaidMode==="expand" || ["paid","completed"].includes(cfg.status) || !!cfg.keyword || cfg.type!=="all" || V56.advancedCount(cfg)>0;
}
function getSelectableBills(filteredCards) {
  const renderedPaid=cardList?.querySelector(".v56-paid-group");
  const open=renderedPaid ? renderedPaid.open : shouldOpenPaidGroup();
  return open?filteredCards:filteredCards.filter(card=>!isPaidCollapsibleGroup(card));
}
function updateFilterStatus(filteredCards) {
  const cfg=currentBillConfig(),extra=V56.advancedCount(cfg);
  const activeCount=Number(!!cfg.quick)+Number(cfg.status!=="all")+Number(cfg.type!=="all")+Number(!!cfg.keyword)+extra;
  const count=document.querySelector("#billResultCount");
  if(count)count.textContent=`符合 ${filteredCards.length} / ${cards.length} 筆`;
  const unpaid=filteredCards.filter(card=>!card.isPaid&&!card.cycleCompleted&&!card.trackingOnly);
  const pending=unpaid.filter(isAmountPending).length;
  const totals=document.querySelector("#v56ResultTotals");
  if(totals)totals.textContent="｜待繳 "+formatMoney(unpaid.filter(card=>!isAmountPending(card)).reduce((sum,card)=>sum+getAccountingAmount(card),0))+(pending?"，"+pending+" 筆待補":"");
  const badge=document.querySelector("#activeFilterCount");if(badge){badge.textContent=String(activeCount);badge.hidden=!activeCount;}
  const reset=document.querySelector("#resetBillFilters");if(reset)reset.hidden=!activeCount;
  const summary=document.querySelector("#v56FilterSummary");if(summary){summary.hidden=!extra;summary.textContent=describeAdvanced(cfg);}
  const groupInfo=document.querySelector("#v56GroupInfo");if(groupInfo)groupInfo.textContent=({priority:"優先分組",month:"依月份分組",type:"依類型分組",payment:"依繳費方式分組",status:"依狀態分組",none:"不分組"})[effectiveGroup(cfg)];
}
function clearBillFilters() {
  const cfg={...V56.defaults,sort:billSortSelect.value,secondary:billSecondarySort,group:billGroupMode};
  applyBillConfig(cfg,{render:true,persist:false});
}
function applyBillConfig(raw,{render=true,persist=true}={}) {
  const cfg=V56.config(raw,true);
  workspaceFilters=cfg;activeDashboardFilter=cfg.quick;billGroupMode=cfg.group;billSecondarySort=cfg.secondary;
  if(typeFilterSelect)typeFilterSelect.value=cfg.type;
  if(filterSelect)filterSelect.value=cfg.status;
  if(searchInput)searchInput.value=cfg.keyword;
  if(billSortSelect)billSortSelect.value=cfg.sort;
  paidGroupOpen=false;paidGroupOverride=null;
  if(persist){setUiPreference("bill-sort",cfg.sort);setUiPreference("bill-group",cfg.group);setUiPreference("bill-secondary",cfg.secondary);}
  window.PaymentUI?.scheduleRefresh();
  if(render)renderCards();
}
function describeAdvanced(c) {
  const parts=[];
  if(c.payment!=="all")parts.push(c.payment==="auto"?"自動扣繳":"手動繳費");
  if(c.billing!=="all")parts.push(c.billing==="recurring"?"循環帳單":"不建立下期");
  if(c.amountState!=="all")parts.push(c.amountState==="pending"?"待補金額":"已確認金額");
  if(c.plan!=="all")parts.push(({none:"無續約／分期",subscription:"到期日／訂閱",installment:"分期"})[c.plan]);
  if(c.tracking!=="all")parts.push(c.tracking==="tracking"?"僅追蹤":"計入支出");
  if(c.dateFrom||c.dateTo)parts.push((c.dateFrom||"不限")+" ～ "+(c.dateTo||"不限"));
  if(c.minAmount!==null||c.maxAmount!==null)parts.push("金額 "+(c.minAmount===null?"不限":formatMoney(c.minAmount))+" ～ "+(c.maxAmount===null?"不限":formatMoney(c.maxAmount)));
  return parts.join(" · ");
}

function setBillLayout(layout, persist=true) {
  billLayout=layout==="cards"?"cards":"list";
  if(cardList)cardList.dataset.layout=billLayout;
  document.querySelectorAll("[data-bill-layout]").forEach(button=>{
    const active=button.dataset.billLayout===billLayout;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));
  });
  if(persist)setUiPreference("bill-layout",billLayout);
}
function setBillSelectionMode(enabled) {
  billSelectionMode=!!enabled;
  if(!billSelectionMode)selectedBillIds.clear();
  const button=document.querySelector("#billSelectionMode");
  if(button){button.textContent=billSelectionMode?"完成選取":"選取";button.setAttribute("aria-pressed",String(billSelectionMode));}
  document.querySelector("#tab-bills")?.classList.toggle("selection-active",billSelectionMode);
  renderCards();
}
function setAccountSelectionMode(enabled) {
  accountSelectionMode=!!enabled;
  if(!enabled)selectedAccountIds.clear();
  const button=document.querySelector("#accountSelectionMode");
  if(button){button.textContent=enabled?"完成選取":"選取帳號";button.setAttribute("aria-pressed",String(enabled));}
  accountList?.classList.toggle("selection-active",!!enabled);renderAccounts();
}
/* v56 workspace dialogs use the shared v53 picker and modal stack; never window.alert/confirm. */
let v56PanelSerial=0;
function createWorkspacePanel(title,message,extraClass="") {
  const {backdrop,dialog}=createDialogElements();
  dialog.classList.add("v56-workspace-dialog");if(extraClass)dialog.classList.add(extraClass);
  const id="v56-panel-"+(++v56PanelSerial);
  dialog.setAttribute("aria-labelledby",id+"-title");dialog.setAttribute("aria-describedby",id+"-message");
  dialog.innerHTML='<header class="v56-dialog-head"><h3></h3><p></p></header><div class="v56-dialog-body"></div><p class="v56-dialog-error" role="alert" hidden></p><footer class="app-dialog-actions v56-dialog-actions"></footer>';
  const heading=dialog.querySelector("h3"),desc=dialog.querySelector("header p");
  heading.id=id+"-title";heading.textContent=title;desc.id=id+"-message";desc.textContent=message;
  const body=dialog.querySelector(".v56-dialog-body"),actions=dialog.querySelector("footer"),error=dialog.querySelector(".v56-dialog-error");
  let closed=false,busy=false;
  const fail=message=>{error.textContent=message;error.hidden=!message;};
  const finish=()=>{if(closed||busy)return;closed=true;document.removeEventListener("keydown",escape,true);closeDialog(backdrop);};
  const escape=event=>{if(event.key==="Escape"&&window.PaymentUI?.isTopModal(backdrop)){event.preventDefault();event.stopImmediatePropagation();finish();}};
  const button=(label,style,handler,host=actions)=>{
    const b=document.createElement("button");b.type="button";b.className=style;b.textContent=label;b.addEventListener("click",handler);host.append(b);return b;
  };
  const lock=value=>{busy=value;dialog.querySelectorAll("button,input,select").forEach(b=>{b.disabled=value;});};
  const show=focus=>{document.addEventListener("keydown",escape,true);backdrop.addEventListener("click",event=>{if(event.target===backdrop)finish();});window.PaymentUI?.enhance(dialog);requestAnimationFrame(()=>{if(!closed){backdrop.classList.add("show");(focus||actions.querySelector("button"))?.focus();}});};
  return {backdrop,dialog,body,actions,button,finish,lock,show,fail};
}
function viewField(parent,label,key,options,value,attrs={}) {
  const wrapper=document.createElement("label");wrapper.className="v56-field";
  const caption=document.createElement("span");caption.textContent=label;wrapper.append(caption);
  const input=document.createElement(options?"select":"input");input.name=key;input.setAttribute("aria-label",label);
  if(options)for(const [optionValue,optionLabel] of options){const option=document.createElement("option");option.value=optionValue;option.textContent=optionLabel;input.append(option);}
  else for(const [k,v] of Object.entries(attrs))input.setAttribute(k,v);
  input.value=value??"";wrapper.append(input);parent.append(wrapper);return input;
}
const V56_SELECTS={
  quick:[["","不限"],["today","今日到期"],["week","7 天內到期"],["unpaid-month","本月待繳"],["overdue","已逾期"],["auto","未繳自動扣繳"]],
  payment:[["all","全部繳費方式"],["manual","手動繳費"],["auto","自動扣繳"]],
  billing:[["all","全部帳單模式"],["manual","不建立下期"],["recurring","循環帳單"]],
  amountState:[["all","全部金額狀態"],["known","已確認金額"],["pending","金額待補"]],
  plan:[["all","全部結束管理"],["none","無指定結束"],["subscription","到期日／訂閱"],["installment","分期"]],
  tracking:[["all","全部"],["expense","計入支出"],["tracking","僅追蹤"]],
  group:[["auto","依排序自動決定"],["none","不分組"],["priority","依處理優先順序"],["month","依截止月份"],["type","依帳單類型"],["payment","依繳費方式"],["status","依繳費狀態"]]
};
function optionsOf(source){return [...source.options].map(o=>[o.value,o.textContent]);}
function showBillFilterDialog() {
  const panel=createWorkspacePanel("篩選與排序","搭配多個條件找出需要的帳單，套用後才更新清單。","v56-filter-dialog");
  const cfg=currentBillConfig(),inputs={};
  const section=(title,parent=panel.body)=>{const block=document.createElement("section");block.className="v56-field-block";const h=document.createElement("h4");h.textContent=title;block.append(h);const grid=document.createElement("div");grid.className="v56-fields";block.append(grid);parent.append(block);return grid;};
  const main=section("基本條件");
  const field=(host,key,label,options,attrs)=>inputs[key]=viewField(host,label,key,options,cfg[key],attrs);
  field(main,"keyword","搜尋關鍵字",null,{type:"text",maxlength:"120",placeholder:"帳單名稱、備註或繳費帳號"}).parentElement.classList.add("v56-wide-field");
  field(main,"type","帳單類型",optionsOf(typeFilterSelect));field(main,"status","繳費狀態",optionsOf(filterSelect));
  field(main,"quick","快速篩選",V56_SELECTS.quick).value=cfg.quick==="month-total"?"unpaid-month":cfg.quick;
  const sorting=section("排列與分組");
  field(sorting,"sort","主要排序",optionsOf(billSortSelect));
  field(sorting,"secondary","次要排序",[["default","預設（截止日、名稱）"],...optionsOf(billSortSelect).filter(([k])=>V56.choices.secondary.includes(k))]);
  field(sorting,"group","分組方式",V56_SELECTS.group);
  const detail=document.createElement("details");detail.className="v56-advanced-fields";detail.open=V56.advancedCount(cfg)>0;
  const summary=document.createElement("summary");summary.textContent="進階篩選";detail.append(summary);panel.body.append(detail);
  const advanced=section("帳單條件",detail);
  field(advanced,"payment","繳費方式",V56_SELECTS.payment);field(advanced,"billing","帳單模式",V56_SELECTS.billing);
  field(advanced,"amountState","金額狀態",V56_SELECTS.amountState);field(advanced,"plan","結束管理",V56_SELECTS.plan);field(advanced,"tracking","支出計算",V56_SELECTS.tracking);
  const range=section("截止日期與金額範圍",detail);
  field(range,"dateFrom","截止日從",null,{type:"date"});field(range,"dateTo","截止日至",null,{type:"date"});
  field(range,"minAmount","最低金額（元）",null,{type:"number",min:"0",max:String(V56.MAX_AMOUNT),step:"any",inputmode:"decimal",placeholder:"不限"});
  field(range,"maxAmount","最高金額（元）",null,{type:"number",min:"0",max:String(V56.MAX_AMOUNT),step:"any",inputmode:"decimal",placeholder:"不限"});
  const note=document.createElement("p");note.className="v56-panel-note";note.textContent="金額範圍只比對已確認金額的帳單，日期及金額的起訖值均包含在內。";detail.append(note);
  panel.button("取消","secondary-btn",panel.finish);
  panel.button("重設全部","secondary-btn",()=>{for(const [key,input] of Object.entries(inputs))input.value=V56.defaults[key]??"";panel.fail("");window.PaymentUI?.refresh();});
  panel.button("套用","primary-btn",()=>{
    try{
      const raw=Object.fromEntries(Object.entries(inputs).map(([key,input])=>[key,["minAmount","maxAmount"].includes(key)?input.value===""?null:Number(input.value):input.value]));
      for(const input of Object.values(inputs))if(input.validity.badInput)throw new Error("請輸入有效的日期或金額。");
      const next=V56.config(raw,true);panel.finish();applyBillConfig(next);
    }catch(error){panel.fail(error.message);}
  });
  panel.show();
}
function getSavedBillViews(){return V56.store(settings.billViews);}
function renderSavedBillViews(){
  const host=document.querySelector("#savedBillViews");if(!host)return;
  const store=getSavedBillViews(),current=JSON.stringify(currentBillConfig());
  host.replaceChildren();
  const manage=document.querySelector("#manageBillViews");if(manage)manage.disabled=store.presets.length===0;
  if(!store.presets.length){const empty=document.createElement("span");empty.className="v56-views-empty";empty.textContent="將常用的篩選與排序儲存成檢視。";host.append(empty);return;}
  for(const preset of store.presets){
    const button=document.createElement("button");button.type="button";button.className="v56-view-chip";button.dataset.viewId=preset.id;
    button.textContent=preset.name+(preset.id===store.defaultId?" · 預設":"");button.title=preset.name;
    const active=JSON.stringify(preset.config)===current;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));host.append(button);
  }
}
function applySavedBillView(id){
  const view=getSavedBillViews().presets.find(p=>p.id===id);if(!view)return;
  applyBillConfig(view.config,{persist:false});showAppToast("已套用「"+view.name+"」。","success");
}
async function saveBillViews(next,reason="常用帳單檢視"){
  const previous=settings.billViews,normalized=V56.store(next,true);
  settings.billViews=normalized;
  if(!await saveState(reason)){if(previous===undefined)delete settings.billViews;else settings.billViews=previous;return false;}
  renderSavedBillViews();return true;
}
function showViewNameDialog(renameId=""){
  const store=getSavedBillViews(),existing=store.presets.find(p=>p.id===renameId),snapshot=currentBillConfig();
  if(renameId&&!existing)return;
  const panel=createWorkspacePanel(existing?"重新命名檢視":"儲存目前檢視",existing?"名稱會同步至您的 Google 帳號。":"儲存目前的搜尋、篩選、排序與分組，不會複製帳單資料。","v56-name-dialog");
  const input=viewField(panel.body,"檢視名稱","name",null,existing?.name||"",{type:"text",maxlength:"40",placeholder:"例如：本月自動扣繳",autocomplete:"off"});
  const note=document.createElement("p");note.className="v56-panel-note";note.textContent="已儲存 "+store.presets.length+" / "+V56.MAX_VIEWS+" 組。檢視隨 Google 帳號同步。";panel.body.append(note);
  panel.button("取消","secondary-btn",panel.finish);
  const submit=async()=>{
    const name=input.value.trim();if(!name){panel.fail("請輸入檢視名稱。");return;}
    const latest=getSavedBillViews(),same=latest.presets.find(p=>V56.nameKey(p.name)===V56.nameKey(name)&&p.id!==renameId);
    if(existing&&same){panel.fail("已有同名檢視，請使用其他名稱。");return;}
    if(!existing&&same){
      if(!await showAppConfirm("要以目前條件更新「"+same.name+"」嗎？",{title:"更新常用檢視",confirmText:"更新"}))return;
    }
    if(!existing&&!same&&latest.presets.length>=V56.MAX_VIEWS){panel.fail("最多 12 組，請先刪除不再使用的檢視。");return;}
    const id=existing?.id||same?.id||crypto.randomUUID();
    const value={id,name,config:existing?existing.config:snapshot};
    const next={...latest,presets:latest.presets.some(p=>p.id===id)?latest.presets.map(p=>p.id===id?value:p):[...latest.presets,value]};
    panel.lock(true);
    try{const ok=await saveBillViews(next);panel.lock(false);panel.finish();if(ok)showAppToast("檢視已儲存至 Neon。","success");}
    catch(error){panel.lock(false);panel.fail(error.message);}
  };
  const save=panel.button(existing?"儲存名稱":"儲存檢視","primary-btn",submit);
  input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!save.disabled){e.preventDefault();submit();}});
  panel.show(input);
}
function showManageViews(){
  const panel=createWorkspacePanel("管理我的檢視","可套用、重新命名或指定登入時的預設檢視。");
  const store=getSavedBillViews();
  for(const preset of store.presets){
    const row=document.createElement("article");row.className="v56-manage-row";
    const title=document.createElement("strong");title.textContent=preset.name+(preset.id===store.defaultId?" · 預設":"");row.append(title);
    const info=document.createElement("p");const cfg=preset.config;info.className="v56-panel-note";info.textContent=(optionsOf(billSortSelect).find(([k])=>k===cfg.sort)?.[1]||"")+" ／ "+(V56_SELECTS.group.find(([k])=>k===cfg.group)?.[1]||"")+(describeAdvanced(cfg)?" · "+describeAdvanced(cfg):"");row.append(info);
    const controls=document.createElement("div");controls.className="v56-manage-actions";row.append(controls);panel.body.append(row);
    panel.button("套用","small-btn",()=>{panel.finish();applySavedBillView(preset.id);},controls);
    panel.button("重新命名","small-btn",()=>{panel.finish();showViewNameDialog(preset.id);},controls);
    const change=async(next,message)=>{
      panel.lock(true);try{const ok=await saveBillViews(next);panel.lock(false);panel.finish();if(ok)showAppToast(message,"success");}catch(error){panel.lock(false);panel.fail(error.message);}
    };
    panel.button(preset.id===store.defaultId?"取消預設":"設為預設","small-btn",()=>change({...store,defaultId:preset.id===store.defaultId?"":preset.id},"預設檢視已更新。"),controls);
    panel.button("刪除","small-btn delete",async()=>{
      if(!await showAppConfirm("刪除「"+preset.name+"」？不會刪除任何帳單。",{type:"danger",title:"刪除常用檢視",confirmText:"刪除"}))return;
      await change({...store,defaultId:store.defaultId===preset.id?"":store.defaultId,presets:store.presets.filter(p=>p.id!==preset.id)},"檢視已刪除。");
    },controls);
  }
  if(!store.presets.length){const empty=document.createElement("p");empty.textContent="尚未儲存檢視。";panel.body.append(empty);}
  panel.button("完成","primary-btn",panel.finish);panel.show();
}
function applyDeviceViewPrefs(raw,persist=true){
  billDensity=raw.density==="compact"?"compact":"comfortable";billSummaryMode=raw.summary==="hide"?"hide":"show";billPaidMode=raw.paid==="expand"?"expand":"collapse";
  const tab=document.querySelector("#tab-bills");if(tab){tab.dataset.density=billDensity;tab.dataset.summary=billSummaryMode;}
  paidGroupOpen=false;paidGroupOverride=null;
  if(persist){setUiPreference("bill-density",billDensity);setUiPreference("bill-summary",billSummaryMode);setUiPreference("bill-paid",billPaidMode);}
}
function showDeviceViewPrefs(){
  const panel=createWorkspacePanel("清單顯示設定","這些偏好只儲存在本裝置，不影響其他手機或電腦。");
  const grid=document.createElement("div");grid.className="v56-fields";panel.body.append(grid);
  const density=viewField(grid,"清單密度","density",[["comfortable","舒適"],["compact","精簡"]],billDensity);
  const summary=viewField(grid,"本月統計摘要","summary",[["show","顯示"],["hide","隱藏"]],billSummaryMode);
  const paid=viewField(grid,"已繳分組","paid",[["collapse","預設收合"],["expand","預設展開"]],billPaidMode);
  const layout=viewField(grid,"桌機顯示方式","layout",[["list","清單"],["cards","卡片"]],billLayout);
  panel.button("取消","secondary-btn",panel.finish);
  panel.button("套用","primary-btn",()=>{applyDeviceViewPrefs({density:density.value,summary:summary.value,paid:paid.value});setBillLayout(layout.value);panel.finish();renderCards();showAppToast("已更新本裝置的顯示偏好。","success");});
  panel.show();
}
async function exportFilteredBillCSV(){
  const filtered=getFilteredCards();
  if(!filtered.length){showAppToast("目前沒有符合條件的帳單。","warning");return;}
  if(!await showAppConfirm("匯出目前符合篩選條件的 "+filtered.length+" 筆帳單（包含已收合的分組）。檔案含帳單名稱及金額，請妥善保存。備註、繳費帳號與密碼備忘不會匯出。",{title:"匯出帳單清單 CSV",confirmText:"下載 CSV",type:"info"}))return;
  const rows=[["帳單名稱","類型","截止日","金額（元）","金額狀態","繳費狀態","繳費方式","帳單模式","支出計算"]];
  for(const card of filtered)rows.push([getDisplayName(card),getBillTypeText(card.billType),card.dueDate,isAmountPending(card)?"":card.amount,isAmountPending(card)?"待補":"已確認",card.cycleCompleted?"已結束":card.isPaid?"已繳":"未繳",getPaymentMethodText(card),getBillingModeText(card),card.trackingOnly?"僅追蹤":"計入支出"]);
  const csv="\ufeff"+rows.map(row=>row.map(V56.csvCell).join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const link=document.createElement("a");link.href=url;link.download="繳費管理-帳單清單-"+toDateInputValue(new Date())+".csv";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  showAppToast("已匯出 "+filtered.length+" 筆帳單。","success");
}

function getDisplayName(card) {
  return card.cardName ? `${card.bankName} ${card.cardName}` : card.bankName;
}

function getPaymentActionLabel(card) {
  if (card.trackingOnly) return "確認本期已列入卡帳";
  return card.billingMode !== "manual" && hasNextPlannedCycle(card) ? "已繳並建立下期" : "標記已繳";
}

function getMobileBillSummary(card, status) {
  const rent = card.billType === "rent";
  const amount = rent ? `<strong>${isAmountPending(card) && !card.isPaid ? "待輸入" : formatMoney(card.amount)}</strong>` : getBillListAmountHtml(card);
  return `<div class="mobile-bill-summary">
    <label class="mobile-bill-select"><input type="checkbox" data-bill-select="${escapeHtml(card.id)}" ${selectedBillIds.has(card.id) ? "checked" : ""} aria-label="選取 ${escapeHtml(getDisplayName(card))}"></label>
    <button type="button" class="mobile-bill-name" data-action="detail" data-id="${escapeHtml(card.id)}" title="${escapeHtml(getDisplayName(card))}">${escapeHtml(getDisplayName(card))}</button>
    <div class="mobile-bill-amount">${amount}${card.trackingOnly ? '<small>僅追蹤</small>' : ''}</div>
    <span class="mobile-bill-date">${getDueDateLabel(card)} ${escapeHtml(card.dueDate)}</span>
    <span class="badge ${status.type}">${status.text}</span>
  </div>${rent ? `<div class="mobile-rent-extras" aria-label="房租水電金額，點選修改">${getRentQuickEditButton(card,"water",getRentPartAmount(card,"water"))}${getRentQuickEditButton(card,"electric",getRentPartAmount(card,"electric"))}<button type="button" class="small-btn" data-action="detail" data-id="${escapeHtml(card.id)}">明細</button></div>` : ''}`;
}

function renderCards() {
  window.PaymentUI?.scheduleRefresh();
  updateBillFilterChips();
  const filteredCards = getFilteredCards();
  cardList.innerHTML = "";
  const visibleIds=new Set(getSelectableBills(filteredCards).map(card=>card.id));
  selectedBillIds=new Set([...selectedBillIds].filter(id=>visibleIds.has(id)));
  cardList.dataset.layout=billLayout;
  updateFilterStatus(filteredCards);
  if (emptyState) {
    emptyState.querySelector("h3").textContent=cards.length?"沒有符合條件的帳單":"目前沒有帳單";
    emptyState.querySelector("p").textContent=cards.length?"請調整搜尋或篩選條件。":"新增第一筆帳單即可開始管理。";
  }
  emptyState.classList.toggle("hidden", filteredCards.length > 0);
  updateBillBulkToolbar(filteredCards);

  renderSavedBillViews();
  const groups=new Map(), cfg=currentBillConfig(), mode=effectiveGroup(cfg), today=new Date();
  const counts=new Map();
  if(mode!=="none")for(const card of filteredCards){const d=billGroupDescriptor(card,mode,today);counts.set(d.key,(counts.get(d.key)||0)+1);}
  const groupHost=card=>{
    if(mode==="none")return cardList;
    const d=billGroupDescriptor(card,mode,today);if(groups.has(d.key))return groups.get(d.key);
    const group=document.createElement(d.paid?"details":"section");
    group.className="v55-bill-group"+(mode==="priority"?" group-"+d.key:"")+(d.paid?" v56-paid-group group-5":"");
    const head=document.createElement(d.paid?"summary":"h3");head.className="v55-group-heading";
    head.textContent=d.label+" · "+counts.get(d.key)+" 筆";
    const rows=document.createElement("div");rows.className="v55-group-rows";group.append(head,rows);cardList.append(group);groups.set(d.key,rows);
    if(d.paid){
      group.open=!!shouldOpenPaidGroup();
      head.addEventListener("click",()=>requestAnimationFrame(()=>{
        paidGroupOpen=group.open;paidGroupOverride=group.open;
        if(!group.open){for(const item of filteredCards)if(isPaidCollapsibleGroup(item,cfg))selectedBillIds.delete(item.id);rows.querySelectorAll("[data-bill-select]").forEach(input=>input.checked=false);}
        updateBillBulkToolbar(filteredCards);
      }));
    }
    return rows;
  };
  filteredCards.forEach(card => {
    const status = getStatus(card);
    const googleSync = getGoogleSyncState(card);
    const article = document.createElement("article");
    const dueTone = getDueTone(card);
    const normalizedType = normalizeBillType(card.billType);
    article.className = `bill-card bill-card-compact bill-type-${normalizedType} ${card.isPaid ? "paid" : ""} due-${dueTone}`;
    article.dataset.cardId = card.id;
    article.innerHTML = `
      ${getMobileBillSummary(card, status)}
      <div class="desktop-bill-summary">
      <div class="bill-top compact-top">
        <label class="bill-select-row" title="選取此帳單">
          <input type="checkbox" data-bill-select="${escapeHtml(card.id)}" ${selectedBillIds.has(card.id) ? "checked" : ""} />
          <span class="visually-hidden">選取 ${escapeHtml(getDisplayName(card))}</span>
        </label>
        <div class="bill-title-wrap">
          <h3 class="bill-name"><button type="button" class="desktop-bill-name" data-action="detail" data-id="${escapeHtml(card.id)}">${escapeHtml(getDisplayName(card))}</button></h3>
          <div class="bill-bank compact-subline"><span class="bill-type-pill type-${normalizedType}">${getBillTypeText(card.billType)}</span>${card.cardName ? `<span class="bill-bank-text">｜${escapeHtml(card.bankName)}</span>` : ""}</div>
        </div>
        <span class="badge ${status.type}">${status.text}</span>
      </div>
      ${getPlanText(card) ? `<p class="plan-progress">${escapeHtml(getPlanText(card))}</p>` : ""}
      <div class="compact-bill-summary">
        <div>
          <span>${getDueDateLabel(card)}</span>
          <strong>${card.dueDate}</strong>
        </div>
        <div>
          <span>${card.trackingOnly ? "追蹤金額（不計支出）" : "應繳"}</span>
          ${getBillListAmountHtml(card)}
        </div>
      </div>
      </div>
      <div class="bill-primary-actions">
        ${card.isPaid ? "" : `<button type="button" class="small-btn pay" data-action="next-cycle" data-id="${escapeHtml(card.id)}">${getPaymentActionLabel(card)}</button>`}
        <button type="button" class="small-btn calendar-action" data-action="google-calendar" data-id="${escapeHtml(card.id)}">${escapeHtml(googleSync.buttonText)}</button>
      </div>
      <details class="bill-more-details"><summary>詳情與更多操作</summary>
        ${card.billType === "rent" ? `<div class="mobile-rent-extras">${getRentQuickEditButton(card,"base",getRentPartAmount(card,"base"))}</div>` : ""}
        ${getPlanText(card) ? `<p class="mobile-plan-progress">${escapeHtml(getPlanText(card))}</p>` : ""}
        <p class="compact-hint">${escapeHtml(getPaymentMethodText(card))} · ${escapeHtml(getAmountModeText(card))} · ${escapeHtml(getRecurrenceText(card))}</p>
        ${card.note ? `<p class="compact-hint">${escapeHtml(card.note)}</p>` : ""}
        ${card.googleCalendarEventId ? `<p class="compact-hint">${escapeHtml(googleSync.text)}</p>` : ""}
        <div class="bill-secondary-actions">
          <button type="button" class="small-btn" data-action="detail" data-id="${escapeHtml(card.id)}">查看詳情</button>
          <button type="button" class="small-btn" data-action="edit" data-id="${escapeHtml(card.id)}">編輯</button>
          <button type="button" class="small-btn" data-action="duplicate" data-id="${escapeHtml(card.id)}">複製帳單</button>
          ${!card.isPaid&&!card.cycleCompleted&&normalizedType!=="rent"?`<button type="button" class="small-btn" data-action="quick-amount" data-id="${escapeHtml(card.id)}">修改金額</button>`:""}
          <button type="button" class="small-btn delete" data-action="delete" data-id="${escapeHtml(card.id)}">刪除</button>
        </div>
      </details>
    `;
    groupHost(card).appendChild(article);
  });
}

function buildBillDetailRows(card, googleSync) {
  const rows = [
    ["帳單類型", getBillTypeText(card.billType)],
    ["單位 / 銀行 / 公司", card.bankName || "未填"],
    ["帳單名稱", card.cardName || "未填"]
  ];

  if (card.trackingOnly) rows.push(["統計方式", "僅追蹤，已含在信用卡帳單，不計支出"]);
  if (getPlanText(card)) rows.push(["結束管理", getPlanText(card)]);
  if (card.coverageStartDate || card.coverageEndDate) rows.push(["保障期間（備查）", `${card.coverageStartDate || "未填"} ～ ${card.coverageEndDate || "未填"}`]);
  if (card.leaseEndDate) rows.push(["租約到期日（備查）", card.leaseEndDate]);
  if (isMonthlyPaymentType(card.billType)) {
    rows.push(["每月付款日", `每月 ${getMonthlyPaymentDay(card)} 號`]);
    rows.push(["本期付款日", card.dueDate]);
  } else if (isCreditCardBillType(card.billType)) {
    rows.push(["帳單日", card.statementDate]);
    rows.push(["繳費截止日", card.dueDate]);
  } else {
    rows.push(["繳費截止日", card.dueDate]);
  }

  rows.push(
    ["應繳金額", isAmountPending(card) ? "待輸入" : formatMoney(card.amount)],
    ["金額模式", getAmountModeText(card)]
  );
  if (normalizeBillType(card.billType) === "rent") {
    rows.push(["房租明細", getRentBreakdownText(card)]);
  }
  if (isCreditCardBillType(card.billType)) {
    rows.push(["最低應繳金額", Number(card.minimumAmount || 0) === 0 ? "未設定" : formatMoney(card.minimumAmount)]);
  }
  rows.push(
    ["繳費方式", getPaymentMethodText(card)],
    ["帳單模式", getBillingModeText(card)],
    ["重複週期", getRecurrenceText(card)],
    ["提醒分級", "7 天內重要、3 天內緊急、今天/逾期紅色警告"],
    ["提前提醒", `提前 ${Number(card.remindDays || 0)} 天`],
    ["繳費帳戶備註", card.paymentAccount || "未填"],
    ["備註", card.note || "未填"],
    ["Google 日曆", googleSync.text]
  );

  if (card.lastPaidSummary) {
    rows.push(["上期已繳", `${card.lastPaidSummary.dueDate}，${formatMoney(card.lastPaidSummary.amount)}`]);
  }

  return rows;
}

function safeCalendarLink(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" && ["calendar.google.com", "www.google.com"].includes(url.hostname) ? url.href : "";
  } catch { return ""; }
}

function showBillDetail(card) {
  const googleSync = getGoogleSyncState(card);
  const { backdrop, dialog } = createDialogElements();
  const rows = buildBillDetailRows(card, googleSync)
    .map(([label, value]) => `
      <div class="bill-detail-row">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>
    `)
    .join("");

  dialog.classList.add("dialog-info", "bill-detail-dialog");
  dialog.innerHTML = `
    <div class="app-dialog-icon" aria-hidden="true">i</div>
    <div class="app-dialog-content">
      <h3 id="appDialogTitle">${escapeHtml(getDisplayName(card))}</h3>
      <div id="appDialogMessage" class="app-dialog-message bill-detail-content">
        <div class="bill-detail-status"><span class="badge ${getStatus(card).type}">${getStatus(card).text}</span></div>
        <div class="bill-detail-grid">${rows}</div>
        ${safeCalendarLink(card.googleCalendarEventHtmlLink) ? `<a class="bill-detail-link" href="${escapeHtml(safeCalendarLink(card.googleCalendarEventHtmlLink))}" target="_blank" rel="noopener noreferrer">開啟 Google 日曆</a>` : ""}
      </div>
      <div class="app-dialog-actions">
        <button type="button" class="secondary-btn" data-dialog-action="close">關閉</button>
        <button type="button" class="secondary-btn" data-dialog-action="duplicate">複製</button>
        <button type="button" class="primary-btn" data-dialog-action="edit">編輯</button>
      </div>
    </div>
  `;

  const closeButton = dialog.querySelector('[data-dialog-action="close"]');
  let onKeydown;
  const finish = () => {
    if (onKeydown) document.removeEventListener("keydown", onKeydown);
    closeDialog(backdrop);
  };
  closeButton?.addEventListener("click", finish);
  dialog.querySelector('[data-dialog-action="duplicate"]')?.addEventListener("click",()=>{finish();void startDuplicateBill(card);});
  dialog.querySelector('[data-dialog-action="edit"]')?.addEventListener("click",()=>{finish();void editBill(card);});
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) finish();
  });
  onKeydown = event => {
    if (event.defaultPrevented || (window.PaymentUI && !window.PaymentUI.isTopModal(backdrop))) return;
    if (event.key === "Escape" || (event.key === "Enter" && !event.target?.closest?.("button,a"))) {
      event.preventDefault(); finish();
    }
  };
  document.addEventListener("keydown", onKeydown);
  requestAnimationFrame(() => {
    backdrop.classList.add("show");
    closeButton?.focus();
  });
}

function getMonthKeyFromDate(date) {
  const value = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(value.getTime())) return "";
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}`;
}

function normalizeHistoryMonthKey(value) {
  return /^\d{4}-\d{2}$/.test(String(value || "")) ? String(value) : getMonthKeyFromDate(new Date());
}

function getHistoryMonthKey(item) {
  const periodDate = getHistoryPeriodDate(item);
  return isValidDateString(periodDate) ? periodDate.slice(0, 7) : "";
}

function shiftMonthKey(monthKey, offset) {
  const normalized = normalizeHistoryMonthKey(monthKey);
  const [year, month] = normalized.split("-").map(Number);
  return getMonthKeyFromDate(new Date(year, month - 1 + Number(offset || 0), 1));
}

function formatHistoryMonthLabel(monthKey) {
  const normalized = normalizeHistoryMonthKey(monthKey);
  const [year, month] = normalized.split("-").map(Number);
  return `${year} 年 ${month} 月`;
}

function getHistoryForMonth(monthKey) {
  const normalized = normalizeHistoryMonthKey(monthKey);
  return history
    .filter(item => getHistoryMonthKey(item) === normalized)
    .sort((a, b) => new Date(b.paidAt || 0) - new Date(a.paidAt || 0));
}

function getAccountingAmount(item) {
  return item.trackingOnly ? 0 : Number(item.amount || 0);
}

function sumHistoryAmount(items) {
  return items.reduce((sum, item) => sum + getAccountingAmount(item), 0);
}

function renderHistoryCategoryAnalysis(monthHistory) {
  monthHistory = monthHistory.filter(item => !item.trackingOnly);
  if (!historyCategoryList) return;
  historyCategoryList.innerHTML = "";

  if (monthHistory.length === 0) {
    historyCategoryList.innerHTML = `<div class="empty-state mini"><p>這個月份還沒有類別支出資料。</p></div>`;
    return;
  }

  const grouped = new Map();
  monthHistory.forEach(item => {
    const type = normalizeBillType(item.billType);
    const existing = grouped.get(type) || { type, total: 0, count: 0 };
    existing.total += Number(item.amount || 0);
    existing.count += 1;
    grouped.set(type, existing);
  });

  const monthTotal = sumHistoryAmount(monthHistory);
  [...grouped.values()]
    .sort((a, b) => b.total - a.total)
    .forEach(group => {
      const percent = monthTotal > 0 ? (group.total / monthTotal) * 100 : 0;
      const row = document.createElement("div");
      row.className = "history-category-row";
      row.innerHTML = `
        <div class="history-category-meta">
          <div>
            <strong>${escapeHtml(getBillTypeText(group.type))}</strong>
            <span>${group.count} 筆</span>
          </div>
          <div class="history-category-amount">
            <b>${formatMoney(group.total)}</b>
            <span>${percent.toFixed(percent >= 10 ? 0 : 1)}%</span>
          </div>
        </div>
        <div class="history-progress" role="progressbar" aria-label="${escapeHtml(getBillTypeText(group.type))}支出占比" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent.toFixed(1)}">
          <span style="width: ${Math.min(100, Math.max(0, percent)).toFixed(1)}%"></span>
        </div>
      `;
      historyCategoryList.appendChild(row);
    });
}

function renderHistoryTrend() {
  if (!historyTrendList) return;
  historyTrendList.innerHTML = "";
  const months = [];
  for (let offset = -5; offset <= 0; offset += 1) {
    const key = shiftMonthKey(selectedHistoryMonth, offset);
    const items = getHistoryForMonth(key);
    months.push({ key, total: sumHistoryAmount(items), count: items.length });
  }
  const maxTotal = Math.max(0, ...months.map(item => item.total));

  months.forEach(item => {
    const [year, month] = item.key.split("-");
    const percent = maxTotal > 0 ? (item.total / maxTotal) * 100 : 0;
    const row = document.createElement("div");
    row.className = `history-trend-row${item.key === selectedHistoryMonth ? " active" : ""}`;
    row.innerHTML = `
      <span class="history-trend-month">${String(year).slice(-2)}/${Number(month)}</span>
      <div class="history-trend-track" title="${escapeHtml(`${year}/${month}｜${formatMoney(item.total)}｜${item.count} 筆`)}">
        <span style="width: ${Math.min(100, Math.max(0, percent)).toFixed(1)}%"></span>
      </div>
      <strong>${formatMoney(item.total)}</strong>
    `;
    historyTrendList.appendChild(row);
  });
}

function renderHistory() {
  window.PaymentUI?.scheduleRefresh();
  selectedHistoryMonth = normalizeHistoryMonthKey(selectedHistoryMonth);
  if (historyMonthInput && historyMonthInput.value !== selectedHistoryMonth) {
    historyMonthInput.value = selectedHistoryMonth;
  }

  const monthHistory = getHistoryForMonth(selectedHistoryMonth);
  const monthTotal = sumHistoryAmount(monthHistory);
  const previousMonthKey = shiftMonthKey(selectedHistoryMonth, -1);
  const previousMonthHistory = getHistoryForMonth(previousMonthKey);
  const previousTotal = sumHistoryAmount(previousMonthHistory);
  const accountingCount = monthHistory.filter(item => !item.trackingOnly).length;
  const average = accountingCount ? monthTotal / accountingCount : 0;
  const monthLabel = formatHistoryMonthLabel(selectedHistoryMonth);

  const monthPaidTotal = document.querySelector("#monthPaidTotal");
  const historyCount = document.querySelector("#historyCount");
  if (monthPaidTotal) monthPaidTotal.textContent = formatMoney(monthTotal);
  if (historyCount) historyCount.textContent = history.length;
  if (historyAverage) historyAverage.textContent = formatMoney(average);
  if (historyMonthTotalLabel) historyMonthTotalLabel.textContent = `${monthLabel}已繳`;
  if (historyMonthTotalHint) historyMonthTotalHint.textContent = `${monthHistory.length} 筆紀錄`;
  if (historyDetailTitle) historyDetailTitle.textContent = `${monthLabel}繳費明細`;
  if (historyDetailSubtitle) historyDetailSubtitle.textContent = `${monthHistory.length} 筆紀錄｜合計 ${formatMoney(monthTotal)}`;
  if (historyCategorySubtitle) historyCategorySubtitle.textContent = `查看 ${monthLabel}各帳單類型的金額與占比。`;

  if (historyMonthChange && historyMonthChangeHint) {
    const difference = monthTotal - previousTotal;
    if (previousTotal === 0 && monthTotal === 0) {
      historyMonthChange.textContent = "—";
    } else if (previousTotal === 0) {
      historyMonthChange.textContent = `+${formatMoney(monthTotal)}`;
    } else {
      const percentage = (difference / previousTotal) * 100;
      historyMonthChange.textContent = `${difference > 0 ? "+" : difference < 0 ? "−" : ""}${Math.abs(percentage).toFixed(0)}%`;
    }
    historyMonthChange.classList.toggle("increase", difference > 0);
    historyMonthChange.classList.toggle("decrease", difference < 0);
    historyMonthChangeHint.textContent = `${formatHistoryMonthLabel(previousMonthKey)} ${formatMoney(previousTotal)}`;
  }

  renderHistoryCategoryAnalysis(monthHistory);
  renderHistoryTrend();

  historyList.innerHTML = "";
  if (toggleHistoryBtn) {
    toggleHistoryBtn.classList.toggle("hidden", monthHistory.length <= 12);
  }

  if (monthHistory.length === 0) {
    historyList.innerHTML = `<div class="empty-state mini"><p>${escapeHtml(monthLabel)}還沒有繳費紀錄。可切換其他月份查看。</p></div>`;
    return;
  }

  const visibleHistory = isHistoryExpanded ? monthHistory : monthHistory.slice(0, 12);

  visibleHistory.forEach(item => {
    const row = document.createElement("div");
    row.className = "history-row";
    row.innerHTML = `
      <div>
        <strong>${escapeHtml(getDisplayName(item))}</strong>
        <span>${escapeHtml(getBillTypeText(item.billType))}｜歸屬 ${escapeHtml(formatDate(getHistoryPeriodDate(item)))}｜${formatPaidDate(item.paidAt)} 已繳</span>
      </div>
      <b>${formatMoney(item.amount)}${item.trackingOnly ? "<small>僅追蹤・不計支出</small>" : ""}</b>
      <div class="history-actions">
        <button type="button" class="small-btn" data-history-edit="${escapeHtml(item.id)}">修正紀錄</button>
        <button type="button" class="small-btn" data-history-undo="${escapeHtml(item.id)}" ${canUndoPayment(item) ? "" : "disabled"}>撤銷繳費</button>
        <small>${item.correctedAt ? "已修正 · " : ""}${canUndoPayment(item) ? "可還原繳費前帳單" : item.beforePayment ? "僅能撤銷該帳單最新一筆；帳單須仍存在" : "舊紀錄無還原快照，可修正紀錄"}</small>
      </div>
    `;
    historyList.appendChild(row);
  });

  if (toggleHistoryBtn) {
    const hasMoreHistory = monthHistory.length > 12;
    toggleHistoryBtn.classList.toggle("hidden", !hasMoreHistory);
    toggleHistoryBtn.textContent = isHistoryExpanded ? "收合紀錄" : `查看全部（共 ${monthHistory.length} 筆）`;
  }
}

function usesExplicitCycleDate() {
  if (isMonthlyPaymentType(fields.billType?.value) && (fields.planType?.value === "installment" || fields.billingMode?.value === "manual")) return true;
  return isMonthlyPaymentType(fields.billType?.value) && fields.billingMode?.value !== "manual" &&
    getRecurrenceMonths({recurrenceInterval:fields.recurrenceInterval?.value, customCycleMonths:fields.customCycleMonths?.value}) > 1;
}

function updatePlanFields() {
  const type = fields.planType?.value || "none";
  document.querySelectorAll("[data-type-fields]").forEach(element => {
    element.hidden = element.dataset.typeFields !== fields.billType.value;
    element.querySelectorAll("input,select,textarea").forEach(control => { control.disabled = element.hidden; });
  });
  document.querySelectorAll("[data-plan-fields]").forEach(element => {
    element.hidden = element.dataset.planFields !== type;
    element.querySelectorAll("input,select,textarea").forEach(control => { control.disabled = element.hidden; });
  });
  if (fields.currentPeriod) fields.currentPeriod.required = type === "installment";
  if (fields.totalPeriods) fields.totalPeriods.required = type === "installment";
  if (fields.subscriptionEndDate) fields.subscriptionEndDate.required = type === "subscription";
}

function nextPlannedDates(card) {
  const raw = addMonthsToDate(card.dueCycleDate || card.dueDate, getRecurrenceMonths(card),
    isMonthlyPaymentType(card.billType) ? getMonthlyPaymentDay(card) : normalizeAnchorDay(card.dueDay, card.dueDate));
  return { raw, due: isCreditCardBillType(card.billType) ? moveWeekendToNextBusinessDay(raw) : raw };
}

function hasNextPlannedCycle(card) {
  if (card.planType === "installment" && card.currentPeriod >= card.totalPeriods) return false;
  if (card.planType === "subscription" && card.subscriptionEndDate && nextPlannedDates(card).due > card.subscriptionEndDate) return false;
  return true;
}

function getPlanText(card) {
  if (card.planType === "installment") {
    const remaining = Math.max(0, card.totalPeriods - card.currentPeriod + (card.isPaid ? 0 : 1));
    return `第 ${card.currentPeriod} / ${card.totalPeriods} 期 · 尚餘 ${remaining} 期未繳${card.cycleCompleted ? " · 已結束" : ""}`;
  }
  if (card.planType === "subscription" && card.subscriptionEndDate) return `到期日 ${formatDate(card.subscriptionEndDate)} · 到期停止續建${card.cycleCompleted ? " · 本期已繳結束" : ""}`;
  return "";
}

function getRenewalReminders(now = new Date()) {
  const today = dateOnly(now);
  return cards.filter(card => card.planType === "subscription" && card.subscriptionEndDate)
    .map(card => ({card, days: Math.round((parseDateInput(card.subscriptionEndDate) - today) / 86400000)}))
    .filter(item => item.days <= item.card.renewalRemindDays)
    .sort((a,b) => a.days - b.days);
}

function getInstallmentCards() {
  return cards.filter(card => card.planType === "installment" || ["loan", "shopping-installment"].includes(card.billType))
    .sort((a,b) => Number(a.cycleCompleted) - Number(b.cycleCompleted) || a.dueDate.localeCompare(b.dueDate));
}

function renderRenewalReminders() {
  const progress = document.querySelector("#installmentProgress");
  if (progress) {
    const installments = getInstallmentCards();
    progress.innerHTML = installments.length ? installments.map(card => `<div class="pending-amount-row"><div><strong>${escapeHtml(getDisplayName(card))}</strong><span>${escapeHtml(getPlanText(card) || "尚未設定總期數，請編輯補登")}${card.trackingOnly ? " · 僅追蹤、不計支出" : ""}</span></div><button type="button" class="small-btn" data-plan-edit="${escapeHtml(card.id)}">編輯期數</button></div>`).join("") : '<p class="section-desc">目前沒有貸款或分期。</p>';
  }
  const host = document.querySelector("#renewalReminders");
  if (!host) return;
  const items = getRenewalReminders();
  host.innerHTML = items.length ? items.map(({card,days}) => `<div class="pending-amount-row"><div><strong>${escapeHtml(getDisplayName(card))}</strong><span>${escapeHtml(formatDate(card.subscriptionEndDate))} 到期 · ${days < 0 ? `已到期 ${-days} 天` : days === 0 ? "今天到期" : `剩 ${days} 天`}</span></div><button type="button" class="small-btn" data-plan-edit="${escapeHtml(card.id)}">確認／編輯續約</button></div>`).join("") : '<p class="section-desc">目前沒有需要確認續約的訂閱。</p>';
}

function forecastExpenses(baseDate = new Date(), sourceCards = cards) {
  const first = new Date(baseDate.getFullYear(), baseDate.getMonth() + 1, 1);
  const end = toDateInputValue(new Date(first.getFullYear(), first.getMonth() + 3, 1));
  const start = toDateInputValue(first);
  const months = Array.from({length:3}, (_,i) => ({key: getMonthKeyFromDate(new Date(first.getFullYear(), first.getMonth()+i,1)), known:0, pending:0, items:[]}));
  for (const original of sourceCards) {
    if (original.isPaid || original.cycleCompleted || original.trackingOnly) continue;
    const card = {...original};
    let future = false;
    for (let step=0; step<2400 && card.dueDate < end; step++) {
      if (card.planType === "subscription" && card.subscriptionEndDate && card.dueDate > card.subscriptionEndDate) break;
      if (card.planType === "installment" && card.currentPeriod > card.totalPeriods) break;
      if (card.dueDate >= start) {
        const month = months.find(month => month.key === card.dueDate.slice(0,7));
        if (month) {
          const rent = card.billType === "rent";
          const unknown = future ? (!shouldCarryAmount(card) || isAmountPending(original)) : isAmountPending(card);
          const amount = unknown ? 0 : future && rent ? getRentExtraAmounts(original).base : Number(original.amount || 0);
          const extrasPending = future && rent;
          month.known += amount;
          if (unknown || extrasPending) month.pending++;
          month.items.push({id:card.id, name:getDisplayName(card), date:card.dueDate, amount, unknown, extrasPending, type:card.billType,
            period:card.planType === "installment" ? `${card.currentPeriod}/${card.totalPeriods} 期` : ""});
        }
      }
      if (card.billingMode === "manual" || !hasNextPlannedCycle(card)) break;
      const next = nextPlannedDates(card);
      if (next.due <= card.dueDate) break;
      card.dueCycleDate = next.raw; card.dueDate = next.due;
      if (card.planType === "installment") card.currentPeriod++;
      future = true;
    }
  }
  months.forEach(month => month.items.sort((a,b)=>a.date.localeCompare(b.date)));
  return months;
}

function renderFutureExpenses() {
  const host = document.querySelector("#futureExpenseList");
  if (!host) return;
  host.innerHTML = forecastExpenses().map(month => `<details class="forecast-month" open><summary><strong>${escapeHtml(formatHistoryMonthLabel(month.key))}</strong><b>${formatMoney(month.known)}</b><span>${month.items.length} 筆${month.pending ? ` · ${month.pending} 筆含待確認金額` : ""}</span></summary>${month.items.length ? month.items.map(item=>`<div class="forecast-row"><div><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.date)} · ${escapeHtml(getBillTypeText(item.type))} ${escapeHtml(item.period)}</span></div><b>${item.unknown ? "待確認" : formatMoney(item.amount)}${item.extrasPending ? '<small>另有水電待確認</small>' : ''}</b></div>`).join('') : '<p class="section-desc">目前沒有預排項目。</p>'}</details>`).join("");
}

let backupVersionsRenderId = 0;
let versionActionBusy = false;
async function renderBackupVersions() {
  const host = document.querySelector("#localVersionList");
  if (!host) return;
  const request = ++backupVersionsRenderId;
  try {
    const values = await idbGet(SNAPSHOT_ID);
    if (request !== backupVersionsRenderId) return;
    const versions = Array.isArray(values) ? values : [];
    host.innerHTML = versions.length ? versions.map(version=>`<div class="pending-amount-row"><div><strong>${escapeHtml(formatDateTime(version.createdAt))} · ${escapeHtml(version.reason)}</strong><span>${version.data.cards?.length || 0} 筆帳單 · ${version.data.history?.length || 0} 筆繳費紀錄</span></div><button type="button" class="small-btn" data-restore-version="${escapeHtml(version.id)}">還原此版本</button></div>`).join('') : '<p class="section-desc">尚無備份版本。可立即建立一份；後續資料變更前也會自動保留。</p>';
  } catch {
    if (request === backupVersionsRenderId) host.textContent = "無法讀取本機備份版本，請確認儲存權限。";
  }
}

async function storeManualVersion() {
  const db = await openAppDatabase();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(DB_STORE,"readwrite"); const store=tx.objectStore(DB_STORE);
    const stateRequest=store.get(storageId(MAIN_STATE_ID));
    stateRequest.onsuccess=()=>{
      const state=window.PaymentCloud?.confirmedState() || stateRequest.result?.value;
      if (!state) { tx.abort(); return; }
      const versionsRequest=store.get(storageId(SNAPSHOT_ID));
      versionsRequest.onsuccess=()=>{
        const previous=Array.isArray(versionsRequest.result?.value)?versionsRequest.result.value:[];
        store.put({id:storageId(SNAPSHOT_ID),value:[makeSnapshot(state,"手動建立"),...previous].slice(0,MAX_SNAPSHOTS)});
      };
    };
    tx.oncomplete=()=>resolve(true);
    tx.onerror=()=>reject(tx.error || new Error("無法建立版本"));
    tx.onabort=()=>reject(tx.error || new Error("目前尚無已儲存的資料，請先新增帳單。"));
  });
}

async function createLocalVersion() {
  if (versionActionBusy) return;
  versionActionBusy=true;
  try {
    await saveState.lastSavePromise;
    const operation = saveState.lastSavePromise.then(()=>storeManualVersion());
    saveState.lastSavePromise=operation.catch(()=>false);
    await operation; await renderBackupVersions();
    showAppToast("已建立本機備份版本。","success");
  } catch(error) { await showAppAlert(error.message,{title:"備份未完成",type:"danger"}); }
  finally {versionActionBusy=false;}
}

async function restoreLocalVersion(id) {
  if (versionActionBusy) return false;
  versionActionBusy=true;
  try {
    await saveState.lastSavePromise;
    const versions=await idbGet(SNAPSHOT_ID);
    const version=Array.isArray(versions)?versions.find(item=>item.id===id):null;
    if (!version) throw new Error("此版本已不存在，請重新選取。");
    const imported=readImportedState(version.data);
    if (!imported) throw new Error("版本資料格式不正確。");
    const confirmed=await showAppConfirm(`還原 ${formatDateTime(version.createdAt)} 的「${version.reason}」？\\n\\n將覆蓋目前 ${cards.length} 筆帳單與 ${history.length} 筆繳費紀錄，改為此版本的 ${imported.cards.length} 筆帳單與 ${imported.history.length} 筆紀錄。帳號密碼庫與設定也會還原，請使用該版本的主密碼。\\n目前資料會先保留為還原前快照。Google 日曆內容不會跟著回復，請另外核對。`,{title:"還原本機版本",type:"warning",confirmText:"建立快照並還原"});
    if (!confirmed) return false;
    await applyImportedState(imported,"本機版本還原前");
    showAppToast("已還原；還原前資料也已保留，可從版本清單找回。","success");
    return true;
  } catch(error) {await showAppAlert(error.message,{title:"無法還原",type:"danger"});return false;}
  finally {versionActionBusy=false;}
}

function isAmountPending(card) {
  return typeof card.amountPending === "boolean" ? card.amountPending : Number(card.amount || 0) === 0;
}

function renderPendingAmounts() {
  const container = document.querySelector("#pendingAmountList");
  if (!container) return;
  const list = cards.filter(card => !card.isPaid && isAmountPending(card))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  document.querySelector("#pendingAmountCount").textContent = list.length;
  container.innerHTML = list.length ? list.map(card => `
    <article class="pending-amount-row">
      <div><strong>${escapeHtml(getDisplayName(card))}</strong><span>${escapeHtml(getBillTypeText(card.billType))} · 截止 ${escapeHtml(formatDate(card.dueDate))}</span></div>
      <span class="pending-badge">待補金額</span>
      <button type="button" class="small-btn" data-home-amount-id="${escapeHtml(card.id)}">補登金額</button>
    </article>`).join("") : '<p class="section-desc">目前沒有待補金額的帳單。</p>';
}

let historyActionBusy = false;
function canUndoPayment(item) {
  const card = cards.find(card => card.id === item.sourceCardId);
  return Boolean(item.beforePayment && card && card.lastPaymentHistoryId === item.id);
}

async function undoPayment(id) {
  if (historyActionBusy) return false;
  historyActionBusy = true;
  try {
    const item = history.find(item => item.id === id);
    if (!item || !canUndoPayment(item)) return false;
    const confirmed = await showAppConfirm(
      `撤銷「${getDisplayName(item)}」這筆繳費？\n\n將恢復繳費前的期別、金額及設定，並移除此筆繳費紀錄。繳費後對目前帳單的修改也會被取代。\nGoogle 日曆不會自動回復：如曾新增或刪除提醒，請另行檢查日曆，再重新上傳正確期別。`,
      { title: "撤銷繳費", type: "warning", confirmText: "撤銷並還原" }
    );
    if (!confirmed || !canUndoPayment(item)) return false;
    const beforeCards = cards;
    const beforeHistory = history;
    const restored = normalizeCard(item.beforePayment);
    if (!restored || restored.id !== item.sourceCardId) return false;
    clearGoogleSyncFields(restored);
    cards = cards.map(card => card.id === item.sourceCardId ? restored : card);
    history = history.filter(record => record.id !== id);
    if (!await saveState()) { cards = beforeCards; history = beforeHistory; return false; }
    render();
    showAppToast("已撤銷繳費，恢復原本期別與金額。", "success");
    return true;
  } finally { historyActionBusy = false; }
}

async function updatePaymentHistory(id, values) {
  const item = history.find(item => item.id === id);
  if (!item) return false;
  const amount = Number(values.amount);
  if (!Number.isFinite(amount) || amount < 0 || !Number.isInteger(amount) || !isValidDateString(values.paidDate) || !isValidDateString(values.periodDate)) return false;
  const updated = { ...item, amount, paidAt: values.paidDate + "T12:00:00", periodDate: values.periodDate, correctedAt: new Date().toISOString() };
  if (item.billType === "rent") {
    const parts = [values.rentBaseAmount, values.rentWaterAmount, values.rentElectricAmount].map(Number);
    if (parts.some(value => !Number.isInteger(value) || value < 0) || parts.reduce((a, b) => a + b, 0) !== amount) return false;
    [updated.rentBaseAmount, updated.rentWaterAmount, updated.rentElectricAmount] = parts;
  }
  const previousHistory = history;
  history = history.map(record => record.id === id ? updated : record);
  if (!await saveState()) { history = previousHistory; return false; }
  return true;
}

async function editPaymentHistory(id) {
  if (historyActionBusy) return;
  const item = history.find(item => item.id === id);
  if (!item) return;
  historyActionBusy = true;
  const { backdrop, dialog } = createDialogElements();
  const rent = item.billType === "rent";
  dialog.classList.add("history-edit-dialog");
  dialog.innerHTML = `
    <h3 id="appDialogTitle">修正繳費紀錄</h3>
    <p>${escapeHtml(getDisplayName(item))}</p>
    <p id="appDialogMessage" class="section-desc">修正金額與日期會更新月份分析，不會改動目前帳單或繳費前的還原快照。</p>
    <form id="historyEditForm" class="history-edit-form">
      <label>實際繳費日<input name="paidDate" type="date" required value="${escapeHtml(toDateInputValue(new Date(item.paidAt)))}"></label>
      <label>歸屬日期<input name="periodDate" type="date" required value="${escapeHtml(getHistoryPeriodDate(item))}"></label>
      ${rent ? ['rentBaseAmount','rentWaterAmount','rentElectricAmount'].map((key,index)=>`<label>${['房租','水費','電費'][index]}<input name="${key}" type="number" min="0" step="1" required value="${Number(item[key] || 0)}"></label>`).join('') : ''}
      <label>已繳總額<input name="amount" type="number" min="0" step="1" required ${rent ? 'readonly' : ''} value="${Number(item.amount || 0)}"></label>
      <p data-history-error role="alert"></p>
      <div class="app-dialog-actions"><button type="button" class="secondary-btn" data-history-cancel>取消</button><button type="submit" class="primary-btn">儲存修正</button></div>
    </form>`;
  const editForm = dialog.querySelector("form");
  let saving = false;
  const finish = () => {
    if (saving) return;
    document.removeEventListener("keydown", onKey);
    closeDialog(backdrop); historyActionBusy = false;
  };
  const onKey = event => {
    if (event.defaultPrevented || (window.PaymentUI && !window.PaymentUI.isTopModal(backdrop))) return;
    if (event.key === "Escape") { event.preventDefault(); finish(); }
  };
  document.addEventListener("keydown", onKey);
  dialog.querySelector("[data-history-cancel]").addEventListener("click", finish);
  backdrop.addEventListener("click", event => { if (event.target === backdrop) finish(); });
  editForm.addEventListener("input", () => {
    if (rent) editForm.elements.amount.value = ['rentBaseAmount','rentWaterAmount','rentElectricAmount'].reduce((sum,key)=>sum + Number(editForm.elements[key].value || 0),0);
  });
  editForm.addEventListener("submit", async event => {
    event.preventDefault(); if (saving || !editForm.reportValidity()) return;
    const values = Object.fromEntries(new FormData(editForm));
    saving = true;
    const controls = [...editForm.elements]; controls.forEach(control => control.disabled = true);
    let saved = false;
    try { saved = await updatePaymentHistory(id, values); }
    finally { saving = false; controls.forEach(control => control.disabled = false); }
    if (!saved) { dialog.querySelector("[data-history-error]").textContent = "尚未儲存，請確認資料或儲存空間後重試。"; return; }
    finish(); render(); showAppToast("繳費紀錄已修正。", "success");
  });
  requestAnimationFrame(() => { backdrop.classList.add("show"); editForm.querySelector("input").focus(); });
}

function resetAccountForm() {
  accountFormDirty=false;
  if (!accountForm) return;
  accountForm.reset();
  accountFields.accountId.value = "";
  if (accountFields.password) accountFields.password.type = "password";
  if (toggleAccountPasswordInput) {
    toggleAccountPasswordInput.textContent = "顯示";
    toggleAccountPasswordInput.setAttribute("aria-pressed", "false");
  }
  resetAccountBtn?.classList.add("hidden");
}


function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      row.push(value);
      value = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(value);
      if (row.some(cell => String(cell).trim() !== "")) rows.push(row);
      row = [];
      value = "";
      continue;
    }

    value += char;
  }

  row.push(value);
  if (row.some(cell => String(cell).trim() !== "")) rows.push(row);
  return rows;
}

function normalizeCsvHeader(value) {
  return String(value || "")
    .trim()
    .replace(/^\uFEFF/, "")
    .toLowerCase()
    .replace(/[\s_\-]+/g, "");
}

function getCsvValue(record, candidates) {
  for (const key of candidates) {
    if (record[key] !== undefined) return String(record[key] || "").trim();
  }
  return "";
}

function normalizeImportedPasswordAccounts(csvText) {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map(normalizeCsvHeader);
  const imported = [];
  const now = new Date().toISOString();

  rows.slice(1).forEach(row => {
    const record = {};
    headers.forEach((header, index) => {
      record[header] = row[index] ?? "";
    });

    const service = getCsvValue(record, [
      "name", "service", "servicename", "title", "sitename", "網站名稱", "名稱"
    ]);
    const url = getCsvValue(record, ["url", "website", "origin", "loginurl", "網址", "網站"]);
    const username = getCsvValue(record, [
      "username", "user", "login", "email", "account", "帳號", "使用者名稱", "電子郵件"
    ]);
    const password = getCsvValue(record, ["password", "pass", "密碼"]);
    const note = getCsvValue(record, ["note", "notes", "memo", "備註"]);

    const fallbackService = service || (() => {
      try {
        return url ? new URL(url).hostname.replace(/^www\./, "") : "";
      } catch {
        return url || "";
      }
    })();

    const normalized = normalizeAccount({
      id: crypto.randomUUID(),
      service: fallbackService,
      username,
      password,
      url,
      note: note || "由瀏覽器密碼 CSV 匯入",
      createdAt: now,
      updatedAt: now
    });

    if (normalized) imported.push(normalized);
  });

  return imported;
}

function findDuplicateAccount(importedAccount) {
  const importedUrl = String(importedAccount.url || "").trim().toLowerCase();
  const importedService = String(importedAccount.service || "").trim().toLowerCase();
  const importedUsername = String(importedAccount.username || "").trim().toLowerCase();

  return accounts.find(existing => {
    const existingUrl = String(existing.url || "").trim().toLowerCase();
    const existingService = String(existing.service || "").trim().toLowerCase();
    const existingUsername = String(existing.username || "").trim().toLowerCase();
    return importedUsername
      && existingUsername === importedUsername
      && ((importedUrl && existingUrl === importedUrl) || existingService === importedService);
  });
}

function buildBrowserPasswordImportPreview(importedAccounts) {
  const duplicates = importedAccounts.filter(findDuplicateAccount).length;
  const withPasswords = importedAccounts.filter(account => account.password).length;
  const sample = importedAccounts.slice(0, 5).map((account, index) => {
    const urlText = account.url ? `｜${account.url}` : "";
    return `${index + 1}. ${account.service}｜${account.username}${urlText}`;
  });

  return [
    "即將把瀏覽器匯出的帳號密碼 CSV 匯入到帳號區，確認後會使用目前主密碼加密保存。",
    "",
    `可匯入資料：${importedAccounts.length} 筆`,
    `含密碼欄位：${withPasswords} 筆`,
    `疑似與現有帳號重複：${duplicates} 筆`,
    "",
    "預覽前 5 筆：",
    ...sample,
    "",
    "建議匯入後刪除原始 CSV 檔，因為瀏覽器匯出的 CSV 通常是明文密碼。"
  ].join("\n");
}

async function importBrowserPasswordCsv(file) {
  if (!accountVaultUnlocked) {
    await showAppAlert("請先解鎖帳號資料，再匯入帳號密碼。", { type: "warning", title: "帳號資料未解鎖" });
    return;
  }

  try {
    const text = await file.text();
    const importedAccounts = normalizeImportedPasswordAccounts(text);

    if (importedAccounts.length === 0) {
      await showAppAlert(
        "匯入失敗：沒有讀到可用的帳號資料。請確認 CSV 是否包含 name/url/username/password 欄位。",
        { type: "danger", title: "匯入失敗" }
      );
      return;
    }

    const choice = await showAppChoiceDialog({
      title: "匯入帳號密碼預覽",
      type: "warning",
      message: buildBrowserPasswordImportPreview(importedAccounts),
      choices: [
        { label: "略過重複並匯入", value: "skip-duplicates", variant: "primary" },
        { label: "全部匯入", value: "import-all" },
        { label: "取消", value: "cancel" }
      ]
    });

    if (choice === "cancel") return;

    const now = new Date().toISOString();
    let addedCount = 0;
    let skippedCount = 0;

    importedAccounts.forEach(importedAccount => {
      const duplicate = findDuplicateAccount(importedAccount);
      if (duplicate && choice === "skip-duplicates") {
        skippedCount += 1;
        return;
      }
      accounts.push({
        ...importedAccount,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now
      });
      addedCount += 1;
    });

    const saved = await saveEncryptedAccounts();
    if (!saved) return;
    renderAccounts();
    await showAppAlert(
      `匯入完成：新增 ${addedCount} 筆帳號資料${skippedCount ? `，略過 ${skippedCount} 筆疑似重複資料` : ""}。`,
      { type: "success", title: "匯入完成" }
    );
  } catch {
    await showAppAlert("匯入失敗：請確認選到的是 CSV 檔。", { type: "danger", title: "匯入失敗" });
  } finally {
    if (browserPasswordImportFile) browserPasswordImportFile.value = "";
  }
}


function getFilteredAccountsForSelection() {
  const keyword = accountSearchKeyword.trim().toLowerCase();
  return keyword
    ? accounts.filter(account => {
        const service = String(account.service || "").toLowerCase();
        const username = String(account.username || "").toLowerCase();
        return service.includes(keyword) || username.includes(keyword);
      })
    : accounts;
}

function updateAccountBulkToolbar(filteredAccounts = getFilteredAccountsForSelection()) {
  if (!accountBulkToolbar) return;
  const hasAccounts = accountVaultUnlocked && accounts.length > 0;
  accountBulkToolbar.classList.toggle("hidden", !hasAccounts || !accountSelectionMode);

  const visibleIds = filteredAccounts.map(account => account.id);
  const selectedVisibleCount = visibleIds.filter(id => selectedAccountIds.has(id)).length;
  const selectedTotal = selectedAccountIds.size;

  if (selectedAccountsCount) selectedAccountsCount.textContent = `已選 ${selectedTotal} 筆`;
  if (deleteSelectedAccountsBtn) deleteSelectedAccountsBtn.disabled = selectedTotal === 0;
  if (selectAllAccounts) {
    selectAllAccounts.checked = visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;
    selectAllAccounts.indeterminate = selectedVisibleCount > 0 && selectedVisibleCount < visibleIds.length;
    selectAllAccounts.disabled = visibleIds.length === 0;
  }
}

async function deleteSelectedAccounts() {
  if (!accountVaultUnlocked || selectedAccountIds.size === 0) return;
  const selectedCount = selectedAccountIds.size;
  const confirmed = await showAppConfirm(
    `確定要刪除已選的 ${selectedCount} 筆帳號備忘嗎？此動作無法復原。`,
    { title: "刪除多筆帳號", type: "danger", confirmText: "刪除已選" }
  );
  if (!confirmed) return;

  accounts = accounts.filter(account => !selectedAccountIds.has(account.id));
  selectedAccountIds.clear();
  const saved = await saveEncryptedAccounts();
  if (!saved) return;
  renderAccounts();
  showAppToast(`已刪除 ${selectedCount} 筆帳號資料。`, "success");
}

function renderAccounts() {
  if (!accountList || !accountEmptyState) return;
  accountList.innerHTML = "";
  updateAccountVaultUI();

  if (!accountVaultUnlocked) {
    selectedAccountIds.clear(); accountSelectionMode=false; accountList.classList.remove("selection-active");
    const selectionButton=document.querySelector("#accountSelectionMode");if(selectionButton){selectionButton.textContent="選取帳號";selectionButton.setAttribute("aria-pressed","false");}
    updateAccountBulkToolbar([]);
    accountEmptyState.classList.remove("hidden");
    accountEmptyState.innerHTML = `<p>帳號資料已鎖定，請先輸入主密碼解鎖。</p>`;
    return;
  }

  const keyword = accountSearchKeyword.trim().toLowerCase();
  const filteredAccounts = keyword
    ? accounts.filter(account => {
        const service = String(account.service || "").toLowerCase();
        const username = String(account.username || "").toLowerCase();
        return service.includes(keyword) || username.includes(keyword);
      })
    : accounts;

  selectedAccountIds = new Set([...selectedAccountIds].filter(id => filteredAccounts.some(account => account.id === id)));
  accountEmptyState.classList.toggle("hidden", filteredAccounts.length > 0);
  updateAccountBulkToolbar(filteredAccounts);
  if (accounts.length === 0) {
    accountEmptyState.innerHTML = `<p>還沒有帳號密碼備忘。</p>`;
  } else if (filteredAccounts.length === 0) {
    accountEmptyState.innerHTML = `<p>找不到符合「${escapeHtml(accountSearchKeyword.trim())}」的帳號資料。</p>`;
  }

  filteredAccounts.forEach(account => {
    const row = document.createElement("details");
    row.className = "account-card account-accordion";
    const safeUrl = account.url && /^https?:\/\//i.test(account.url) ? account.url : "";
    row.innerHTML = `
      <summary class="account-summary">
        <label class="account-select-row" title="選取此帳號">
          <input type="checkbox" data-account-select="${escapeHtml(account.id)}" ${selectedAccountIds.has(account.id) ? "checked" : ""} />
          <span class="visually-hidden">選取 ${escapeHtml(account.service)}</span>
        </label>
        <div>
          <h3>${escapeHtml(account.service)}</h3>
          <p>${escapeHtml(account.username)}</p>
        </div>
        <span class="account-more">點開查看</span>
      </summary>
      <div class="account-detail-body">
        <div class="account-actions">
          <button class="small-btn" data-account-action="copy-user" data-id="${escapeHtml(account.id)}">複製帳號</button>
          ${account.password ? `<button class="small-btn" data-account-action="copy-password" data-id="${escapeHtml(account.id)}">複製密碼</button>` : ""}
          <button class="small-btn" data-account-action="toggle-password" data-id="${escapeHtml(account.id)}">${account.password ? "顯示密碼" : "無密碼"}</button>
          <button class="small-btn" data-account-action="edit" data-id="${escapeHtml(account.id)}">編輯</button>
          <button class="small-btn delete" data-account-action="delete" data-id="${escapeHtml(account.id)}">刪除</button>
        </div>
        ${account.password ? `<p class="account-password" data-password-row="${escapeHtml(account.id)}">密碼：••••••••</p>` : ""}
        ${safeUrl ? `<p class="note"><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noreferrer">開啟網站</a></p>` : ""}
        ${account.note ? `<p class="note">${escapeHtml(account.note)}</p>` : ""}
      </div>
    `;
    accountList.appendChild(row);
  });
}

async function copyText(value, label = "內容") {
  try {
    await navigator.clipboard.writeText(value);
    showAppToast(`${label}已複製。`, "success");
  } catch {
    showAppToast("複製失敗，請手動選取文字複製。", "error");
  }
}

function formatPaidDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "今天";
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;
}

function getHistoryPeriodDate(item) {
  return isValidDateString(item?.periodDate) ? item.periodDate : item?.dueDate;
}

function isHistoryInCurrentBillMonth(item, now = new Date()) {
  const periodDateString = getHistoryPeriodDate(item);
  if (!isValidDateString(periodDateString)) return false;
  const [year, month] = periodDateString.split("-").map(Number);
  return year === now.getFullYear() && month === now.getMonth() + 1;
}

function syncMobileQuickNavFromActiveTab() { updateWorkspaceState(); }

function render() {
  window.PaymentUI?.scheduleRefresh();
  renderBillReminderStrip();
  renderFutureExpenses();
  renderRenewalReminders();
  void renderBackupVersions();
  renderPendingAmounts();
  renderSummary();
  renderCards();
  renderHistory();
  renderAccounts();
  renderBackupReminder();
  renderGoogleCalendarSettings();
  renderGoogleDriveSettings();
  syncMobileQuickNavFromActiveTab();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;"
  }[char]));
}

function updateDateInputConstraints() {
  if (!fields.statementDate || !fields.dueDate) return;
  fields.dueDate.min = isCreditCardBillType(fields.billType.value) ? fields.statementDate.value || "" : "";
}

function validateBillFormDates() {
  const billType = normalizeBillType(fields.billType?.value);
  const creditCardBill = isCreditCardBillType(billType);
  const monthlyPayment = isMonthlyPaymentType(billType);

  if (creditCardBill && fields.statementDate?.value && fields.dueDate?.value) {
    const statement = parseDateInput(fields.statementDate.value);
    const due = parseDateInput(fields.dueDate.value);
    if (statement && due && due < statement) {
      showAppAlert("繳費截止日不能早於帳單日，請重新確認日期。", { type: "warning", title: "日期需要調整" });
      fields.dueDate.focus();
      return false;
    }
  }

  if (usesExplicitCycleDate() && !isValidDateString(fields.dueDate?.value)) {
    showAppAlert("請填寫本期付款日期，以便排定年繳或其他長週期支出。", { type: "warning" }); return false;
  }
  if (monthlyPayment && !usesExplicitCycleDate()) {
    const day = Number(fields.monthlyPaymentDay?.value || 0);
    if (day < 1 || day > 31) {
      showAppAlert("每月付款日請輸入 1 到 31 之間的數字。", { type: "warning", title: "付款日格式錯誤" });
      fields.monthlyPaymentDay.focus();
      return false;
    }
  }

  if (fields.billingMode?.value !== "manual" && fields.recurrenceInterval?.value === "custom") {
    const months = Number(fields.customCycleMonths?.value || 0);
    if (months < 1 || months > 36) {
      showAppAlert("自訂間隔月數請輸入 1 到 36 之間的數字。", { type: "warning", title: "重複週期格式錯誤" });
      fields.customCycleMonths.focus();
      return false;
    }
  }

  return true;
}

function updateBillFormMode({ preserveAmountMode = false } = {}) {
  window.PaymentUI?.scheduleRefresh();
  const billType = normalizeBillType(fields.billType?.value);
  const config = getBillTypeConfig(billType);
  const scheduleType = config.schedule;
  const monthlyPayment = scheduleType === "monthly";
  const creditCardBill = scheduleType === "credit-card";
  const dueOnly = scheduleType === "due-only";

  statementDateField?.classList.toggle("hidden", !creditCardBill);
  const explicitCycleDate = usesExplicitCycleDate();
  dueDateField?.classList.toggle("hidden", monthlyPayment && !explicitCycleDate);
  monthlyPaymentDayField?.classList.toggle("hidden", !monthlyPayment || explicitCycleDate);
  minimumAmountField?.classList.toggle("hidden", !creditCardBill);
  rentExtraField?.classList.toggle("hidden", billType !== "rent");
  paymentScheduleHint?.classList.remove("hidden");

  if (bankNameLabelText) bankNameLabelText.textContent = config.bankLabel;
  if (cardNameLabelText) cardNameLabelText.textContent = config.cardLabel;
  if (fields.bankName) fields.bankName.placeholder = config.bankPlaceholder;
  if (fields.cardName) fields.cardName.placeholder = config.cardPlaceholder;
  if (statementDateLabelText) statementDateLabelText.textContent = "帳單日";
  if (dueDateLabelText) dueDateLabelText.textContent = dueOnly ? "繳費截止日" : "繳費截止日";
  if (monthlyPaymentDayLabelText) monthlyPaymentDayLabelText.textContent = billType === "subscription" || billType === "loan" ? "每月扣款日" : "每月付款日";
  if (amountLabelText) amountLabelText.textContent = billType === "rent" ? "固定房租" : (config.defaultAmountMode === "fixed" ? "固定金額" : "應繳金額");

  if (fields.statementDate) fields.statementDate.required = creditCardBill;
  if (fields.dueDate) fields.dueDate.required = !monthlyPayment || explicitCycleDate;
  if (fields.monthlyPaymentDay) fields.monthlyPaymentDay.required = monthlyPayment && !explicitCycleDate;
  if (fields.minimumAmount) fields.minimumAmount.required = false;
  // Hidden conditional fields must not display browser validation or block the active form.
  if (fields.statementDate) fields.statementDate.disabled = !creditCardBill;
  if (fields.dueDate) fields.dueDate.disabled = monthlyPayment && !explicitCycleDate;
  if (fields.monthlyPaymentDay) fields.monthlyPaymentDay.disabled = !monthlyPayment || explicitCycleDate;
  if (fields.minimumAmount) fields.minimumAmount.disabled = !creditCardBill;
  if (fields.rentWaterAmount) fields.rentWaterAmount.disabled = billType !== "rent";
  if (fields.rentElectricAmount) fields.rentElectricAmount.disabled = billType !== "rent";

  if (dateAmountTitle) dateAmountTitle.textContent = explicitCycleDate ? "本期付款日期與金額" : config.title;
  if (dateAmountHint) dateAmountHint.textContent = explicitCycleDate ? "請填完整付款日期，後續依所選月數延伸，保留原付款日。" : config.hint;
  if (paymentScheduleHint) paymentScheduleHint.textContent = config.note;

  if (fields.amountMode && (!preserveAmountMode || !fields.amountMode.value)) {
    fields.amountMode.value = config.defaultAmountMode || "variable";
  }
  if (monthlyPayment && !fields.monthlyPaymentDay?.value) fields.monthlyPaymentDay.value = "10";
  if (!creditCardBill && fields.minimumAmount) fields.minimumAmount.value = "";
  const recurring = fields.billingMode?.value !== "manual";
  recurrenceIntervalField?.classList.toggle("hidden", !recurring);
  customCycleMonthsField?.classList.toggle("hidden", !recurring || fields.recurrenceInterval?.value !== "custom");
  if (fields.recurrenceInterval) fields.recurrenceInterval.disabled = !recurring;
  if (fields.customCycleMonths) fields.customCycleMonths.disabled = !recurring || fields.recurrenceInterval?.value !== "custom";
  if (billType !== "rent") {
    if (fields.rentWaterAmount) fields.rentWaterAmount.value = "";
    if (fields.rentElectricAmount) fields.rentElectricAmount.value = "";
  }
  updateDateInputConstraints();
  updatePlanFields();
  renderRentTotalPreview();
}

async function startDuplicateBill(card){
  if(!await showAppConfirm("將複製帳單的設定到新增表單，不會複製繳費紀錄或日曆連結。請核對名稱、金額與截止日期；分期會重新從第 1 期開始。",{title:"複製帳單",confirmText:"建立副本草稿"}))return;
  return editBill(card,{duplicate:true});
}

async function editBill(card,{duplicate=false}={}) {
    if(form?.dataset.saving)return;
    if(activeBillView==="form" && billFormDirty && !await showAppConfirm("目前有尚未儲存的帳單，是否放棄變更並編輯另一筆？",{title:"尚未儲存",type:"warning",confirmText:"放棄並編輯"}))return;
    billReturn = {tab:activeMainTab,scroll:window.scrollY};
    billFormDirty=false;
    fields.trackingOnly.checked = card.trackingOnly === true;
    fields.coverageStartDate.value = card.coverageStartDate || "";
    fields.coverageEndDate.value = card.coverageEndDate || "";
    fields.leaseEndDate.value = card.leaseEndDate || "";
    fields.planType.value = card.planType || "none";
    fields.totalPeriods.value = card.planType === "installment" ? card.totalPeriods : "";
    fields.currentPeriod.value = duplicate ? 1 : (card.currentPeriod || 1);
    fields.subscriptionEndDate.value = card.subscriptionEndDate || "";
    fields.renewalRemindDays.value = card.renewalRemindDays ?? 30;
    updatePlanFields();
    fields.cardId.value = duplicate ? "" : card.id;
    fields.billType.value = card.billType || "credit-card";
    fields.bankName.value = card.bankName;
    fields.cardName.value = card.cardName;
    fields.statementDate.value = card.statementDate || "";
    fields.dueDate.value = card.dueDate;
    fields.monthlyPaymentDay.value = isMonthlyPaymentType(card.billType) ? String(getMonthlyPaymentDay(card)) : "";
    const rentAmounts = getRentExtraAmounts(card);
    fields.amount.value = normalizeBillType(card.billType) === "rent"
      ? (isAmountPending(card) ? "" : rentAmounts.base)
      : (isAmountPending(card) ? "" : card.amount);
    if (fields.rentWaterAmount) fields.rentWaterAmount.value = normalizeBillType(card.billType) === "rent" && rentAmounts.water > 0 ? rentAmounts.water : "";
    if (fields.rentElectricAmount) fields.rentElectricAmount.value = normalizeBillType(card.billType) === "rent" && rentAmounts.electric > 0 ? rentAmounts.electric : "";
    fields.amountMode.value = normalizeAmountMode(card.amountMode || getDefaultAmountMode(card.billType));
    fields.minimumAmount.value = isCreditCardBillType(card.billType) ? (card.minimumAmount || "") : "";
    fields.paymentMethod.value = card.paymentMethod || "manual";
    fields.billingMode.value = card.billingMode || "recurring";
    if (fields.recurrenceInterval) fields.recurrenceInterval.value = normalizeRecurrenceInterval(card.recurrenceInterval);
    if (fields.customCycleMonths) fields.customCycleMonths.value = normalizeRecurrenceInterval(card.recurrenceInterval) === "custom" ? String(normalizeCustomCycleMonths(card.customCycleMonths)) : "";
    fields.paymentAccount.value = card.paymentAccount || "";
    fields.remindDays.value = card.remindDays ?? 3;
    fields.note.value = card.note || "";
    updateBillFormMode({ preserveAmountMode: true });
    formTitle.textContent = duplicate ? "複製帳單（請確認付款日期）" : "編輯帳單";
    if(duplicate)billFormDirty=true;
    resetBtn.classList.remove("hidden");
    setBillFormSectionsOpen("basic");
    switchBillView("form");
}

function resetForm() {
  billFormDirty=false;
  form.reset();
  fields.cardId.value = "";
  fields.billType.value = "credit-card";
  fields.minimumAmount.value = "";
  fields.amountMode.value = getDefaultAmountMode(fields.billType.value);
  fields.paymentMethod.value = "manual";
  fields.billingMode.value = "recurring";
  if (fields.recurrenceInterval) fields.recurrenceInterval.value = "monthly";
  if (fields.customCycleMonths) fields.customCycleMonths.value = "";
  fields.paymentAccount.value = "";
  fields.remindDays.value = 7;
  fields.monthlyPaymentDay.value = "";
  if (fields.rentWaterAmount) fields.rentWaterAmount.value = "";
  if (fields.rentElectricAmount) fields.rentElectricAmount.value = "";
  updateBillFormMode();
  updatePlanFields();
  formTitle.textContent = "新增帳單";
  resetBtn.classList.add("hidden");
  setBillFormSectionsOpen("basic");
}


function renderGoogleCalendarSettings() {
  if (!googleClientIdInput) return;
  googleClientIdInput.value = settings.googleClientId || "";
  updateGoogleCalendarStatus();
}

function renderGoogleDriveSettings(message = "") {
  if (!googleDriveStatus) return;
  if (message) {
    googleDriveStatus.textContent = message;
    return;
  }

  const backupText = settings.lastGoogleDriveBackupAt
    ? `最近雲端備份：${formatDateTime(settings.lastGoogleDriveBackupAt)}`
    : "尚未建立 Google Drive 雲端備份。";
  googleDriveStatus.textContent = settings.googleClientId
    ? `${backupText} 備份檔會存到 Google Drive App 專用資料夾。`
    : "尚未設定 OAuth Client ID。請先在上方 Google 服務設定貼上 Client ID。";
}

function updateGoogleCalendarStatus(message = "") {
  if (!googleCalendarStatus) return;
  if (message) {
    googleCalendarStatus.textContent = message;
    return;
  }
  googleCalendarStatus.textContent = settings.googleClientId
    ? "已設定 OAuth Client ID。帳單清單可上傳 Google 日曆，也可使用 Google Drive 雲端備份。"
    : "尚未設定 OAuth Client ID。請先貼上 Google Cloud 的 Web OAuth Client ID。";
}

async function saveGoogleCalendarClientId() {
  const clientId = googleClientIdInput?.value.trim() || "";
  settings.googleClientId = clientId;
  googleTokenClient = null;
  googleAccessToken = "";
  if (!await saveState()) return false;
  updateGoogleCalendarStatus(clientId ? "OAuth Client ID 已儲存。" : "已清除 OAuth Client ID。");
  renderGoogleDriveSettings(clientId ? "OAuth Client ID 已儲存，可使用 Google Drive 雲端備份。" : "已清除 OAuth Client ID。");
  showAppToast(clientId ? "Google 服務設定已儲存。" : "Google 服務設定已清除。", "success");
}

function disconnectGoogleCalendar() {
  if (googleAccessToken && window.google?.accounts?.oauth2?.revoke) {
    window.google.accounts.oauth2.revoke(googleAccessToken, () => {});
  }
  googleAccessToken = "";
  googleTokenClient = null;
  updateGoogleCalendarStatus("已中斷本次 Google 授權；OAuth Client ID 仍保留在設定中。");
  renderGoogleDriveSettings("已中斷本次 Google 授權；OAuth Client ID 仍保留在設定中。");
  showAppToast("已中斷本次 Google 授權。", "success");
}

function waitForGoogleIdentity() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve();
      return;
    }

    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (window.google?.accounts?.oauth2) {
        window.clearInterval(timer);
        resolve();
      }
      if (tries >= 80) {
        window.clearInterval(timer);
        reject(new Error("Google Identity Services 載入失敗"));
      }
    }, 100);
  });
}

function getGoogleAccessToken() {
  return new Promise(async (resolve, reject) => {
    const clientId = settings.googleClientId || "";
    if (!clientId) {
      reject(new Error("尚未設定 Google OAuth Client ID"));
      return;
    }

    try {
      await waitForGoogleIdentity();
    } catch (error) {
      reject(error);
      return;
    }

    googleTokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: GOOGLE_SCOPES,
      callback: response => {
        if (response?.error) {
          reject(new Error(response.error));
          return;
        }
        googleAccessToken = response.access_token || "";
        if (!googleAccessToken) {
          reject(new Error("無法取得 Google 授權權杖"));
          return;
        }
        resolve(googleAccessToken);
      }
    });

    googleTokenClient.requestAccessToken({ prompt: googleAccessToken ? "" : "consent" });
  });
}


function getGoogleDriveBackupMetadata() {
  return {
    name: GOOGLE_DRIVE_BACKUP_FILE_NAME,
    mimeType: "application/json",
    parents: ["appDataFolder"],
    appProperties: {
      app: "payment-manager",
      type: "backup"
    }
  };
}

function createMultipartBody(metadata, jsonText) {
  const boundary = `payment_manager_${crypto.randomUUID().replace(/-/g, "")}`;
  const body = [
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    JSON.stringify(metadata),
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    jsonText,
    `--${boundary}--`
  ].join("\r\n");
  return { boundary, body };
}

async function requestGoogleDriveApi(token, url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {})
    }
  });

  const contentType = response.headers.get("content-type") || "";
  const result = contentType.includes("application/json") ? await response.json() : await response.text();
  if (!response.ok) {
    const message = result?.error?.message || result || "Google Drive 操作失敗";
    throw new Error(message);
  }
  return result;
}

async function findGoogleDriveBackupFile(token) {
  const query = [
    `name='${GOOGLE_DRIVE_BACKUP_FILE_NAME.replace(/'/g, "\\'")}'`,
    `'appDataFolder' in parents`,
    "trashed=false"
  ].join(" and ");
  const params = new URLSearchParams({
    q: query,
    spaces: "appDataFolder",
    fields: "files(id,name,modifiedTime,size)",
    orderBy: "modifiedTime desc",
    pageSize: "1"
  });
  const result = await requestGoogleDriveApi(token, `https://www.googleapis.com/drive/v3/files?${params.toString()}`);
  return Array.isArray(result.files) && result.files.length > 0 ? result.files[0] : null;
}

async function backupToGoogleDrive() {
  if (!settings.googleClientId) {
    await showAppAlert(
      "請先貼上 Google OAuth Client ID，再使用 Google Drive 雲端備份。\n\nGoogle Cloud 的 OAuth 類型要選 Web application，並把此網頁網址加入 Authorized JavaScript origins。也請確認 Google Drive API 已啟用。",
      { type: "warning", title: "尚未設定 Google 服務" }
    );
    switchTab("settings");
    googleClientIdInput?.focus();
    return;
  }

  try {
    if (!await saveState.lastSavePromise) throw new Error("上次本機儲存未成功，請先重試儲存再備份。");
    showAppToast("正在上傳 Google Drive 備份…", "success");
    renderGoogleDriveSettings("正在上傳 Google Drive 備份…");

    const token = await getGoogleAccessToken();
    const existing = await findGoogleDriveBackupFile(token);
    const backup = buildBackupPayload();
    const jsonText = JSON.stringify(backup, null, 2);
    const metadata = getGoogleDriveBackupMetadata();
    if (existing?.id) delete metadata.parents;
    const { boundary, body } = createMultipartBody(metadata, jsonText);

    const url = existing?.id
      ? `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(existing.id)}?uploadType=multipart&fields=id,name,modifiedTime`
      : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,modifiedTime";
    const method = existing?.id ? "PATCH" : "POST";
    const result = await requestGoogleDriveApi(token, url, {
      method,
      headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
      body
    });

    settings.googleDriveBackupFileId = result.id || existing?.id || "";
    settings.lastGoogleDriveBackupAt = new Date().toISOString();
    settings.lastExportedAt = settings.lastGoogleDriveBackupAt;
    if (!await saveState()) return false;
    renderBackupReminder();
    renderGoogleDriveSettings(`Google Drive 備份完成：${formatDateTime(settings.lastGoogleDriveBackupAt)}`);
    showAppToast("Google Drive 備份完成。", "success");
  } catch (error) {
    renderGoogleDriveSettings();
    await showAppAlert(
      `Google Drive 備份失敗：${error.message || "請確認 OAuth Client ID、授權來源與 Google Drive API 是否已啟用。"}`,
      { type: "danger", title: "雲端備份失敗" }
    );
  }
}

async function restoreFromGoogleDrive() {
  if (!settings.googleClientId) {
    await showAppAlert("請先貼上 Google OAuth Client ID，再從 Google Drive 還原備份。", { type: "warning", title: "尚未設定 Google 服務" });
    switchTab("settings");
    googleClientIdInput?.focus();
    return;
  }

  try {
    showAppToast("正在讀取 Google Drive 備份…", "success");
    renderGoogleDriveSettings("正在讀取 Google Drive 備份…");

    const token = await getGoogleAccessToken();
    const file = await findGoogleDriveBackupFile(token);
    if (!file?.id) {
      renderGoogleDriveSettings("Google Drive 目前找不到此 App 的雲端備份。");
      await showAppAlert("Google Drive 目前找不到此 App 的雲端備份。請先執行一次「備份到 Drive」。", { type: "warning", title: "找不到雲端備份" });
      return;
    }

    const data = await requestGoogleDriveApi(token, `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`);
    const imported = readImportedState(data);
    if (!imported) {
      throw new Error("雲端備份格式不正確，無法還原。");
    }

    const confirmed = await showAppConfirm(
      `${buildImportPreviewMessage(imported)}\n\n雲端檔案更新時間：${file.modifiedTime ? formatDateTime(file.modifiedTime) : "未知"}\n\n確定要用這份 Google Drive 備份覆蓋目前瀏覽器資料嗎？`,
      { title: "從 Google Drive 還原", type: "warning", confirmText: "還原並覆蓋" }
    );
    if (!confirmed) {
      renderGoogleDriveSettings();
      return;
    }

    await applyImportedState(imported);
    settings.googleDriveBackupFileId = file.id;
    settings.lastGoogleDriveBackupAt = file.modifiedTime || imported.settings?.lastGoogleDriveBackupAt || "";
    await requireSavedState();
    render();
    renderGoogleDriveSettings("已從 Google Drive 還原備份。");
    showAppToast("已從 Google Drive 還原備份。", "success");
  } catch (error) {
    renderGoogleDriveSettings();
    await showAppAlert(
      `Google Drive 還原失敗：${error.message || "請確認 OAuth Client ID、授權來源與 Google Drive API 是否已啟用。"}`,
      { type: "danger", title: "雲端還原失敗" }
    );
  }
}

function getGoogleReminderOverrides(cardList) {
  const days = [...new Set(cardList.map(card => Math.max(0, Number(card.remindDays || 0))))]
    .sort((a, b) => b - a)
    .slice(0, 5);
  return days.map(day => ({
    method: "popup",
    minutes: Math.max(0, day * 24 * 60)
  }));
}

function getCardsWithSameDueDate(targetCard) {
  return cards
    .filter(card => card.dueDate === targetCard.dueDate && !card.isPaid)
    .sort((a, b) => {
      if (a.id === targetCard.id) return -1;
      if (b.id === targetCard.id) return 1;
      return getDisplayName(a).localeCompare(getDisplayName(b), "zh-Hant");
    });
}

function buildGoogleCalendarDescription(cardList) {
  if (cardList.length === 1) {
    const card = cardList[0];
    return [
      `帳單類型：${getBillTypeText(card.billType)}`,
      ` ${card.trackingOnly ? "僅追蹤（已含卡帳，不另繳）" : "應繳金額"}：${isAmountPending(card) ? "待輸入" : formatMoney(card.amount)}`,
      normalizeBillType(card.billType) === "rent" ? `房租明細：${getRentBreakdownText(card)}` : "",
      `最低應繳：${Number(card.minimumAmount || 0) === 0 ? "未設定" : formatMoney(card.minimumAmount)}`,
      `繳費方式：${getPaymentMethodText(card)}`,
      card.paymentAccount ? `繳費帳戶：${card.paymentAccount}` : "",
      card.note ? `備註：${card.note}` : ""
    ].filter(Boolean).join("\n");
  }

  return cardList.map((card, index) => [
    `${index + 1}. ${getDisplayName(card)}`,
    `   帳單類型：${getBillTypeText(card.billType)}`,
    `   ${card.trackingOnly ? "僅追蹤（已含卡帳，不另繳）" : "應繳金額"}：${isAmountPending(card) ? "待輸入" : formatMoney(card.amount)}`,
    normalizeBillType(card.billType) === "rent" ? `   房租明細：${getRentBreakdownText(card)}` : "",
    `   最低應繳：${Number(card.minimumAmount || 0) === 0 ? "未設定" : formatMoney(card.minimumAmount)}`,
    `   繳費方式：${getPaymentMethodText(card)}`,
    card.paymentAccount ? `   繳費帳戶：${card.paymentAccount}` : "",
    card.note ? `   備註：${card.note}` : ""
  ].filter(Boolean).join("\n")).join("\n\n");
}

function buildGoogleCalendarEvent(card, cardList = [card]) {
  const billList = cardList.length ? cardList : [card];
  const isMerged = billList.length > 1;
  const title = isMerged
    ? `同日繳費提醒：共 ${billList.length} 筆`
    : `繳費提醒：${getDisplayName(card)}`;

  return {
    summary: title,
    description: buildGoogleCalendarDescription(billList),
    start: {
      dateTime: `${card.dueDate}T09:00:00`,
      timeZone: "Asia/Taipei"
    },
    end: {
      dateTime: `${card.dueDate}T09:30:00`,
      timeZone: "Asia/Taipei"
    },
    reminders: {
      useDefault: false,
      overrides: getGoogleReminderOverrides(billList)
    },
    extendedProperties: {
      private: {
        paymentManagerBillId: card.id,
        paymentManagerBillIds: billList.map(item => item.id).join(","),
        paymentManagerDueDate: card.dueDate,
        paymentManagerMerged: isMerged ? "true" : "false"
      }
    }
  };
}

function getNextDateString(dateString) {
  const date = new Date(`${dateString}T00:00:00+08:00`);
  date.setDate(date.getDate() + 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function requestGoogleCalendarApi(token, path, options = {}) {
  const response = await fetch(`https://www.googleapis.com/calendar/v3/${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = result?.error?.message || "Google 日曆操作失敗";
    throw new Error(message);
  }
  return result;
}

async function findGooglePaymentEventsByDueDate(token, dueDate) {
  const params = new URLSearchParams({
    timeMin: `${dueDate}T00:00:00+08:00`,
    timeMax: `${getNextDateString(dueDate)}T00:00:00+08:00`,
    singleEvents: "true",
    orderBy: "startTime",
    privateExtendedProperty: `paymentManagerDueDate=${dueDate}`
  });
  const result = await requestGoogleCalendarApi(token, `calendars/primary/events?${params.toString()}`, {
    method: "GET"
  });
  return Array.isArray(result.items) ? result.items : [];
}

function getMergePromptMessage(card, sameDueDateCards, existingEvents) {
  const eventText = existingEvents.length > 0
    ? `Google 日曆已有 ${existingEvents.length} 筆本 App 建立的同日繳費提醒。`
    : "Google 日曆目前沒有找到本 App 建立的同日提醒。";
  const localListText = sameDueDateCards
    .map((item, index) => `${index + 1}. ${getDisplayName(item)}`)
    .join("\n");
  return [
    `${formatDate(card.dueDate)} 同一天有 ${sameDueDateCards.length} 筆未繳帳單。`,
    eventText,
    "",
    localListText,
    "",
    "你要怎麼上傳？"
  ].join("\n");
}

function getReminderSummary(cardList) {
  const days = [...new Set(cardList.map(card => Math.max(0, Number(card.remindDays || 0))))].sort((a, b) => b - a);
  if (!days.length) return "當天提醒";
  if (days.length === 1) return days[0] > 0 ? `提前 ${days[0]} 天提醒` : "當天提醒";
  return days.map(day => day > 0 ? `提前 ${day} 天` : "當天").join("、") + "提醒";
}

async function saveGoogleCalendarEvent(token, eventPayload, existingEvent = null) {
  if (existingEvent?.id) {
    return requestGoogleCalendarApi(token, `calendars/primary/events/${encodeURIComponent(existingEvent.id)}`, {
      method: "PUT",
      body: JSON.stringify(eventPayload)
    });
  }
  return requestGoogleCalendarApi(token, "calendars/primary/events", {
    method: "POST",
    body: JSON.stringify(eventPayload)
  });
}

async function deleteGoogleCalendarEvent(token, eventId) {
  if (!eventId) return;
  const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events/${encodeURIComponent(eventId)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });
  if (response.status === 404 || response.status === 410) return;
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result?.error?.message || "Google 日曆刪除失敗");
  }
}

async function updateMergedGoogleEventAfterLocalChange(token, eventId, dueDate, excludeIds = []) {
  if (!eventId) return { action: "none", count: 0 };
  const remainingCards = getGoogleSyncedCardsByEvent(eventId, dueDate, excludeIds);
  if (remainingCards.length === 0) {
    await deleteGoogleCalendarEvent(token, eventId);
    clearGoogleSyncFieldsByEvent(eventId);
    return { action: "deleted", count: 0 };
  }
  const eventPayload = buildGoogleCalendarEvent(remainingCards[0], remainingCards);
  const result = await saveGoogleCalendarEvent(token, eventPayload, { id: eventId });
  applyGoogleSyncFields(remainingCards, result, remainingCards.length > 1 ? "merge" : "single");
  clearGoogleSyncFieldsByEvent(eventId, remainingCards.map(card => card.id));
  return { action: "updated", count: remainingCards.length, result };
}

async function removeGoogleEventForCard(token, cardSnapshot) {
  if (!cardSnapshot?.googleCalendarEventId) return { action: "none", count: 0 };
  if (cardSnapshot.googleCalendarMode === "merge") {
    return updateMergedGoogleEventAfterLocalChange(token, cardSnapshot.googleCalendarEventId, cardSnapshot.googleCalendarDueDate || cardSnapshot.dueDate, [cardSnapshot.id]);
  }
  await deleteGoogleCalendarEvent(token, cardSnapshot.googleCalendarEventId);
  clearGoogleSyncFieldsByEvent(cardSnapshot.googleCalendarEventId);
  return { action: "deleted", count: 0 };
}

async function syncExistingGoogleEventForCard(token, card, oldCard = null) {
  const oldEventId = oldCard?.googleCalendarEventId || card.googleCalendarEventId;
  const oldMode = oldCard?.googleCalendarMode || card.googleCalendarMode;
  const oldDueDate = oldCard?.googleCalendarDueDate || oldCard?.dueDate || card.dueDate;

  if (!oldEventId) {
    await uploadToGoogleCalendar(card);
    return;
  }

  if (oldMode === "merge") {
    if (oldDueDate && oldDueDate !== card.dueDate) {
      await updateMergedGoogleEventAfterLocalChange(token, oldEventId, oldDueDate);
      clearGoogleSyncFields(card);
      await uploadToGoogleCalendar(card);
      return;
    }
    const mergedCards = getCardsWithSameDueDate(card);
    const eventPayload = buildGoogleCalendarEvent(card, mergedCards);
    const result = await saveGoogleCalendarEvent(token, eventPayload, { id: oldEventId });
    applyGoogleSyncFields(mergedCards, result, mergedCards.length > 1 ? "merge" : "single");
    await requireSavedState();
    return;
  }

  const eventPayload = buildGoogleCalendarEvent(card, [card]);
  const result = await saveGoogleCalendarEvent(token, eventPayload, { id: oldEventId });
  applyGoogleSyncFields([card], result, "single");
  await requireSavedState();
}

async function askRemoveGoogleReminderForPaidCard(cardSnapshot) {
  if (!cardSnapshot?.googleCalendarEventId) return false;
  const confirmed = await showAppConfirm(
    `「${getDisplayName(cardSnapshot)}」已經同步到 Google 日曆。

標記已繳後，要一起移除或更新 Google 日曆提醒嗎？`,
    { title: "同步 Google 日曆", type: "warning", confirmText: "移除 / 更新", cancelText: "保留提醒" }
  );
  if (!confirmed) return false;
  const token = await getGoogleAccessToken();
  await removeGoogleEventForCard(token, cardSnapshot);
  await requireSavedState();
  return true;
}

async function handleGoogleSyncAfterDelete(cardSnapshot) {
  if (!cardSnapshot?.googleCalendarEventId) return true;
  const choice = await showAppChoiceDialog({
    title: "刪除 Google 日曆提醒？",
    type: "danger",
    message: `「${getDisplayName(cardSnapshot)}」已同步到 Google 日曆。

刪除帳單時，要怎麼處理 Google 日曆事件？`,
    choices: [
      { label: "刪除帳單並更新日曆", value: "with-google", variant: "danger" },
      { label: "只刪除本機帳單", value: "local-only" },
      { label: "取消", value: "cancel" }
    ]
  });
  if (!choice || choice === "cancel") return false;
  if (choice === "with-google") {
    const token = await getGoogleAccessToken();
    // 先從本機移除後，再用剩下的帳單反向更新同日合併事件。
    cards = cards.filter(item => item.id !== cardSnapshot.id);
    await removeGoogleEventForCard(token, cardSnapshot);
    await requireSavedState();
    render();
    showAppToast("已刪除帳單並同步更新 Google 日曆。", "success");
    return false;
  }
  return true;
}

async function handleGoogleSyncAfterEdit(oldCard, updatedCard) {
  if (!oldCard?.googleCalendarEventId) return;
  const confirmed = await showAppConfirm(
    `「${getDisplayName(updatedCard)}」已同步到 Google 日曆。

要把這次修改同步更新到 Google 日曆事件嗎？`,
    { title: "同步更新 Google 日曆", type: "success", confirmText: "同步更新", cancelText: "稍後再同步" }
  );
  if (!confirmed) return;
  const token = await getGoogleAccessToken();
  await syncExistingGoogleEventForCard(token, updatedCard, oldCard);
  await requireSavedState();
  render();
  showAppToast("Google 日曆事件已更新。", "success");
}

async function uploadToGoogleCalendar(card, options = {}) {
  if (!settings.googleClientId) {
    await showAppAlert(
      "請先到「設定」貼上你的 Google OAuth Client ID，再回到帳單清單上傳。\n\nGoogle Cloud 的 OAuth 類型要選 Web application，並把此網頁網址加入 Authorized JavaScript origins。",
      { type: "warning", title: "尚未設定 Google 日曆" }
    );
    switchTab("settings");
    googleClientIdInput?.focus();
    return;
  }

  try {
    if (!options.silent) showAppToast("正在取得 Google 授權…", "success");
    const token = await getGoogleAccessToken();
    const sameDueDateCards = getCardsWithSameDueDate(card);
    const existingEvents = await findGooglePaymentEventsByDueDate(token, card.dueDate);

    let mode = "single";
    if (sameDueDateCards.length > 1 || existingEvents.length > 0) {
      mode = await showAppChoiceDialog({
        title: "這一天已有其他繳費提醒",
        type: "warning",
        message: getMergePromptMessage(card, sameDueDateCards, existingEvents),
        choices: [
          { label: existingEvents.length > 0 ? "合併並更新原事件" : "合併成同一天提醒", value: "merge", variant: "primary" },
          { label: "仍然單獨新增", value: "single" },
          { label: "取消", value: "cancel" }
        ]
      });
      if (!mode || mode === "cancel") return;
    }

    const cardList = mode === "merge" ? sameDueDateCards : [card];
    const eventPayload = buildGoogleCalendarEvent(card, cardList);
    const result = await saveGoogleCalendarEvent(
      token,
      eventPayload,
      mode === "merge" ? existingEvents[0] : (card.googleCalendarEventId ? { id: card.googleCalendarEventId } : null)
    );

    applyGoogleSyncFields(cardList, result, mode === "merge" ? "merge" : "single");
    if (mode === "single") {
      clearGoogleSyncFieldsByEvent(result.id, [card.id]);
    }
    await requireSavedState();
    renderCards();

    const eventDate = card.dueDate ? formatDate(card.dueDate) : "繳費截止日";
    const reminderText = getReminderSummary(cardList);
    const uploadText = mode === "merge" && existingEvents.length > 0 ? "已成功更新 Google 日曆事件。" : "已成功新增到 Google 日曆。";
    const countText = cardList.length > 1 ? `本日帳單：共 ${cardList.length} 筆` : `事件名稱：${eventPayload.summary}`;

    if (!options.silent) {
      await showAppDialog({
        title: "上傳完成",
        type: "success",
        message: `${uploadText}\n${countText}\n日期時間：${eventDate} 09:00–09:30\n提醒設定：${reminderText}`,
        confirmText: "知道了",
        actionText: result.htmlLink ? "開啟 Google 日曆" : "",
        actionUrl: safeCalendarLink(result.htmlLink)
      });
    }
  } catch (error) {
    if (options.silent) throw error;
    await showAppAlert(
      `上傳失敗：${error.message || "請確認 OAuth Client ID、授權來源與 Google Calendar API 是否已啟用。"}`,
      { type: "danger", title: "Google 日曆上傳失敗" }
    );
  }
}

function createCalendarFile(card) {
  const due = new Date(`${card.dueDate}T09:00:00`);
  const end = new Date(`${card.dueDate}T09:30:00`);
  const remindDays = Number(card.remindDays || 0);
  const title = `繳費提醒：${getDisplayName(card)}`;
  const description = ` ${card.trackingOnly ? "僅追蹤（已含卡帳，不另繳）" : "應繳金額"}：${isAmountPending(card) ? "待輸入" : formatMoney(card.amount)}\\n備註：${card.note || "無"}`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Payment Manager//ZH-TW",
    "BEGIN:VEVENT",
    `UID:${crypto.randomUUID()}@payment-manager`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(due)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    "BEGIN:VALARM",
    `TRIGGER:-P${remindDays}D`,
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcs(title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${getDisplayName(card)}-${card.dueDate}-繳費提醒.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function formatIcsDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const sec = String(date.getSeconds()).padStart(2, "0");
  return `${yyyy}${mm}${dd}T${hh}${min}${sec}`;
}

function escapeIcs(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}


const NOTIFIED_KEY = NOTIFIED_ID;

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

async function readNotifiedMap() {
  try {
    const current = await idbGet(NOTIFIED_KEY);
    if (current && typeof current === "object") return current;

    const legacyRaw = window.PaymentCloud?.isReady() ? null : localStorage.getItem(NOTIFIED_KEY);
    const legacy = legacyRaw ? JSON.parse(legacyRaw) : {};
    if (legacy && typeof legacy === "object") {
      await idbSet(NOTIFIED_KEY, legacy);
      return legacy;
    }
  } catch (error) {
    console.error("通知紀錄讀取失敗：", error);
  }
  return {};
}

function saveNotifiedMap(map) {
  idbSet(NOTIFIED_KEY, map).catch(error => {
    console.error("通知紀錄儲存失敗：", error);
  });
}

function supportsNotifications() {
  return "Notification" in window && "serviceWorker" in navigator;
}

function updateNotificationButtons() {
  if (!notifyBtn || !testNotifyBtn) return;
  if (!supportsNotifications()) {
    notifyBtn.textContent = "此裝置不支援通知";
    notifyBtn.disabled = true;
    testNotifyBtn.classList.add("hidden");
    return;
  }

  if (Notification.permission === "granted") {
    notifyBtn.textContent = "通知已開啟";
    testNotifyBtn.classList.remove("hidden");
  } else if (Notification.permission === "denied") {
    notifyBtn.textContent = "通知被封鎖，請到瀏覽器設定開啟";
    testNotifyBtn.classList.add("hidden");
  } else {
    notifyBtn.textContent = "開啟繳費通知";
    testNotifyBtn.classList.add("hidden");
  }
}

async function getServiceWorkerRegistration() {
  if (!supportsNotifications()) return null;
  try {
    return await navigator.serviceWorker.ready;
  } catch {
    return null;
  }
}

async function showPaymentNotification(title, body, tag = "payment-manager") {
  if (!supportsNotifications() || Notification.permission !== "granted") return;
  const registration = await getServiceWorkerRegistration();
  const options = {
    body,
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag,
    renotify: true,
    data: { url: location.href }
  };

  if (registration?.showNotification) {
    registration.showNotification(title, options);
  } else {
    new Notification(title, options);
  }
}

function getCardsForNotification() {
  return cards
    .filter(card => !card.isPaid)
    .map(card => ({ ...card, diffDays: getDiffDays(card.dueDate) }))
    .filter(card => card.diffDays <= Number(card.remindDays || 0))
    .sort((a, b) => a.diffDays - b.diffDays);
}

async function checkDueNotifications({ force = false } = {}) {
  if (!supportsNotifications() || Notification.permission !== "granted") return;
  const targets = getCardsForNotification();
  if (targets.length === 0) return;

  const todayKey = getTodayKey();
  const notifiedMap = await readNotifiedMap();
  let sent = false;

  for (const card of targets) {
    const key = `${todayKey}:${card.id}:${card.dueDate}`;
    if (!force && notifiedMap[key]) continue;

    const tier = getNotificationTier(card);
    let timing = "";
    if (card.diffDays < 0) timing = `已逾期 ${Math.abs(card.diffDays)} 天`;
    else if (card.diffDays === 0) timing = "今天截止";
    else timing = `${tier.text}截止`;

    const notificationParts = [
      timing,
      `金額：${isAmountPending(card) ? "待輸入" : formatMoney(card.amount)}`,
      `方式：${getPaymentMethodText(card)}`
    ];
    if (card.paymentAccount) notificationParts.push(`帳戶：${card.paymentAccount}`);
    if (card.note) notificationParts.push(`備註：${card.note}`);

    await showPaymentNotification(
      `${getNotificationTier(card).type === "danger" ? "緊急" : getNotificationTier(card).type === "warning" ? "重要" : "繳費"}提醒：${getDisplayName(card)}`,
      notificationParts.join("｜"),
      `payment-manager-${card.id}-${card.dueDate}`
    );
    notifiedMap[key] = true;
    sent = true;
  }

  if (sent) saveNotifiedMap(notifiedMap);
}

async function requestNotificationPermission() {
  if (!supportsNotifications()) {
    await showAppAlert("這個瀏覽器或裝置不支援通知功能。建議改用加入行事曆提醒。", { type: "warning", title: "無法使用通知" });
    updateNotificationButtons();
    return;
  }

  const permission = await Notification.requestPermission();
  updateNotificationButtons();

  if (permission === "granted") {
    await showPaymentNotification("繳費管理通知已開啟", "之後打開 App 時，快到期或逾期帳單會跳出提醒。", "payment-manager-enabled");
    await checkDueNotifications({ force: false });
  } else if (permission === "denied") {
    await showAppAlert("通知權限被封鎖。請到手機瀏覽器或系統設定中，允許此網站通知。需要更穩定提醒時，可使用「加入行事曆」。", { type: "warning", title: "通知權限被封鎖" });
  }
}

function setupEventListeners() {
  setBillLayout(getUiPreference("bill-layout","list"),false);
  if(billSortSelect){const saved=getUiPreference("bill-sort","priority");billSortSelect.value=validBillSorts.includes(saved)?saved:"priority";}
  const group=getUiPreference("bill-group","auto"),tie=getUiPreference("bill-secondary","default");
  billGroupMode=V56.choices.group.includes(group)?group:"auto";billSecondarySort=V56.choices.secondary.includes(tie)?tie:"default";
  applyDeviceViewPrefs({density:getUiPreference("bill-density","comfortable"),summary:getUiPreference("bill-summary","show"),paid:getUiPreference("bill-paid","collapse")},false);
  const initialViews=V56.store(settings.billViews),defaultView=initialViews.presets.find(view=>view.id===initialViews.defaultId);
  if(defaultView)applyBillConfig(defaultView.config,{render:false,persist:false});
  document.querySelector("#saveBillView")?.addEventListener("click",()=>showViewNameDialog());
  document.querySelector("#manageBillViews")?.addEventListener("click",showManageViews);
  document.querySelector("#displayBillPrefs")?.addEventListener("click",showDeviceViewPrefs);
  document.querySelector("#exportBillCSV")?.addEventListener("click",exportFilteredBillCSV);
  document.querySelector("#savedBillViews")?.addEventListener("click",event=>{
    const b=event.target.closest("[data-view-id]");if(!b)return;applySavedBillView(b.dataset.viewId);
  });
  switchBillView("list",{scroll:false});
  switchAccountView("list",{scroll:false});
  setBillFormSectionsOpen("basic");
  document.querySelectorAll("[data-new-bill]").forEach(button=>button.addEventListener("click",openNewBill));
  document.querySelectorAll("[data-history-view]").forEach(button=>button.addEventListener("click",()=>switchHistoryView(button.dataset.historyView)));
  document.querySelectorAll("[data-bill-layout]").forEach(button=>button.addEventListener("click",()=>setBillLayout(button.dataset.billLayout)));
  billSortSelect?.addEventListener("change",()=>{setUiPreference("bill-sort",billSortSelect.value);paidGroupOpen=false;paidGroupOverride=null;renderCards();});
  document.querySelector("#openBillFilters")?.addEventListener("click",showBillFilterDialog);
  document.querySelector("#resetBillFilters")?.addEventListener("click",clearBillFilters);
  document.querySelector("#billSelectionMode")?.addEventListener("click",()=>setBillSelectionMode(!billSelectionMode));
  document.querySelector("#accountSelectionMode")?.addEventListener("click",()=>setAccountSelectionMode(!accountSelectionMode));
  document.querySelector("#accountBack")?.addEventListener("click",returnFromAccountForm);
  form?.addEventListener("input",()=>{billFormDirty=true;}); form?.addEventListener("change",()=>{billFormDirty=true;});
  accountForm?.addEventListener("input",()=>{accountFormDirty=true;}); accountForm?.addEventListener("change",()=>{accountFormDirty=true;});
  const keyboardUpdate=()=>{const view=window.visualViewport;const editing=document.activeElement?.matches?.("input:not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]");document.body.classList.toggle("v55-keyboard",!!view&&!!editing&&window.innerHeight-view.height>120);};
  window.visualViewport?.addEventListener("resize",keyboardUpdate);document.addEventListener("focusin",keyboardUpdate);document.addEventListener("focusout",()=>setTimeout(keyboardUpdate,100));

  document.querySelector("#billReminderStrip")?.addEventListener("click", event => {
    const button = event.target.closest("[data-reminder-kind]");
    if (button) showTodoKind(button.dataset.reminderKind);
  });
  document.querySelectorAll("[data-todo-kind]").forEach(button => button.addEventListener("click",()=>showTodoKind(button.dataset.todoKind)));
  document.querySelector("[data-bill-back]")?.addEventListener("click",leaveBillEditor);
  document.querySelector("#clearBillSelection")?.addEventListener("click",()=>{selectedBillIds.clear();renderCards();});
  fields.planType?.addEventListener("change", () => updateBillFormMode({preserveAmountMode: true}));
  updatePlanFields();
  document.querySelector("#createLocalVersion")?.addEventListener("click", createLocalVersion);
  document.querySelector("#localVersionList")?.addEventListener("click", async event => {
    const button = event.target.closest("[data-restore-version]");
    if (button) await restoreLocalVersion(button.dataset.restoreVersion);
  });
  historyList?.addEventListener("click", async event => {
    const edit = event.target.closest("[data-history-edit]");
    const undo = event.target.closest("[data-history-undo]");
    if (edit) await editPaymentHistory(edit.dataset.historyEdit);
    if (undo) await undoPayment(undo.dataset.historyUndo);
  });
accountSubtabButtons.forEach(button => {
  button.addEventListener("click", () => {
    if(button.dataset.accountView==="list" && document.querySelector(".account-subtab-btn.active")?.dataset.accountView==="form"){void returnFromAccountForm();return;}
    if(button.dataset.accountView==="form" && document.querySelector(".account-subtab-btn.active")?.dataset.accountView!=="form"){accountReturnScroll=window.scrollY;resetAccountForm();}
    switchAccountView(button.dataset.accountView);
  });
});

accountSearchInput?.addEventListener("input", event => {
  accountSearchKeyword = event.target.value || "";
  renderAccounts();
});

importBrowserPasswordsBtn?.addEventListener("click", () => {
  if (!accountVaultUnlocked) {
    showAppAlert("請先解鎖帳號資料，再匯入帳號密碼。", { type: "warning", title: "帳號資料未解鎖" });
    return;
  }
  browserPasswordImportFile?.click();
});

browserPasswordImportFile?.addEventListener("change", event => {
  const file = event.target.files?.[0];
  if (file) importBrowserPasswordCsv(file);
});

accountForm?.addEventListener("submit", async event => {
  event.preventDefault();
  if (!accountVaultUnlocked) {
    showAppAlert("請先解鎖帳號資料。", { type: "warning" });
    return;
  }
  const now = new Date().toISOString();
  const account = normalizeAccount({
    id: accountFields.accountId.value || crypto.randomUUID(),
    service: accountFields.service.value,
    username: accountFields.username.value,
    password: accountFields.password.value,
    url: accountFields.url.value,
    note: accountFields.note.value,
    createdAt: now,
    updatedAt: now
  });

  if (!account) {
    showAppAlert("請至少填寫服務名稱與帳號 / 用戶編號。", { type: "warning", title: "資料未完整" });
    return;
  }

  const existing = accounts.find(item => item.id === account.id);
  if (existing) {
    account.createdAt = existing.createdAt;
    accounts = accounts.map(item => item.id === account.id ? account : item);
  } else {
    accounts.push(account);
  }
  const saved = await saveEncryptedAccounts();
  if (!saved) return;
  resetAccountForm();
  renderAccounts();
  switchAccountView("list",{scroll:false});
  requestAnimationFrame(()=>scrollPage(accountReturnScroll));
});

toggleAccountPasswordInput?.addEventListener("click", () => {
  if (!accountFields.password) return;
  const show = accountFields.password.type === "password";
  accountFields.password.type = show ? "text" : "password";
  toggleAccountPasswordInput.textContent = show ? "隱藏" : "顯示";
  toggleAccountPasswordInput.setAttribute("aria-pressed", show ? "true" : "false");
});

accountVaultForm?.addEventListener("submit", async event => {
  event.preventDefault();
  const ok = await unlockAccountVault(accountVaultPassword?.value || "");
  if (ok && accountVaultPassword) { accountVaultPassword.value = ""; switchAccountView("list",{scroll:false}); }
});

lockAccountBtn?.addEventListener("click", lockAccountVault);
forgotMasterPasswordBtn?.addEventListener("click", resetEncryptedAccountVault);

changeMasterPasswordBtn?.addEventListener("click", () => {
  if (!accountVaultUnlocked) {
    setAccountVaultStatus("請先解鎖帳號資料，再更改主密碼。", "error");
    return;
  }
  changeMasterPasswordForm?.classList.contains("hidden")
    ? showChangeMasterPasswordForm()
    : hideChangeMasterPasswordForm();
});

cancelChangeMasterPasswordBtn?.addEventListener("click", hideChangeMasterPasswordForm);

changeMasterPasswordForm?.addEventListener("submit", async event => {
  event.preventDefault();
  await changeAccountMasterPassword(
    newMasterPassword?.value || "",
    confirmMasterPassword?.value || ""
  );
});

accountList?.addEventListener("change", event => {
  const checkbox = event.target.closest("[data-account-select]");
  if (!checkbox) return;
  const id = checkbox.dataset.accountSelect;
  if (checkbox.checked) selectedAccountIds.add(id);
  else selectedAccountIds.delete(id);
  updateAccountBulkToolbar();
});

accountList?.addEventListener("click", async event => {
  const selector = event.target.closest(".account-select-row, [data-account-select]");
  if (selector) {
    event.stopPropagation();
    return;
  }
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.accountAction;
  const id = button.dataset.id;
  const account = accounts.find(item => item.id === id);
  if (!account) return;

  if (action === "copy-user") return copyText(account.username, "帳號");
  if (action === "copy-password") return copyText(account.password, "密碼");

  if (action === "toggle-password" && account.password) {
    const row = accountList.querySelector(`[data-password-row="${CSS.escape(id)}"]`);
    if (!row) return;
    const isHidden = row.dataset.visible !== "true";
    row.dataset.visible = isHidden ? "true" : "false";
    row.textContent = isHidden ? `密碼：${account.password}` : "密碼：••••••••";
    button.textContent = isHidden ? "隱藏" : "顯示";
    return;
  }

  if (action === "edit") {
    accountFields.accountId.value = account.id;
    accountFields.service.value = account.service;
    accountFields.username.value = account.username;
    accountFields.password.value = account.password;
    if (accountFields.password) accountFields.password.type = "password";
    if (toggleAccountPasswordInput) {
      toggleAccountPasswordInput.textContent = "顯示";
      toggleAccountPasswordInput.setAttribute("aria-pressed", "false");
    }
    accountFields.url.value = account.url;
    accountFields.note.value = account.note;
    resetAccountBtn?.classList.remove("hidden");
    accountReturnScroll=window.scrollY;accountFormDirty=false;
    switchTab("accounts", { scroll: false });
    switchAccountView("form");
    return;
  }

  if (action === "delete") {
    const confirmed = await showAppConfirm(
      `確定要刪除「${account.service}」的帳號備忘嗎？`,
      { title: "刪除帳號備忘", type: "danger", confirmText: "刪除" }
    );
    if (!confirmed) return;
    accounts = accounts.filter(item => item.id !== id);
    selectedAccountIds.delete(id);
    if (!await saveEncryptedAccounts()) return;
    renderAccounts();
  }
});

selectAllAccounts?.addEventListener("change", event => {
  const filteredAccounts = getFilteredAccountsForSelection();
  if (event.target.checked) {
    filteredAccounts.forEach(account => selectedAccountIds.add(account.id));
  } else {
    filteredAccounts.forEach(account => selectedAccountIds.delete(account.id));
  }
  renderAccounts();
});

deleteSelectedAccountsBtn?.addEventListener("click", deleteSelectedAccounts);

resetAccountBtn?.addEventListener("click", returnFromAccountForm);

form?.addEventListener("invalid", openInvalidBillFormSection, true);

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (form.dataset.saving === "true") return;

  const scheduleType = getBillScheduleType(fields.billType.value);
  const monthlyPayment = scheduleType === "monthly";
  const creditCardBill = scheduleType === "credit-card";
  const explicitCycleDate = usesExplicitCycleDate();
  const recurringDay = monthlyPayment ? (explicitCycleDate ? Number(fields.dueDate.value.slice(-2)) : Number(fields.monthlyPaymentDay.value || 0)) : 0;
  const editingCard = cards.find(item => item.id === fields.cardId.value);
  const dueDateValue = explicitCycleDate ? fields.dueDate.value : monthlyPayment && editingCard?.billType === fields.billType.value && editingCard?.recurringDay === recurringDay
    ? editingCard.dueDate : monthlyPayment ? getNextDueDateFromDay(recurringDay) : fields.dueDate.value;
  if (!validateBillFormDates()) return;
  if (fields.billType.value === "insurance" && fields.coverageStartDate.value && fields.coverageEndDate.value && fields.coverageEndDate.value < fields.coverageStartDate.value) {
    await showAppAlert("保障迄日不能早於保障起日。", {type:"warning"}); return;
  }
  if (fields.planType.value === "installment" && (!Number.isInteger(Number(fields.currentPeriod.value)) || !Number.isInteger(Number(fields.totalPeriods.value)) || Number(fields.currentPeriod.value) < 1 || Number(fields.totalPeriods.value) > 1200 || Number(fields.currentPeriod.value) > Number(fields.totalPeriods.value))) {
    await showAppAlert("請確認本期介於第 1 期與總期數之間，總期數最多 1200 期。", { type: "warning" }); return;
  }
  if (fields.planType.value === "subscription" && (!isValidDateString(fields.subscriptionEndDate.value) || fields.subscriptionEndDate.value < dueDateValue)) {
    await showAppAlert("請設定訂閱到期日，且不得早於本期付款日。", { type: "warning" }); return;
  }
  const rentAmounts = normalizeBillType(fields.billType.value) === "rent" ? calculateRentTotalFromForm() : { base: 0, water: 0, electric: 0, total: fields.amount.value === "" ? 0 : normalizeMoneyInput(fields.amount.value) };

  const card = normalizeCard({
    trackingOnly: fields.trackingOnly.checked,
    coverageStartDate: fields.coverageStartDate.value,
    coverageEndDate: fields.coverageEndDate.value,
    leaseEndDate: fields.leaseEndDate.value,
    planType: fields.planType.value,
    totalPeriods: Number(fields.totalPeriods.value || 12),
    currentPeriod: Number(fields.currentPeriod.value || 1),
    subscriptionEndDate: fields.subscriptionEndDate.value,
    renewalRemindDays: Number(fields.renewalRemindDays.value || 0),
    id: fields.cardId.value || crypto.randomUUID(),
    billType: fields.billType.value,
    bankName: fields.bankName.value.trim(),
    cardName: fields.cardName.value.trim(),
    statementDate: creditCardBill ? fields.statementDate.value : "",
    dueDate: dueDateValue,
    recurringDay,
    amountPending: fields.amount.value.trim() === "",
    amount: normalizeBillType(fields.billType.value) === "rent" ? rentAmounts.total : (fields.amount.value === "" ? 0 : normalizeMoneyInput(fields.amount.value)),
    rentBaseAmount: normalizeBillType(fields.billType.value) === "rent" ? rentAmounts.base : 0,
    rentWaterAmount: normalizeBillType(fields.billType.value) === "rent" ? rentAmounts.water : 0,
    rentElectricAmount: normalizeBillType(fields.billType.value) === "rent" ? rentAmounts.electric : 0,
    amountMode: fields.amountMode.value,
    minimumAmount: creditCardBill ? normalizeMoneyInput(fields.minimumAmount.value) : 0,
    paymentMethod: fields.paymentMethod.value,
    billingMode: fields.billingMode.value,
    recurrenceInterval: fields.recurrenceInterval?.value || "monthly",
    customCycleMonths: fields.customCycleMonths?.value || 1,
    paymentAccount: fields.paymentAccount.value.trim(),
    remindDays: Number(fields.remindDays.value),
    note: fields.note.value.trim(),
    isPaid: false
  });

  if (!card) {
    showAppAlert(monthlyPayment ? "請確認名稱、每月付款日與提醒天數都已正確填寫。" : "請確認名稱、日期與提醒天數都已正確填寫。", { type: "warning", title: "資料未完整" });
    return;
  }

  const existing = cards.find(item => item.id === card.id);
  if (existing) {
    if (existing.billType === card.billType) {
      if ((monthlyPayment && !explicitCycleDate && existing.recurringDay === card.recurringDay) ||
          ((!monthlyPayment || explicitCycleDate) && fields.dueDate.value === existing.dueDate)) {
        card.dueDate = existing.dueDate;
        card.dueCycleDate = existing.dueCycleDate;
        card.dueDay = existing.dueDay;
      }
      if (card.statementDate === existing.statementDate) card.statementDay = existing.statementDay;
    }
    const changedBillDetails = existing.statementDate !== card.statementDate
      || existing.dueDate !== card.dueDate
      || Number(existing.recurringDay || 0) !== Number(card.recurringDay || 0)
      || normalizeRecurrenceInterval(existing.recurrenceInterval) !== normalizeRecurrenceInterval(card.recurrenceInterval)
      || normalizeCustomCycleMonths(existing.customCycleMonths) !== normalizeCustomCycleMonths(card.customCycleMonths)
      || Number(existing.amount || 0) !== Number(card.amount || 0)
      || Number(existing.rentBaseAmount || 0) !== Number(card.rentBaseAmount || 0)
      || Number(existing.rentWaterAmount || 0) !== Number(card.rentWaterAmount || 0)
      || Number(existing.rentElectricAmount || 0) !== Number(card.rentElectricAmount || 0)
      || normalizeAmountMode(existing.amountMode || getDefaultAmountMode(existing.billType)) !== normalizeAmountMode(card.amountMode)
      || Number(existing.minimumAmount || 0) !== Number(card.minimumAmount || 0);
    const changedPlan = existing.planType !== card.planType || existing.totalPeriods !== card.totalPeriods || existing.currentPeriod !== card.currentPeriod || existing.subscriptionEndDate !== card.subscriptionEndDate;
    if (existing.cycleCompleted && existing.planType === card.planType &&
        ((card.planType === "subscription" && card.subscriptionEndDate > existing.subscriptionEndDate) ||
         (card.planType === "installment" && card.totalPeriods > existing.totalPeriods && card.currentPeriod === existing.currentPeriod))) {
      const next = nextPlannedDates(existing);
      if (card.planType === "subscription" && next.due > card.subscriptionEndDate) {
        await showAppAlert(`下一期付款日為 ${next.due}，超過新的到期日。請確認續約到期日或改填實際付款日。`, { type: "warning" });
        return;
      }
      card.dueCycleDate = next.raw; card.dueDate = next.due;
      card.dueDay = existing.dueDay;
      if (isCreditCardBillType(card.billType)) card.statementDate = addMonthsToDate(existing.statementDate, getRecurrenceMonths(existing), existing.statementDay);
      if (card.planType === "installment") card.currentPeriod = existing.currentPeriod + 1;
    }
    const onlyAddedTerms = existing.planType === "none" && card.planType === "installment" && !changedBillDetails;
    card.isPaid = existing.isPaid && !changedBillDetails && (!changedPlan || onlyAddedTerms);
    card.cycleCompleted = existing.cycleCompleted && !changedBillDetails && !changedPlan;
    card.lastPaymentHistoryId = existing.lastPaymentHistoryId;
    card.lastPaidAt = existing.lastPaidAt;
    card.lastPaidSummary = existing.lastPaidSummary;
    card.googleCalendarEventId = existing.googleCalendarEventId || "";
    card.googleCalendarEventHtmlLink = existing.googleCalendarEventHtmlLink || "";
    card.googleCalendarSyncedAt = existing.googleCalendarSyncedAt || "";
    card.googleCalendarMode = existing.googleCalendarMode || "";
    card.googleCalendarDueDate = existing.googleCalendarDueDate || "";
    card.googleCalendarBillIds = existing.googleCalendarBillIds || [];
    cards = cards.map(item => item.id === card.id ? card : item);
  } else {
    cards.push(card);
  }

  form.dataset.saving = "true";
  const controls = [...form.elements].map(control => [control, control.disabled]);
  controls.forEach(([control]) => { control.disabled = true; });
  let saved;
  try {
    saved = await saveState();
  } finally {
    controls.forEach(([control, disabled]) => { control.disabled = disabled; });
    delete form.dataset.saving;
  }
  if (!saved) {
    cards = existing
      ? cards.map(item => item.id === card.id ? existing : item)
      : cards.filter(item => item.id !== card.id);
    return;
  }
  resetForm();
  render();
  returnFromBillForm();
  showAppToast(existing ? "帳單已更新。" : "帳單已新增。", "success");

  if (existing?.googleCalendarEventId) {
    try {
      await handleGoogleSyncAfterEdit(existing, card);
    } catch (error) {
      await showAppAlert(
        `帳單已儲存，但 Google 日曆同步失敗：${error.message || "請稍後再試。"}`,
        { type: "danger", title: "Google 日曆同步失敗" }
      );
    }
  }
});

clearMonthDueSelectionBtn?.addEventListener("click", () => {
  selectedMonthDueIds.clear();
  renderMonthDueList();
});

document.querySelector(".tab-shell")?.addEventListener("click", async event => {
  const homePayButton = event.target.closest("[data-home-pay-id]");
  if (homePayButton) {
    const card = cards.find(item => item.id === homePayButton.dataset.homePayId);
    if (!card) return;
    const updated = await confirmAndMarkCardPaid(card);
    if (!updated) return;
    render();
    return;
  }

  const homeAmountButton = event.target.closest("[data-home-amount-id]");
  if (homeAmountButton) {
    const card = cards.find(item => item.id === homeAmountButton.dataset.homeAmountId);
    if (card) await quickUpdateCardAmount(card);
    return;
  }

  const homeDetailButton = event.target.closest("[data-home-detail-id]");
  if (homeDetailButton) {
    const card = cards.find(item => item.id === homeDetailButton.dataset.homeDetailId);
    if (card) showBillDetail(card);
    return;
  }

  const filterChip = event.target.closest("[data-bill-filter-chip]");
  if (filterChip) {
    const filter = filterChip.dataset.billFilterChip;
    activeDashboardFilter = filter === "all" ? "" : filter; paidGroupOpen=false;paidGroupOverride=null;
    if (filterSelect) filterSelect.value = "all";
    if(filter==="all"){clearBillFilters();return;}
    renderCards();
    return;
  }

  const monthDueButton = event.target.closest("[data-month-due-select]");
  if (monthDueButton) {
    const id = monthDueButton.dataset.monthDueSelect;
    if (selectedMonthDueIds.has(id)) selectedMonthDueIds.delete(id);
    else selectedMonthDueIds.add(id);
    monthDueButton.classList.toggle("selected", selectedMonthDueIds.has(id));
    monthDueButton.setAttribute("aria-pressed", selectedMonthDueIds.has(id) ? "true" : "false");
    const check = monthDueButton.querySelector(".month-due-check");
    if (check) check.textContent = selectedMonthDueIds.has(id) ? "✓" : "";
    updateMonthDueSelection(getCurrentMonthDueCards());
    return;
  }

  const dashboardButton = event.target.closest("[data-dashboard-filter]");
  if (dashboardButton) {
    const filter = dashboardButton.dataset.dashboardFilter;
    activeDashboardFilter = filter === "paid-month" ? "" : filter; paidGroupOpen=false;paidGroupOverride=null;
    if (filterSelect) filterSelect.value = "all";
    if (typeFilterSelect) typeFilterSelect.value = "all";
    if (searchInput) searchInput.value = ""; workspaceFilters={...V56.defaults};
    if (filter === "paid-month") {
      selectedHistoryMonth = getMonthKeyFromDate(new Date());
      isHistoryExpanded = false;
      renderHistory();
      switchHistoryView("detail", { scroll: true });
      return;
    }
    switchBillView("list",{scroll:false});
    renderCards();
    document.querySelector(".list-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const button = event.target.closest("[data-due-card-id]");
  if (!button) return;
  const id = button.dataset.dueCardId;
  const target = cardList?.querySelector(`[data-id="${CSS.escape(id)}"]`);
  if (target) {
    switchBillView("list");
    target.closest(".bill-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
    target.closest(".bill-card")?.classList.add("focus-flash");
    window.setTimeout(() => target.closest(".bill-card")?.classList.remove("focus-flash"), 1300);
  }
});

cardList.addEventListener("change", event => {
  const checkbox = event.target.closest("[data-bill-select]");
  if (!checkbox) return;
  const id = checkbox.dataset.billSelect;
  if (!id) return;
  if (checkbox.checked) selectedBillIds.add(id);
  else selectedBillIds.delete(id);
  cardList.querySelectorAll("[data-bill-select]").forEach(input => {
    if (input.dataset.billSelect === id) input.checked = checkbox.checked;
  });
  updateBillBulkToolbar(getFilteredCards());
});

selectAllBills?.addEventListener("change", () => {
  const visibleIds = getVisibleBillIds();
  if (selectAllBills.checked) visibleIds.forEach(id => selectedBillIds.add(id));
  else visibleIds.forEach(id => selectedBillIds.delete(id));
  renderCards();
});

markSelectedBillsPaidBtn?.addEventListener("click", markSelectedBillsPaid);
uploadSelectedBillsCalendarBtn?.addEventListener("click", uploadSelectedBillsToCalendar);
deleteSelectedBillsBtn?.addEventListener("click", deleteSelectedBills);

cardList.addEventListener("click", async event => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;
  const card = cards.find(item => item.id === id);
  if (!card) return;

  if (action === "quick-amount") {
    if(card.isPaid||card.cycleCompleted)return;
    await quickUpdateCardAmount(card);
    return;
  }
  if (action === "quick-rent-amount") {
    await quickUpdateRentPart(card, event.target.closest("button")?.dataset.rentPart || "base");
    return;
  }

  if (action === "detail") {
    showBillDetail(card);
    return;
  }

  if (action === "next-cycle") {
    const updated = await confirmAndMarkCardPaid(card);
    if (!updated) return;
    render();
    return;
  }

  if (action === "google-calendar") {
    await uploadToGoogleCalendar(card);
    return;
  }

  if (action === "delete") {
    const confirmed = await showAppConfirm(
      `確定要刪除「${getDisplayName(card)}」嗎？`,
      { title: "刪除帳單", type: "danger", confirmText: "刪除" }
    );
    if (!confirmed) return;
    try {
      const shouldContinueLocalDelete = await handleGoogleSyncAfterDelete({ ...card });
      if (!shouldContinueLocalDelete) return;
    } catch (error) {
      await showAppAlert(
        `Google 日曆同步失敗，尚未刪除帳單：${error.message || "請稍後再試。"}`,
        { type: "danger", title: "Google 日曆同步失敗" }
      );
      return;
    }
    const previousCards = cards;
    cards = cards.filter(item => item.id !== id);
    if (!await saveState()) { cards = previousCards; return false; }
    render();
    return;
  }

  if (action === "edit") { void editBill(card); return; }
  if(action==="duplicate"){void startDuplicateBill(card);return;}

  if (!await saveState()) return false;
  render();
});

tabButtons.forEach(button => {
  button.addEventListener("click", () => switchTab(button.dataset.tab));
});

filterSelect.addEventListener("change", () => { activeDashboardFilter = ""; paidGroupOpen=false;paidGroupOverride=null;renderCards(); });
typeFilterSelect?.addEventListener("change", () => { paidGroupOpen=false;paidGroupOverride=null;renderCards(); });
fields.billType?.addEventListener("change", () => {
  const type = fields.billType.value;
  fields.planType.value = ["loan", "shopping-installment"].includes(type) ? "installment" : "none";
  fields.currentPeriod.value = "1";
  fields.totalPeriods.value = "";
  fields.trackingOnly.checked = false;
  fields.billingMode.value = ["education", "tax", "other"].includes(type) ? "manual" : "recurring";
  fields.recurrenceInterval.value = type === "vehicle-fee" ? "yearly" : "monthly";
  updateBillFormMode();
});
fields.statementDate?.addEventListener("change", updateDateInputConstraints);
fields.dueDate?.addEventListener("change", validateBillFormDates);
fields.billingMode?.addEventListener("change", () => updateBillFormMode({ preserveAmountMode: true }));
fields.recurrenceInterval?.addEventListener("change", () => updateBillFormMode({ preserveAmountMode: true }));
fields.customCycleMonths?.addEventListener("input", () => updateBillFormMode({ preserveAmountMode: true }));
[fields.amount, fields.rentWaterAmount, fields.rentElectricAmount, fields.minimumAmount].forEach(input => {
  input?.addEventListener("focus", () => unformatMoneyInputElement(input));
  input?.addEventListener("blur", () => {
    formatMoneyInputElement(input);
    renderRentTotalPreview();
  });
  input?.addEventListener("input", renderRentTotalPreview);
});
searchInput.addEventListener("input", () => { paidGroupOpen=false;paidGroupOverride=null;renderCards(); });
resetBtn.addEventListener("click", leaveBillEditor);
exportBtn.addEventListener("click", exportData);
backupNowBtn?.addEventListener("click", exportData);
saveGoogleClientIdBtn?.addEventListener("click", saveGoogleCalendarClientId);
disconnectGoogleCalendarBtn?.addEventListener("click", disconnectGoogleCalendar);
backupToGoogleDriveBtn?.addEventListener("click", backupToGoogleDrive);
restoreFromGoogleDriveBtn?.addEventListener("click", restoreFromGoogleDrive);
importBtn.addEventListener("click", () => importFile.click());
importFile.addEventListener("change", event => {
  const file = event.target.files?.[0];
  if (file) importData(file);
});

notifyBtn?.addEventListener("click", requestNotificationPermission);
testNotifyBtn?.addEventListener("click", () => showPaymentNotification("測試通知", "房租今天截止｜金額：$10,000｜方式：手動繳費｜帳戶：中信活存｜備註：匯款給房東", "payment-manager-test"));

historyMonthInput?.addEventListener("change", event => {
  selectedHistoryMonth = normalizeHistoryMonthKey(event.target.value);
  isHistoryExpanded = false;
  renderHistory();
});

historyPrevMonthBtn?.addEventListener("click", () => {
  selectedHistoryMonth = shiftMonthKey(selectedHistoryMonth, -1);
  isHistoryExpanded = false;
  renderHistory();
});

historyNextMonthBtn?.addEventListener("click", () => {
  selectedHistoryMonth = shiftMonthKey(selectedHistoryMonth, 1);
  isHistoryExpanded = false;
  renderHistory();
});

historyCurrentMonthBtn?.addEventListener("click", () => {
  selectedHistoryMonth = getMonthKeyFromDate(new Date());
  isHistoryExpanded = false;
  renderHistory();
});

toggleHistoryBtn?.addEventListener("click", () => {
  isHistoryExpanded = !isHistoryExpanded;
  renderHistory();
});

clearHistoryBtn.addEventListener("click", async () => {
  if (history.length === 0) return;
  const confirmed = await showAppConfirm(
    "確定要清除所有繳費紀錄嗎？卡片資料不會被刪除。",
    { title: "清除繳費紀錄", type: "danger", confirmText: "清除" }
  );
  if (!confirmed) return;
  const previousHistory = history;
  history = [];
  isHistoryExpanded = false;
  if (!await saveState()) { history=previousHistory;render();return false; }
  render();
});

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    await navigator.serviceWorker.register("service-worker.js");
    updateNotificationButtons();
    checkDueNotifications();
  });
}

  updateNotificationButtons();
  updateAccountVaultUI();
  updateBillFormMode();
  setInterval(() => checkDueNotifications(), 60 * 60 * 1000);
  render();
}

async function initializeApp() {
  // Authentication and explicit first-device migration complete before the app becomes usable.
  const cloudState = await window.PaymentCloud.bootstrap({
    readLegacy: loadState,
    claimLegacy: claimLegacyState,
    validateCloud: state => { validateLoadState(state); },
    defaultSettings,
    encrypt: encryptAccountsData,
    cache: (payload, reason) => idbSet(MAIN_STATE_ID, payload, reason),
    putLocal: (id, value) => idbSet(id, value),
    getLocal: id => idbGet(id),
    drainWrites: () => saveState.lastSavePromise,
    confirm: showAppConfirm,
    toast: showAppToast
  });
  loadedState = normalizeState(cloudState);
  cards = loadedState.cards;
  history = loadedState.history;
  encryptedAccounts = loadedState.encryptedAccounts || null;
  settings = loadedState.settings;
  if (!settings.googleClientId) settings.googleClientId = window.PaymentCloud.configuredClientId();
  legacyAccounts = loadedState.legacyAccounts || [];
  setupEventListeners();
  void checkDueNotifications();
}


document.querySelector("#tab-todo")?.addEventListener("click", event => {
  const button = event.target.closest("[data-plan-edit]");
  if (!button) return;
  const card = cards.find(item => item.id === button.dataset.planEdit);
  if (card) editBill(card);
});

initializeApp();
