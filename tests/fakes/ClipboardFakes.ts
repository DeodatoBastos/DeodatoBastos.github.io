import type { ClipboardWriterPort } from '../../src/lib/clipboardCopy';

export class RecordingClipboardWriter implements ClipboardWriterPort {
  public writtenValues: string[] = [];

  async writeText(value: string): Promise<void> {
    this.writtenValues.push(value);
  }
}

export class FailingClipboardWriter implements ClipboardWriterPort {
  private readonly failureMessage: string;

  constructor(failureMessage: string) {
    this.failureMessage = failureMessage;
  }

  async writeText(_value: string): Promise<void> {
    throw new Error(this.failureMessage);
  }
}
