// Paper or night. Follows the device until the reader picks one.
const KEY = 'theme';

/** Runs before the first paint, so the page never flashes the wrong theme. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem('${KEY}')}catch(e){}
if(t!=='paper'&&t!=='night')t=matchMedia('(prefers-color-scheme: dark)').matches?'night':'paper';
document.documentElement.dataset.theme=t})()`;

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'night' ? 'paper' : 'night';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded
  }
}
