import { describe, expect, it } from 'vitest';
import { copyTextWithPort } from '../src/lib/clipboardCopy';
import { FailingClipboardWriter, RecordingClipboardWriter } from './fakes/ClipboardFakes';

describe('clipboardCopy', () => {
  it('writes text through the injected clipboard writer', async () => {
    const writer = new RecordingClipboardWriter();
    const outcome = await copyTextWithPort('dvasconcelosbastos@ina.fr', writer);

    expect(outcome).toEqual({ copied: true });
    expect(writer.writtenValues).toEqual(['dvasconcelosbastos@ina.fr']);
  });

  it('returns a safe failure result when the clipboard port rejects', async () => {
    const writer = new FailingClipboardWriter('Permission denied');
    const outcome = await copyTextWithPort('@inproceedings{key}', writer);

    expect(outcome).toEqual({ copied: false, reason: 'Permission denied' });
  });

  it('throws a descriptive error when given empty text', async () => {
    const writer = new RecordingClipboardWriter();
    await expect(copyTextWithPort('   ', writer)).rejects.toThrow(
      /Cannot copy empty text/
    );
  });
});
