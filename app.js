const taskStorageKey = "lifeAdminTasks";
const documentStorageKey = "lifeAdminDocuments";
const renewalStorageKey = "lifeAdminRenewals";
const deletedStorageKey = "lifeAdminDeleted";
const defaultTasks = [
  {
    id: "task-car-insurance",
    title: "Renew car insurance quote",
    detail: "Compare the new premium with the old policy and decide before the quote expires.",
    due: "Today",
    tag: "Renewal",
    kind: "urgent",
  },
  {
    id: "task-passport-backup",
    title: "Find passport scan backup",
    detail: "Current vault record is missing a cloud backup location and emergency contact access.",
    due: "2 days",
    tag: "Document",
    kind: "urgent",
  },
  {
    id: "task-design-subscription",
    title: "Cancel unused design subscription",
    detail: "Last opened 74 days ago. Confirm export access before cancellation.",
    due: "May 15",
    tag: "Money",
    kind: "money",
  },
  {
    id: "task-landlord-renewal",
    title: "Ask landlord about lease renewal",
    detail: "Waiting on renewal terms, rent increase, and signature deadline.",
    due: "Waiting for reply",
    tag: "Housing",
    kind: "waiting",
  },
  {
    id: "task-health-appointment",
    title: "Schedule annual health appointment",
    detail: "Pick a morning slot, confirm insurance card, and add pre-visit forms to vault.",
    due: "Friday",
    tag: "Health",
    kind: "urgent",
  },
  {
    id: "task-tax-receipts",
    title: "Archive tax receipt bundle",
    detail: "Move April receipts into the 2026 tax folder and mark the missing invoice.",
    due: "Next week",
    tag: "Finance",
    kind: "money",
  },
];
const defaultDocuments = [
  {
    id: "doc-passport-scan",
    name: "Passport scan",
    type: "Identity",
    status: "missing",
    expires: "June 2028",
    backup: "Not confirmed",
    action: "Upload a clear scan and add emergency access instructions.",
  },
  {
    id: "doc-apartment-lease",
    name: "Apartment lease",
    type: "Housing",
    status: "expiring",
    expires: "August 2026",
    backup: "Google Drive / Housing",
    action: "Confirm renewal terms and save the signed copy.",
  },
  {
    id: "doc-car-insurance",
    name: "Car insurance policy",
    type: "Insurance",
    status: "safe",
    expires: "May 2027",
    backup: "Drive / Insurance / Auto",
    action: "Keep confirmation number with renewal receipt.",
  },
  {
    id: "doc-laptop-warranty",
    name: "Laptop warranty receipt",
    type: "Warranty",
    status: "safe",
    expires: "November 2026",
    backup: "Drive / Receipts / Electronics",
    action: "Add serial number photo if repair support is needed.",
  },
];
const defaultRenewals = [
  {
    id: "renewal-car-insurance",
    name: "Car insurance quote",
    category: "Insurance",
    risk: "high",
    due: "May 30",
    days: "7",
    action: "Compare the new premium with the old policy and choose coverage.",
  },
  {
    id: "renewal-apartment-lease",
    name: "Apartment lease renewal",
    category: "Housing",
    risk: "medium",
    due: "June 12",
    days: "20",
    action: "Ask landlord for rent increase, lease length, and signature deadline.",
  },
  {
    id: "renewal-passport",
    name: "Passport renewal check",
    category: "Identity",
    risk: "low",
    due: "June 2028",
    days: "730+",
    action: "Confirm expiry date and keep renewal instructions in the vault.",
  },
  {
    id: "renewal-cloud-storage",
    name: "Cloud storage annual plan",
    category: "Subscription",
    risk: "medium",
    due: "June 3",
    days: "11",
    action: "Check storage usage before the yearly plan renews.",
  },
];

let tasks = loadTasks();
let documents = loadDocuments();
let renewals = loadRenewals();
let deletedItems = loadDeletedItems();
let activeFilter = "all";

const taskList = document.querySelector("#taskList");
const filterButtons = document.querySelectorAll(".filter-pill");
const filterGroup = document.querySelector("#filterGroup");
const noteInput = document.querySelector("#noteInput");
const parseBtn = document.querySelector("#parseBtn");
const captureBtn = document.querySelector("#captureBtn");
const parsedOutput = document.querySelector("#parsedOutput");
const navItems = document.querySelectorAll(".nav-item");
const taskForm = document.querySelector("#taskForm");
const taskFormPanel = document.querySelector("#taskFormPanel");
const taskTitle = document.querySelector("#taskTitle");
const taskCategory = document.querySelector("#taskCategory");
const taskStatus = document.querySelector("#taskStatus");
const taskDue = document.querySelector("#taskDue");
const taskNotes = document.querySelector("#taskNotes");
const documentVault = document.querySelector("#documentVault");
const renewalVault = document.querySelector("#renewalVault");
const deletedVault = document.querySelector("#deletedVault");
const documentFormPanel = document.querySelector("#documentFormPanel");
const documentForm = document.querySelector("#documentForm");
const documentName = document.querySelector("#documentName");
const documentType = document.querySelector("#documentType");
const documentStatus = document.querySelector("#documentStatus");
const documentExpiry = document.querySelector("#documentExpiry");
const documentBackup = document.querySelector("#documentBackup");
const documentAction = document.querySelector("#documentAction");
const renewalFormPanel = document.querySelector("#renewalFormPanel");
const renewalForm = document.querySelector("#renewalForm");
const renewalName = document.querySelector("#renewalName");
const renewalCategory = document.querySelector("#renewalCategory");
const renewalRisk = document.querySelector("#renewalRisk");
const renewalDue = document.querySelector("#renewalDue");
const renewalDays = document.querySelector("#renewalDays");
const renewalAction = document.querySelector("#renewalAction");
const dateLabel = document.querySelector("#dateLabel");
const pageTitle = document.querySelector("#pageTitle");
const boardEyebrow = document.querySelector("#boardEyebrow");
const boardTitle = document.querySelector("#boardTitle");
const insightBand = document.querySelector("#insightBand");
const deletedCount = document.querySelector("#deletedCount");
const statNodes = [
  {
    label: document.querySelector("#statOneLabel"),
    value: document.querySelector("#statOneValue"),
    copy: document.querySelector("#statOneCopy"),
  },
  {
    label: document.querySelector("#statTwoLabel"),
    value: document.querySelector("#statTwoValue"),
    copy: document.querySelector("#statTwoCopy"),
  },
  {
    label: document.querySelector("#statThreeLabel"),
    value: document.querySelector("#statThreeValue"),
    copy: document.querySelector("#statThreeCopy"),
  },
];

function loadTasks() {
  const savedTasks = localStorage.getItem(taskStorageKey);

  if (!savedTasks) {
    return defaultTasks.map((task) => ({ ...task }));
  }

  try {
    const parsedTasks = JSON.parse(savedTasks);
    return Array.isArray(parsedTasks)
      ? parsedTasks.map((task) => ({ ...task, id: task.id || createId("task") }))
      : defaultTasks.map((task) => ({ ...task }));
  } catch {
    return defaultTasks.map((task) => ({ ...task }));
  }
}

function saveTasks() {
  localStorage.setItem(taskStorageKey, JSON.stringify(tasks));
}

function loadDocuments() {
  const savedDocuments = localStorage.getItem(documentStorageKey);

  if (!savedDocuments) {
    return defaultDocuments.map((document) => ({ ...document }));
  }

  try {
    const parsedDocuments = JSON.parse(savedDocuments);
    return Array.isArray(parsedDocuments)
      ? parsedDocuments.map((document) => ({ ...document, id: document.id || createId("doc") }))
      : defaultDocuments.map((document) => ({ ...document }));
  } catch {
    return defaultDocuments.map((document) => ({ ...document }));
  }
}

function saveDocuments() {
  localStorage.setItem(documentStorageKey, JSON.stringify(documents));
}

function loadRenewals() {
  const savedRenewals = localStorage.getItem(renewalStorageKey);

  if (!savedRenewals) {
    return defaultRenewals.map((renewal) => ({ ...renewal }));
  }

  try {
    const parsedRenewals = JSON.parse(savedRenewals);
    return Array.isArray(parsedRenewals)
      ? parsedRenewals.map((renewal) => ({ ...renewal, id: renewal.id || createId("renewal") }))
      : defaultRenewals.map((renewal) => ({ ...renewal }));
  } catch {
    return defaultRenewals.map((renewal) => ({ ...renewal }));
  }
}

function saveRenewals() {
  localStorage.setItem(renewalStorageKey, JSON.stringify(renewals));
}

function loadDeletedItems() {
  const savedDeletedItems = localStorage.getItem(deletedStorageKey);

  if (!savedDeletedItems) {
    return [];
  }

  try {
    const parsedDeletedItems = JSON.parse(savedDeletedItems);
    return Array.isArray(parsedDeletedItems) ? parsedDeletedItems : [];
  } catch {
    return [];
  }
}

function saveDeletedItems() {
  localStorage.setItem(deletedStorageKey, JSON.stringify(deletedItems));
  updateDeletedCount();
}

function updateDeletedCount() {
  deletedCount.textContent = deletedItems.length;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const panelViews = {
  dashboard: {
    title: "Today’s admin load is manageable.",
    eyebrow: "Operations Board",
    boardTitle: "Active life workflows",
    filter: "all",
    stats: [
      ["Needs attention", "4", "Deadlines, renewals, and unresolved asks due this week."],
      ["Protected", "83%", "Essential records have owners, dates, and recovery paths."],
      ["Leak watch", "$46", "Potential monthly waste from forgotten subscriptions."],
    ],
    insights: [
      ["01", "Document Vault", "Track IDs, leases, policies, certificates, receipts, warranties, and where each backup lives."],
      ["02", "Renewal Radar", "Catch renewals before the panic window: insurance, licenses, contracts, subscriptions, and forms."],
      ["03", "Decision Trail", "Keep the reason behind important choices so future you can understand what past you decided."],
    ],
  },
  inbox: {
    title: "Your loose ends are ready for triage.",
    eyebrow: "Inbox",
    boardTitle: "Unsorted captures and follow-ups",
    filter: "waiting",
    stats: [
      ["Unsorted notes", "5", "Messy reminders that need an owner, category, or next action."],
      ["Waiting on others", "2", "Open loops where someone else needs to reply or confirm."],
      ["Can process now", "3", "Items clear enough to convert into real workflows today."],
    ],
    insights: [
      ["A", "Capture First", "Drop in rough reminders without deciding the perfect category immediately."],
      ["B", "Clarify Owner", "Mark whether the next move belongs to you, another person, or a service provider."],
      ["C", "Promote To Workflow", "Turn important notes into document, renewal, money, or health workflows."],
    ],
  },
  documents: {
    title: "Your important records need fewer hiding places.",
    eyebrow: "Document Vault",
    boardTitle: "Records that need backup or review",
    filter: "urgent",
    stats: [
      ["Tracked records", "18", "IDs, policies, leases, receipts, warranties, and tax files."],
      ["Missing backup", "3", "Important files without a confirmed recovery location."],
      ["Expiring soon", "2", "Documents that need attention in the next 30 days."],
    ],
    insights: [
      ["ID", "Identity", "Passports, licenses, visas, school records, and emergency identity backups."],
      ["HOME", "Housing", "Leases, rent receipts, utility records, deposits, and maintenance proof."],
      ["TAX", "Finance", "Tax forms, major receipts, insurance policies, and warranty documents."],
    ],
  },
  renewals: {
    title: "Renewals are easier before they become emergencies.",
    eyebrow: "Renewal Radar",
    boardTitle: "Upcoming deadlines and quote windows",
    filter: "urgent",
    stats: [
      ["Upcoming", "7", "Known renewals across insurance, housing, health, and subscriptions."],
      ["Due this week", "2", "Items that should be handled before the weekend."],
      ["Needs quote", "1", "Renewal where comparing options could save money."],
    ],
    insights: [
      ["7D", "Panic Window", "Anything inside seven days gets pushed to the top of the board."],
      ["30D", "Compare Window", "Insurance, contracts, and annual plans need time to compare options."],
      ["DONE", "Proof Saved", "Completed renewals should store confirmation numbers and documents."],
    ],
  },
  money: {
    title: "Small leaks are easier to stop when they are visible.",
    eyebrow: "Money Desk",
    boardTitle: "Bills, subscriptions, and spending leaks",
    filter: "money",
    stats: [
      ["Monthly leak", "$46", "Estimated waste from subscriptions that may no longer be useful."],
      ["Review items", "9", "Bills, renewals, receipts, and subscriptions to inspect."],
      ["Can cancel", "2", "Services that look unused or duplicated."],
    ],
    insights: [
      ["SUB", "Subscriptions", "Track cost, billing date, last used date, and cancellation notes."],
      ["BILL", "Bills", "Keep recurring bills visible before due dates and late fees."],
      ["SAVE", "Savings Log", "Record cancelled services and negotiated renewals as portfolio-worthy metrics."],
    ],
  },
  deleted: {
    title: "Recently deleted items are recoverable.",
    eyebrow: "Recently Deleted",
    boardTitle: "Restore or permanently remove items",
    filter: "all",
    stats: [
      ["Recoverable", "0", "Tasks and document records waiting in recently deleted."],
      ["Tasks", "0", "Deleted workflow items that can still be restored."],
      ["Documents", "0", "Deleted vault records that can still be restored."],
    ],
    insights: [
      ["UNDO", "Restore", "Bring a deleted task or document back to its original section."],
      ["CLEAR", "Permanent Delete", "Remove an item completely once you are sure it is no longer needed."],
      ["SAFE", "Soft Delete", "Completed work leaves the main board without disappearing immediately."],
    ],
  },
};

function renderTasks(filter = "all") {
  activeFilter = filter;
  taskList.classList.remove("hidden");
  documentVault.classList.add("hidden");
  renewalVault.classList.add("hidden");
  deletedVault.classList.add("hidden");
  const visibleTasks = filter === "all" ? tasks : tasks.filter((task) => task.kind === filter);

  if (!visibleTasks.length) {
    taskList.innerHTML = `
      <article class="empty-state">
        <strong>No tasks in this view yet.</strong>
        <p>Add a task or switch filters to see other workflows.</p>
      </article>
    `;
    return;
  }

  taskList.innerHTML = visibleTasks
    .map(
      (task) => `
        <article class="task-row" data-kind="${task.kind}">
          <span class="task-rail" aria-hidden="true"></span>
          <div>
            <div class="task-title">
              <strong>${escapeHtml(task.title)}</strong>
              <span class="tag">${escapeHtml(task.tag)}</span>
            </div>
            <p>${escapeHtml(task.detail)}</p>
          </div>
          <div class="row-actions">
            <span class="due-date">${escapeHtml(task.due)}</span>
            <button class="delete-button" data-delete-task="${escapeHtml(task.id)}" aria-label="Delete ${escapeHtml(task.title)}">
              Delete
            </button>
          </div>
        </article>
      `,
    )
    .join("");
}

function formatStatus(status) {
  const labels = {
    safe: "Safe",
    missing: "Missing backup",
    expiring: "Expiring soon",
  };

  return labels[status] || status;
}

function renderDocuments() {
  taskList.classList.add("hidden");
  documentVault.classList.remove("hidden");
  renewalVault.classList.add("hidden");
  deletedVault.classList.add("hidden");

  if (!documents.length) {
    documentVault.innerHTML = `
      <article class="empty-state">
        <strong>No documents yet.</strong>
        <p>Add a passport, lease, policy, receipt, or warranty record.</p>
      </article>
    `;
    return;
  }

  documentVault.innerHTML = documents
    .map(
      (document) => `
        <article class="document-card" data-status="${escapeHtml(document.status)}">
          <header>
            <div>
              <h3>${escapeHtml(document.name)}</h3>
              <p>${escapeHtml(document.action)}</p>
            </div>
            <div class="card-actions">
              <span class="status-badge">${escapeHtml(formatStatus(document.status))}</span>
              <button class="delete-button" data-delete-document="${escapeHtml(document.id)}" aria-label="Delete ${escapeHtml(document.name)}">
                Delete
              </button>
            </div>
          </header>
          <div class="document-meta">
            <div>
              <span>Type</span>
              <strong>${escapeHtml(document.type)}</strong>
            </div>
            <div>
              <span>Expires</span>
              <strong>${escapeHtml(document.expires)}</strong>
            </div>
          </div>
          <div class="document-meta">
            <div>
              <span>Backup</span>
              <strong>${escapeHtml(document.backup)}</strong>
            </div>
            <div>
              <span>Risk</span>
              <strong>${escapeHtml(formatStatus(document.status))}</strong>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function formatRisk(risk) {
  const labels = {
    high: "High risk",
    medium: "Medium risk",
    low: "Low risk",
  };

  return labels[risk] || risk;
}

function renderRenewals() {
  taskList.classList.add("hidden");
  documentVault.classList.add("hidden");
  renewalVault.classList.remove("hidden");
  deletedVault.classList.add("hidden");

  if (!renewals.length) {
    renewalVault.innerHTML = `
      <article class="empty-state">
        <strong>No renewals yet.</strong>
        <p>Add insurance, lease, subscription, ID, or health renewal deadlines.</p>
      </article>
    `;
    return;
  }

  renewalVault.innerHTML = renewals
    .map(
      (renewal) => `
        <article class="document-card renewal-card" data-status="${escapeHtml(renewal.risk)}">
          <header>
            <div>
              <h3>${escapeHtml(renewal.name)}</h3>
              <p>${escapeHtml(renewal.action)}</p>
            </div>
            <div class="card-actions">
              <span class="status-badge">${escapeHtml(formatRisk(renewal.risk))}</span>
              <button class="delete-button" data-delete-renewal="${escapeHtml(renewal.id)}" aria-label="Delete ${escapeHtml(renewal.name)}">
                Delete
              </button>
            </div>
          </header>
          <div class="document-meta">
            <div>
              <span>Category</span>
              <strong>${escapeHtml(renewal.category)}</strong>
            </div>
            <div>
              <span>Due</span>
              <strong>${escapeHtml(renewal.due)}</strong>
            </div>
          </div>
          <div class="document-meta">
            <div>
              <span>Days left</span>
              <strong>${escapeHtml(renewal.days)}</strong>
            </div>
            <div>
              <span>Risk</span>
              <strong>${escapeHtml(formatRisk(renewal.risk))}</strong>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderDeletedItems() {
  taskList.classList.add("hidden");
  documentVault.classList.add("hidden");
  renewalVault.classList.add("hidden");
  deletedVault.classList.remove("hidden");

  if (!deletedItems.length) {
    deletedVault.innerHTML = `
      <article class="empty-state">
        <strong>Nothing recently deleted.</strong>
        <p>Deleted tasks and documents will appear here so you can restore them.</p>
      </article>
    `;
    return;
  }

  deletedVault.innerHTML = deletedItems
    .map((item) => {
      const isTask = item.type === "task";
      const isRenewal = item.type === "renewal";
      const title = isTask ? item.data.title : item.data.name;
      const detail = isTask ? item.data.detail : item.data.action;
      const meta = isTask
        ? `${item.data.tag} / ${item.data.due}`
        : isRenewal
          ? `${item.data.category} / ${item.data.due}`
          : `${item.data.type} / ${item.data.expires}`;
      const itemLabel = isTask ? "Task" : isRenewal ? "Renewal" : "Document";

      return `
        <article class="document-card deleted-card" data-status="${isTask ? "missing" : escapeHtml(item.data.status || item.data.risk)}">
          <header>
            <div>
              <h3>${escapeHtml(title)}</h3>
              <p>${escapeHtml(detail)}</p>
            </div>
            <span class="status-badge">${itemLabel}</span>
          </header>
          <div class="document-meta">
            <div>
              <span>Deleted</span>
              <strong>${escapeHtml(item.deletedAt)}</strong>
            </div>
            <div>
              <span>Details</span>
              <strong>${escapeHtml(meta)}</strong>
            </div>
          </div>
          <div class="deleted-actions">
            <button class="restore-button" data-restore-item="${escapeHtml(item.id)}">Restore</button>
            <button class="delete-button" data-remove-item="${escapeHtml(item.id)}">Delete forever</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function setActiveFilter(filter) {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
}

function addTask(event) {
  event.preventDefault();

  const title = taskTitle.value.trim();

  if (!title) {
    taskTitle.focus();
    return;
  }

  const newTask = {
    id: createId("task"),
    title,
    detail: taskNotes.value.trim() || "No extra notes yet.",
    due: taskDue.value.trim() || "No due date",
    tag: taskCategory.value,
    kind: taskStatus.value,
  };

  tasks = [newTask, ...tasks];
  saveTasks();
  taskForm.reset();
  taskCategory.value = "Housing";
  taskStatus.value = "waiting";
  setActiveFilter(newTask.kind);
  renderTasks(newTask.kind);
}

function addDocument(event) {
  event.preventDefault();

  const name = documentName.value.trim();

  if (!name) {
    documentName.focus();
    return;
  }

  const newDocument = {
    id: createId("doc"),
    name,
    type: documentType.value,
    status: documentStatus.value,
    expires: documentExpiry.value.trim() || "No expiry",
    backup: documentBackup.value.trim() || "Not confirmed",
    action: documentAction.value.trim() || "No next action yet.",
  };

  documents = [newDocument, ...documents];
  saveDocuments();
  documentForm.reset();
  documentType.value = "Identity";
  documentStatus.value = "missing";
  renderDocuments();
}

function addRenewal(event) {
  event.preventDefault();

  const name = renewalName.value.trim();

  if (!name) {
    renewalName.focus();
    return;
  }

  const newRenewal = {
    id: createId("renewal"),
    name,
    category: renewalCategory.value,
    risk: renewalRisk.value,
    due: renewalDue.value.trim() || "No due date",
    days: renewalDays.value.trim() || "Unknown",
    action: renewalAction.value.trim() || "No next action yet.",
  };

  renewals = [newRenewal, ...renewals];
  saveRenewals();
  renewalForm.reset();
  renewalCategory.value = "Insurance";
  renewalRisk.value = "high";
  renderRenewals();
}

function deleteTask(taskId) {
  const deletedTask = tasks.find((task) => task.id === taskId);

  if (!deletedTask) {
    return;
  }

  deletedItems = [
    {
      id: createId("deleted"),
      type: "task",
      deletedAt: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date()),
      data: deletedTask,
    },
    ...deletedItems,
  ];
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  saveDeletedItems();
  renderTasks(activeFilter);
}

function deleteDocument(documentId) {
  const deletedDocument = documents.find((document) => document.id === documentId);

  if (!deletedDocument) {
    return;
  }

  deletedItems = [
    {
      id: createId("deleted"),
      type: "document",
      deletedAt: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date()),
      data: deletedDocument,
    },
    ...deletedItems,
  ];
  documents = documents.filter((document) => document.id !== documentId);
  saveDocuments();
  saveDeletedItems();
  renderDocuments();
}

function deleteRenewal(renewalId) {
  const deletedRenewal = renewals.find((renewal) => renewal.id === renewalId);

  if (!deletedRenewal) {
    return;
  }

  deletedItems = [
    {
      id: createId("deleted"),
      type: "renewal",
      deletedAt: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date()),
      data: deletedRenewal,
    },
    ...deletedItems,
  ];
  renewals = renewals.filter((renewal) => renewal.id !== renewalId);
  saveRenewals();
  saveDeletedItems();
  renderRenewals();
}

function restoreDeletedItem(deletedId) {
  const item = deletedItems.find((deletedItem) => deletedItem.id === deletedId);

  if (!item) {
    return;
  }

  if (item.type === "task") {
    tasks = [item.data, ...tasks];
    saveTasks();
  } else if (item.type === "renewal") {
    renewals = [item.data, ...renewals];
    saveRenewals();
  } else {
    documents = [item.data, ...documents];
    saveDocuments();
  }

  deletedItems = deletedItems.filter((deletedItem) => deletedItem.id !== deletedId);
  saveDeletedItems();
  renderDeletedItems();
}

function permanentlyDeleteItem(deletedId) {
  deletedItems = deletedItems.filter((deletedItem) => deletedItem.id !== deletedId);
  saveDeletedItems();
  renderDeletedItems();
}

function renderInsights(insights) {
  insightBand.innerHTML = insights
    .map(
      ([number, title, copy]) => `
        <article>
          <span class="module-icon">${number}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `,
    )
    .join("");
}

function renderPanel(panelName) {
  const panel = panelViews[panelName] || panelViews.dashboard;
  const isDocuments = panelName === "documents";
  const isRenewals = panelName === "renewals";
  const isDeleted = panelName === "deleted";
  const deletedTaskCount = deletedItems.filter((item) => item.type === "task").length;
  const deletedRecordCount = deletedItems.filter((item) => item.type !== "task").length;

  pageTitle.textContent = panel.title;
  boardEyebrow.textContent = panel.eyebrow;
  boardTitle.textContent = panel.boardTitle;
  taskFormPanel.classList.toggle("hidden", isDocuments || isRenewals || isDeleted);
  documentFormPanel.classList.toggle("hidden", !isDocuments || isRenewals || isDeleted);
  renewalFormPanel.classList.toggle("hidden", !isRenewals || isDocuments || isDeleted);
  filterGroup.classList.toggle("hidden", isDocuments || isRenewals || isDeleted);

  if (isDeleted) {
    panel.stats = [
      ["Recoverable", String(deletedItems.length), "Tasks, renewals, and document records waiting in recently deleted."],
      ["Tasks", String(deletedTaskCount), "Deleted workflow items that can still be restored."],
      ["Records", String(deletedRecordCount), "Deleted renewal and vault records that can still be restored."],
    ];
  }

  panel.stats.forEach(([label, value, copy], index) => {
    statNodes[index].label.textContent = label;
    statNodes[index].value.textContent = value;
    statNodes[index].copy.textContent = copy;
  });

  setActiveFilter(panel.filter);
  if (isDeleted) {
    renderDeletedItems();
  } else if (isRenewals) {
    renderRenewals();
  } else if (isDocuments) {
    renderDocuments();
  } else {
    renderTasks(panel.filter);
  }
  renderInsights(panel.insights);
}

function parseMessyNote() {
  const note = noteInput.value.trim();

  if (!note) {
    parsedOutput.innerHTML = `
      <strong>Try this sample note</strong>
      <span>"Need to call insurance, upload passport copy, and cancel the old app before Friday."</span>
    `;
    noteInput.value = "Need to call insurance, upload passport copy, and cancel the old app before Friday.";
    return;
  }

  const lower = note.toLowerCase();
  const actions = [];

  if (lower.includes("insurance") || lower.includes("renew")) {
    actions.push("Create renewal task with a due date and comparison checklist.");
  }

  if (lower.includes("passport") || lower.includes("license") || lower.includes("document")) {
    actions.push("Add document-vault item and request a backup location.");
  }

  if (lower.includes("cancel") || lower.includes("subscription") || lower.includes("app")) {
    actions.push("Add money-leak review before the next billing cycle.");
  }

  if (lower.includes("call") || lower.includes("email") || lower.includes("ask")) {
    actions.push("Create follow-up task with owner, channel, and waiting status.");
  }

  const fallback = ["Extract deadline", "Identify owner", "Attach source note", "Choose next action"];
  const output = actions.length ? actions : fallback;

  parsedOutput.innerHTML = `
    <strong>${output.length} suggested actions</strong>
    <span>Source note saved to inbox draft.</span>
    <ul>${output.map((item) => `<li>${item}</li>`).join("")}</ul>
  `;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveFilter(button.dataset.filter);
    taskFormPanel.classList.remove("hidden");
    documentFormPanel.classList.add("hidden");
    renewalFormPanel.classList.add("hidden");
    filterGroup.classList.remove("hidden");
    renderTasks(button.dataset.filter);
  });
});

taskList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete-task]");

  if (!deleteButton) {
    return;
  }

  deleteTask(deleteButton.dataset.deleteTask);
});

documentVault.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete-document]");

  if (!deleteButton) {
    return;
  }

  deleteDocument(deleteButton.dataset.deleteDocument);
});

renewalVault.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete-renewal]");

  if (!deleteButton) {
    return;
  }

  deleteRenewal(deleteButton.dataset.deleteRenewal);
});

deletedVault.addEventListener("click", (event) => {
  const restoreButton = event.target.closest("[data-restore-item]");
  const removeButton = event.target.closest("[data-remove-item]");

  if (restoreButton) {
    restoreDeletedItem(restoreButton.dataset.restoreItem);
    return;
  }

  if (removeButton) {
    permanentlyDeleteItem(removeButton.dataset.removeItem);
  }
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");
    renderPanel(item.dataset.panel);
  });
});

parseBtn.addEventListener("click", parseMessyNote);
captureBtn.addEventListener("click", () => noteInput.focus());
taskForm.addEventListener("submit", addTask);
documentForm.addEventListener("submit", addDocument);
renewalForm.addEventListener("submit", addRenewal);

dateLabel.textContent = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());

updateDeletedCount();
renderPanel("dashboard");
