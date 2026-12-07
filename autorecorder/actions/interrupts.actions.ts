/**
 * Takes for the two interrupt pages (useInterrupt, headless interrupts). Ported from the
 * langgraph-python harness (actions/group-c.actions.ts): prompt, wait for the time-slot button the
 * run puts on screen, click it the way a person would, then wait for the agent's follow-up reply.
 */
import { type Page } from 'playwright';
import { type PageActionHandler } from '../core/types';
import { getAssistantMessageCount, sendPrompt, waitForAgentResponseCompletion } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick } from '../core/glide-click';
import { checkpoint, mark, probeText } from '../core/timeline';
import { SELECTORS } from '../config/selectors.config';

const lastReply = (page: Page) => () => probeText(page.locator(SELECTORS.assistantMessage).last());

function promptThenClick(button: RegExp, what: string, timeoutMs = 180_000): PageActionHandler {
  return async (page, config, _root, ctx) => {
    await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
    mark('action');
    const target = page.getByRole('button', { name: button }).first();
    const shown = await target.waitFor({ state: 'visible', timeout: timeoutMs }).then(() => true).catch(() => false);
    void checkpoint('ui', `${what} visible`, () => probeText(target));
    if (!shown) {
      ctx.fail(`The ${what} never appeared after the prompt.`);
      return;
    }
    await sleep(2500);
    const before = await getAssistantMessageCount(page);
    mark('click', what);
    await glideClick(page, target);
    const ok = await waitForAgentResponseCompletion(page, 2500, before).then(() => true).catch(() => false);
    void checkpoint('reply', `agent reply after clicking the ${what}`, lastReply(page));
    if (!ok) ctx.fail(`No agent reply after clicking the ${what}.`);
    await sleep(2500);
  };
}

// Labels from frontend/app/_shared/interrupt-fallback-slots.ts
const SLOT = /^(Tomorrow 10:00 AM|Tomorrow 2:00 PM|Monday 9:00 AM|Monday 3:30 PM)/;

export const INTERRUPT_ACTIONS: Record<string, PageActionHandler> = {
  'use-interrupt': promptThenClick(SLOT, 'time slot in the in-chat picker'),
  'headless-interrupts': promptThenClick(SLOT, 'time slot in the app-surface picker'),
};
