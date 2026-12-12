/* SPDX-License-Identifier: Apache-2.0. Short status notices ("Datei gespeichert") and the download confirmation hook. */
import { reactive } from 'vue';

export const notice = reactive({ text: '', id: 0 });
let timer = null;

/** Show a short status message for a few seconds (announced via role="status" in the shell). */
export function notify(text, ms = 6000) {
  notice.text = text;
  notice.id++;
  clearTimeout(timer);
  if (ms > 0) timer = setTimeout(() => { notice.text = ''; }, ms);
}

let installed = false;
/** Every download in the app goes through a temporary <a download>; confirm it once, whoever triggered it. */
export function installDownloadNotice(format) {
  if (installed || typeof HTMLAnchorElement === 'undefined') return;
  installed = true;
  let last = '', lastAt = 0;
  const seen = (a) => {
    const name = a.getAttribute?.('download');
    if (!name) return;
    const now = Date.now();
    if (name === last && now - lastAt < 1500) return;
    last = name; lastAt = now;
    notify(format(name));
  };
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { seen(this); return click.apply(this, arguments); };
  const dispatch = EventTarget.prototype.dispatchEvent;
  EventTarget.prototype.dispatchEvent = function (ev) {
    if (this instanceof HTMLAnchorElement && ev?.type === 'click') seen(this);
    return dispatch.call(this, ev);
  };
}
