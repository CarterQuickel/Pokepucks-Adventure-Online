const pokedexDialog = document.querySelector('#pokedex-dialog');

if (pokedexDialog) {
  const closeButton = pokedexDialog.querySelector('.pokedex-dialog-close');
  const dialogFields = ['type', 'weakness', 'resistance', 'weight', 'strength', 'unlocked'];

  document.querySelectorAll('.pokedex-sprite-button').forEach((button) => {
    button.addEventListener('click', () => {
      pokedexDialog.querySelector('#pokedex-dialog-number').textContent = `NO. ${button.dataset.number}`;
      pokedexDialog.querySelector('#pokedex-dialog-name').textContent = button.dataset.name;
      const sprite = button.querySelector('.pokedex-sprite');
      const dialogSprite = pokedexDialog.querySelector('#pokedex-dialog-sprite');
      dialogSprite.src = sprite.currentSrc || sprite.src;
      dialogSprite.alt = button.dataset.name;

      dialogFields.forEach((field) => {
        pokedexDialog.querySelector(`#pokedex-dialog-${field}`).textContent = button.dataset[field];
      });
      const unlockedField = pokedexDialog.querySelector('#pokedex-dialog-unlocked');
      unlockedField.classList.toggle('is-unlocked', button.dataset.unlocked === 'Yes');
      unlockedField.classList.toggle('is-locked', button.dataset.unlocked !== 'Yes');

      pokedexDialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => pokedexDialog.close());

  pokedexDialog.addEventListener('click', (event) => {
    if (event.target === pokedexDialog) {
      pokedexDialog.close();
    }
  });
}
