/** Draws labelled bars. `share` runs from 0 to 1. */
export function drawBars(target: Element, items: { label: string; share: number; value: string }[]) {
  target.replaceChildren(
    ...items.map(({ label, share, value }) => {
      const row = document.createElement('div');
      row.className = 'row';
      row.innerHTML = '<span></span><span class="track"><span class="fill"></span></span><span class="value"></span>';
      row.children[0]!.textContent = label;
      row.querySelector<HTMLElement>('.fill')!.style.width = `${share * 100}%`;
      row.children[2]!.textContent = value;
      return row;
    }),
  );
}
