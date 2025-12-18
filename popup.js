// ===== State =====
let prompts = [];
let editingId = null;

// ===== DOM Elements =====
const promptsList = document.getElementById('promptsList');
const emptyState = document.getElementById('emptyState');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const promptNameInput = document.getElementById('promptName');
const promptContentInput = document.getElementById('promptContent');
const searchInput = document.getElementById('searchInput');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  loadPrompts();
  setupEventListeners();
});

// ===== Event Listeners =====
function setupEventListeners() {
  // Add button
  document.getElementById('addPromptBtn').addEventListener('click', () => {
    openModal();
  });

  // Modal controls
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('cancelBtn').addEventListener('click', closeModal);
  document.getElementById('saveBtn').addEventListener('click', savePrompt);

  // Close modal on overlay click
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Search functionality
  searchInput.addEventListener('input', (e) => {
    renderPrompts(e.target.value);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('visible')) {
      closeModal();
    }
    if (e.key === 'Enter' && e.ctrlKey && modalOverlay.classList.contains('visible')) {
      savePrompt();
    }
  });

  // Event delegation for prompt cards
  promptsList.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const card = btn.closest('.prompt-card');
    if (!card) return;

    const id = card.dataset.id;

    if (btn.classList.contains('btn-copy')) {
      copyPrompt(id, btn);
    } else if (btn.classList.contains('btn-edit')) {
      editPrompt(id);
    } else if (btn.classList.contains('btn-delete')) {
      deletePrompt(id);
    }
  });
}

// ===== Storage Functions =====
function loadPrompts() {
  chrome.storage.local.get(['prompts'], (result) => {
    prompts = result.prompts || [];
    renderPrompts();
  });
}

function savePromptsToStorage() {
  chrome.storage.local.set({ prompts });
}

// ===== Render Functions =====
function renderPrompts(searchQuery = '') {
  const filteredPrompts = searchQuery
    ? prompts.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : prompts;

  if (filteredPrompts.length === 0) {
    promptsList.innerHTML = '';
    emptyState.classList.add('visible');
    return;
  }

  emptyState.classList.remove('visible');

  promptsList.innerHTML = filteredPrompts.map(prompt => `
    <div class="prompt-card" data-id="${prompt.id}">
      <span class="prompt-title">${escapeHtml(prompt.title)}</span>
      <div class="prompt-actions">
        <button class="btn-action btn-copy" title="Copy to clipboard">Copy</button>
        <button class="btn-action btn-edit" title="Edit">Edit</button>
        <button class="btn-action btn-delete" title="Delete">Del</button>
      </div>
    </div>
  `).join('');
}

// ===== Modal Functions =====
function openModal(id = null) {
  editingId = id;

  if (id) {
    const prompt = prompts.find(p => p.id === id);
    if (prompt) {
      modalTitle.textContent = 'Edit Prompt';
      promptNameInput.value = prompt.title;
      promptContentInput.value = prompt.content;
    }
  } else {
    modalTitle.textContent = 'Add New Prompt';
    promptNameInput.value = '';
    promptContentInput.value = '';
  }

  modalOverlay.classList.add('visible');
  promptNameInput.focus();
}

function closeModal() {
  modalOverlay.classList.remove('visible');
  editingId = null;
  promptNameInput.value = '';
  promptContentInput.value = '';
}

// ===== CRUD Operations =====
function savePrompt() {
  const title = promptNameInput.value.trim();
  const content = promptContentInput.value.trim();

  if (!title) {
    promptNameInput.focus();
    showToast('Please enter a title');
    return;
  }

  if (!content) {
    promptContentInput.focus();
    showToast('Please enter prompt content');
    return;
  }

  if (editingId) {
    // Update existing prompt
    const index = prompts.findIndex(p => p.id === editingId);
    if (index !== -1) {
      prompts[index] = {
        ...prompts[index],
        title,
        content,
        updatedAt: Date.now()
      };
    }
    showToast('Prompt updated');
  } else {
    // Create new prompt
    const newPrompt = {
      id: generateId(),
      title,
      content,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    prompts.unshift(newPrompt);
    showToast('Prompt saved');
  }

  savePromptsToStorage();
  renderPrompts(searchInput.value);
  closeModal();
}

function editPrompt(id) {
  openModal(id);
}

function deletePrompt(id) {
  prompts = prompts.filter(p => p.id !== id);
  savePromptsToStorage();
  renderPrompts(searchInput.value);
  showToast('Prompt deleted');
}

function copyPrompt(id, btn) {
  const prompt = prompts.find(p => p.id === id);
  if (!prompt) return;

  navigator.clipboard.writeText(prompt.content).then(() => {
    // Visual feedback
    if (btn) {
      btn.classList.add('copied');
      btn.textContent = 'Copied!';

      setTimeout(() => {
        btn.classList.remove('copied');
        btn.textContent = 'Copy';
      }, 1500);
    }

    showToast('Copied to clipboard');
  }).catch(err => {
    console.error('Failed to copy:', err);
    showToast('Failed to copy');
  });
}

// ===== Helper Functions =====
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Create new toast
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('visible');
  });

  // Auto-hide
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}
