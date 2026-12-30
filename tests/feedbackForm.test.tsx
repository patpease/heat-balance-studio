// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { FEEDBACK_COPY as COPY, FEEDBACK_TOOL } from '../src/config/feedback';
import { FeedbackButton } from '../src/ui/FeedbackForm';

beforeEach(() => {
  // jsdom has the element and not its methods.
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
    this.open = false;
    this.dispatchEvent(new Event('close'));
  };
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const answer = (status: number, body: unknown) => vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(body), { status })));
const open = () => {
  render(<FeedbackButton context="v1, IP units" />);
  fireEvent.click(screen.getByRole('button', { name: COPY.button }));
};
const type = (value: string) => fireEvent.change(screen.getByLabelText(COPY.text), { target: { value } });
const send = () => fireEvent.click(screen.getByRole('button', { name: COPY.send }));

describe('the feedback form', () => {
  it('says the message is public before it is sent, and asks for words', () => {
    answer(201, {});
    open();
    expect(screen.getByText(COPY.privacy)).toBeTruthy();
    send();
    expect(screen.getByRole('alert').textContent).toContain(COPY.empty);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('keeps the words and offers GitHub and email when it cannot send, then sends and clears', async () => {
    answer(503, { message: 'no' });
    open();
    type('The chart is blank');
    send();
    const link = await screen.findByRole('link', { name: COPY.openIssue });
    expect(link.getAttribute('href')).toContain(`github.com/${FEEDBACK_TOOL.repo}/issues/new`);
    expect(screen.getByRole('link', { name: COPY.email }).getAttribute('href')).toContain('mailto:');

    // Closing and opening again keeps the draft.
    fireEvent.click(screen.getByRole('button', { name: COPY.cancel }));
    fireEvent.click(screen.getByRole('button', { name: COPY.button }));
    expect((screen.getByLabelText(COPY.text) as HTMLTextAreaElement).value).toBe('The chart is blank');

    answer(201, { url: 'https://github.com/x/y/issues/7' });
    send();
    expect((await screen.findByRole('link', { name: COPY.follow })).getAttribute('href')).toBe('https://github.com/x/y/issues/7');
    fireEvent.click(screen.getByRole('button', { name: COPY.close }));
    fireEvent.click(screen.getByRole('button', { name: COPY.button }));
    expect((screen.getByLabelText(COPY.text) as HTMLTextAreaElement).value).toBe('');
  });
});
