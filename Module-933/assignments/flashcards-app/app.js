// Accessibility Utilities
function announce(message, priority = 'polite') {
  const announcer = document.getElementById('status-announcements');
  if (announcer) {
    announcer.setAttribute('aria-live', priority);
    announcer.textContent = message;
  }
}

// Modal Component with enhanced accessibility
class Modal {
  constructor(modalId) {
    this.modal = document.getElementById(modalId);
    this.closeBtn = this.modal.querySelector('.close');
    this.opener = null;
    this.previousActiveElement = null;

    this.init();
  }

  init() {
    this.closeBtn.addEventListener('click', () => this.close());
    this.modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
      if (e.key === 'Tab') this.trapFocus(e);
    });
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });
    
    // Prevent body scroll when modal is open
    const modalContent = this.modal.querySelector('.modal-content');
    if (modalContent) {
      modalContent.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this.close();
      });
    }
  }

  open(opener) {
    this.opener = opener;
    this.previousActiveElement = document.activeElement;
    this.modal.setAttribute('aria-hidden', 'false');
    this.modal.style.display = 'flex';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    this.focusableElements = this.modal.querySelectorAll('button, input, textarea, [tabindex]:not([tabindex="-1"])');
    this.firstFocusable = this.focusableElements[0];
    this.lastFocusable = this.focusableElements[this.focusableElements.length - 1];
    if (this.firstFocusable) this.firstFocusable.focus();
    
    const modalTitle = this.modal.querySelector('[id*=title]');
    if (modalTitle) {
      announce(`Dialog opened: ${modalTitle.textContent}`);
    }
  }

  close() {
    this.modal.setAttribute('aria-hidden', 'true');
    this.modal.style.display = 'none';
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    if (this.opener) this.opener.focus();
    announce('Dialog closed');
  }

  trapFocus(e) {
    if (!this.firstFocusable || !this.lastFocusable) return;
    if (e.shiftKey) {
      if (document.activeElement === this.firstFocusable) {
        this.lastFocusable.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === this.lastFocusable) {
        this.firstFocusable.focus();
        e.preventDefault();
      }
    }
  }
}

let decks = [
  { id: 1, name: 'Geography', cards: [{ front: 'What is the capital of France?', back: 'Paris' }] },
  { id: 2, name: 'History', cards: [] },
  { id: 3, name: 'Science', cards: [] }
];
let activeDeckId = 1;
let currentCardIndex = 0;
let editingDeckId = null;
let editingCardIndex = null;

const modal = new Modal('modal');
const cardModal = new Modal('card-modal');
const deckList = document.querySelector('.deck-list');
const deckTitle = document.querySelector('.deck-title');
const deckForm = document.getElementById('deck-form');
const deckNameInput = document.getElementById('deck-name');
const newDeckBtn = document.querySelector('.new-deck-btn');
const newCardBtn = document.querySelector('.new-card-btn');
const deleteDeckBtn = document.getElementById('delete-deck-btn');
const deleteCardBtn = document.getElementById('delete-card-btn');
const cardForm = document.getElementById('card-form');
const cardFrontInput = document.getElementById('card-front');
const cardBackInput = document.getElementById('card-back');
const cardArea = document.querySelector('.card-area');
const card = document.querySelector('.card');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const flipBtn = document.querySelector('.flip-btn');
const shuffleBtn = document.querySelector('.shuffle-btn');
const searchInput = document.querySelector('.search-input');

function renderDecks() {
  deckList.innerHTML = '';
  decks.forEach(deck => {
    const li = document.createElement('li');
    li.className = `deck-item ${deck.id === activeDeckId ? 'active' : ''}`;
    li.dataset.id = deck.id;
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    li.setAttribute('aria-current', deck.id === activeDeckId ? 'true' : 'false');
    li.setAttribute('aria-label', `${deck.name} deck with ${deck.cards.length} ${deck.cards.length === 1 ? 'card' : 'cards'}`);

    const nameSpan = document.createElement('span');
    nameSpan.textContent = deck.name;
    nameSpan.className = 'deck-name';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.setAttribute('aria-label', `Edit ${deck.name} deck`);

    li.appendChild(nameSpan);
    li.appendChild(editBtn);
    deckList.appendChild(li);
  });
}

function getActiveDeck() {
  return decks.find(deck => deck.id === activeDeckId) || null;
}

function setActiveDeck(id) {
  activeDeckId = id;
  currentCardIndex = 0;
  renderDecks();
  updateMain();
}

function updateMain() {
  const activeDeck = getActiveDeck();
  const cardActions = document.querySelector('.card-actions');
  const cardCount = document.getElementById('card-count');
  const cardElement = document.querySelector('.card');

  if (activeDeck) {
    deckTitle.textContent = activeDeck.name;
    const totalCards = activeDeck.cards.length;
    
    if (cardCount) {
      cardCount.textContent = `${totalCards} ${totalCards === 1 ? 'card' : 'cards'}`;
    }
    
    if (activeDeck.cards.length > 0) {
      currentCardIndex = Math.min(currentCardIndex, activeDeck.cards.length - 1);
      const cardData = activeDeck.cards[currentCardIndex];
      card.querySelector('.card-front').textContent = cardData.front;
      card.querySelector('.card-back').textContent = cardData.back;
      cardActions.style.display = 'flex';
      
      // Update card ARIA label
      cardElement.setAttribute('aria-label', `Card ${currentCardIndex + 1} of ${totalCards}: Question: ${cardData.front}`);
      
      // Announce current card to screen readers
      announce(`Card ${currentCardIndex + 1} of ${totalCards}. Front: ${cardData.front.substring(0, 100)}`);
    } else {
      card.querySelector('.card-front').textContent = 'No cards in this deck.';
      card.querySelector('.card-back').textContent = '';
      cardActions.style.display = 'none';
      currentCardIndex = 0;
      announce('No cards in this deck');
    }
  } else {
    deckTitle.textContent = 'No Decks';
    card.querySelector('.card-front').textContent = 'Create a deck to get started.';
    card.querySelector('.card-back').textContent = '';
    cardActions.style.display = 'none';
    announce('Create a deck to get started');
  }

  card.classList.remove('is-flipped');
}

function openDeckModal(deck, opener) {
  editingDeckId = deck ? deck.id : null;
  deckNameInput.value = deck ? deck.name : '';
  document.getElementById('modal-title').textContent = deck ? 'Edit Deck' : 'New Deck';
  deleteDeckBtn.style.display = deck ? 'inline-flex' : 'none';
  modal.open(opener);
}

function openCardModal(cardData, opener) {
  editingCardIndex = cardData ? currentCardIndex : null;
  cardFrontInput.value = cardData ? cardData.front : '';
  cardBackInput.value = cardData ? cardData.back : '';
  document.getElementById('card-modal-title').textContent = cardData ? 'Edit Card' : 'New Card';
  deleteCardBtn.style.display = cardData ? 'inline-flex' : 'none';
  cardModal.open(opener);
}

newDeckBtn.addEventListener('click', () => openDeckModal(null, newDeckBtn));

deckList.addEventListener('click', (e) => {
  const listItem = e.target.closest('.deck-item');
  if (!listItem) return;
  const deckId = Number(listItem.dataset.id);

  if (e.target.closest('.edit-btn')) {
    const deck = decks.find(item => item.id === deckId);
    if (deck) openDeckModal(deck, e.target);
    return;
  }

  if (e.target.closest('.deck-name')) {
    setActiveDeck(deckId);
  }
});

deckForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = deckNameInput.value.trim();
  if (!name) {
    announce('Error: Deck name is required', 'assertive');
    deckNameInput.focus();
    return;
  }

  if (editingDeckId) {
    const deck = decks.find(item => item.id === editingDeckId);
    if (deck) {
      deck.name = name;
      announce(`Deck "${name}" updated successfully`);
    }
  } else {
    const newId = decks.length ? Math.max(...decks.map(item => item.id)) + 1 : 1;
    decks.push({ id: newId, name, cards: [] });
    activeDeckId = newId;
    announce(`New deck "${name}" created successfully`);
  }

  renderDecks();
  updateMain();
  modal.close();
});

deleteDeckBtn.addEventListener('click', () => {
  if (!editingDeckId) return;
  const deckToDelete = decks.find(d => d.id === editingDeckId);
  if (!deckToDelete || !confirm(`Delete deck "${deckToDelete.name}"? This cannot be undone.`)) return;
  
  decks = decks.filter(item => item.id !== editingDeckId);
  activeDeckId = decks.length ? decks[0].id : null;
  announce(`Deck "${deckToDelete.name}" deleted`);
  renderDecks();
  updateMain();
  modal.close();
});

newCardBtn.addEventListener('click', () => {
  if (!getActiveDeck()) return;
  openCardModal(null, newCardBtn);
});

cardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const front = cardFrontInput.value.trim();
  const back = cardBackInput.value.trim();
  const activeDeck = getActiveDeck();
  
  if (!activeDeck) {
    announce('Error: No active deck selected', 'assertive');
    return;
  }
  
  if (!front || !back) {
    announce('Error: Both front and back text are required', 'assertive');
    return;
  }

  if (editingCardIndex !== null) {
    activeDeck.cards[editingCardIndex] = { front, back };
    announce(`Card ${editingCardIndex + 1} updated successfully`);
  } else {
    activeDeck.cards.push({ front, back });
    currentCardIndex = activeDeck.cards.length - 1;
    announce(`New card added to "${activeDeck.name}" deck`);
  }

  updateMain();
  cardModal.close();
});

deleteCardBtn.addEventListener('click', () => {
  const activeDeck = getActiveDeck();
  if (!activeDeck || editingCardIndex === null || !confirm('Delete this card? This cannot be undone.')) return;
  activeDeck.cards.splice(editingCardIndex, 1);
  currentCardIndex = Math.max(0, Math.min(currentCardIndex, activeDeck.cards.length - 1));
  announce('Card deleted');
  updateMain();
  cardModal.close();
});

cardArea.addEventListener('click', (e) => {
  if (e.target.closest('.edit-card-btn')) {
    const activeDeck = getActiveDeck();
    if (!activeDeck || !activeDeck.cards.length) return;
    openCardModal(activeDeck.cards[currentCardIndex], e.target);
    return;
  }

  if (e.target.closest('.delete-card-btn')) {
    const activeDeck = getActiveDeck();
    if (!activeDeck || !activeDeck.cards.length || !confirm('Delete this card?')) return;
    activeDeck.cards.splice(currentCardIndex, 1);
    currentCardIndex = Math.max(0, Math.min(currentCardIndex, activeDeck.cards.length - 1));
    updateMain();
  }
});

prevBtn.addEventListener('click', () => {
  const activeDeck = getActiveDeck();
  if (!activeDeck || !activeDeck.cards.length) return;
  currentCardIndex = (currentCardIndex - 1 + activeDeck.cards.length) % activeDeck.cards.length;
  updateMain();
  announce(`Navigated to previous card`);
});

nextBtn.addEventListener('click', () => {
  const activeDeck = getActiveDeck();
  if (!activeDeck || !activeDeck.cards.length) return;
  currentCardIndex = (currentCardIndex + 1) % activeDeck.cards.length;
  updateMain();
  announce(`Navigated to next card`);
});

flipBtn.addEventListener('click', () => {
  card.classList.toggle('is-flipped');
  const isFlipped = card.classList.contains('is-flipped');
  announce(isFlipped ? 'Card flipped, answer revealed' : 'Card flipped, question visible');
});

shuffleBtn.addEventListener('click', () => {
  const activeDeck = getActiveDeck();
  if (!activeDeck || !activeDeck.cards.length) return;
  currentCardIndex = Math.floor(Math.random() * activeDeck.cards.length);
  updateMain();
  announce('Deck shuffled, showing random card');
});

// Keyboard shortcuts for navigation and control
document.addEventListener('keydown', (e) => {
  // Don't trigger shortcuts if user is typing in a form
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  
  const activeDeck = getActiveDeck();
  
  switch (e.key) {
    case 'ArrowLeft':
      if (activeDeck && activeDeck.cards.length) {
        e.preventDefault();
        prevBtn.click();
      }
      break;
    case 'ArrowRight':
      if (activeDeck && activeDeck.cards.length) {
        e.preventDefault();
        nextBtn.click();
      }
      break;
    case ' ':
      if (activeDeck && activeDeck.cards.length) {
        e.preventDefault();
        flipBtn.click();
      }
      break;
    case 's':
    case 'S':
      if (activeDeck && activeDeck.cards.length && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        shuffleBtn.click();
      }
      break;
  }
});

// Make deck items keyboard accessible
deckList.addEventListener('keydown', (e) => {
  const listItem = e.target.closest('.deck-item');
  if (!listItem) return;
  
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const deckId = Number(listItem.dataset.id);
    setActiveDeck(deckId);
  }
  
  // Arrow key navigation between deck items
  let nextItem = null;
  if (e.key === 'ArrowDown') {
    nextItem = listItem.nextElementSibling;
  } else if (e.key === 'ArrowUp') {
    nextItem = listItem.previousElementSibling;
  }
  
  if (nextItem && nextItem.classList.contains('deck-item')) {
    e.preventDefault();
    nextItem.focus();
  }
});

searchInput.addEventListener('input', () => {
  const activeDeck = getActiveDeck();
  const query = searchInput.value.trim().toLowerCase();
  if (!activeDeck || !activeDeck.cards.length || !query) return;
  const matchIndex = activeDeck.cards.findIndex(card => card.front.toLowerCase().includes(query) || card.back.toLowerCase().includes(query));
  if (matchIndex !== -1) {
    currentCardIndex = matchIndex;
    updateMain();
    announce(`Found card matching "${query}"`);
  } else {
    announce(`No cards found matching "${query}"`);
  }
});

// Initialize app
renderDecks();
updateMain();
announce('Flashcards app loaded. Use arrow keys to navigate cards, space to flip, S to shuffle, or use the buttons.');
