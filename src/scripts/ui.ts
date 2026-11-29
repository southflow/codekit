export function bindCopy(buttonId: string, getText: () => string) {
  const button = document.getElementById(buttonId);
  if (!button) return;

  button.addEventListener('click', async () => {
    const value = getText();
    if (!value) return;

    const label = button.textContent;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = 'Copied';
      setTimeout(() => {
        button.textContent = label;
      }, 1200);
    } catch {
      button.textContent = 'Copy failed';
    }
  });
}
