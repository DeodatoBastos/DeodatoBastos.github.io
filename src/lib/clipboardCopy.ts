export interface ClipboardWriterPort {
  writeText(value: string): Promise<void>;
}

export interface CopyOutcome {
  readonly copied: boolean;
  readonly reason?: string;
}

/**
 * Copies non-empty text through an injected clipboard adapter and returns a safe status.
 *
 * @example
 * await copyTextWithPort('dvasconcelosbastos@ina.fr', browserClipboard);
 */
export async function copyTextWithPort(
  text: string,
  port: ClipboardWriterPort
): Promise<CopyOutcome> {
  if (text.trim().length === 0) {
    throw new Error(
      `Cannot copy empty text (received length ${text.length}); expected non-empty string`
    );
  }
  try {
    await port.writeText(text);
    return { copied: true };
  } catch (error: unknown) {
    const detail = error instanceof Error ? error.message : String(error);
    return { copied: false, reason: detail };
  }
}
