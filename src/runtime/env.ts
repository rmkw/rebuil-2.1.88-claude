export const isBun =
  typeof globalThis.Bun !== "undefined" &&
  typeof (globalThis as any).Bun?.build === "function";

export const isNode =
  typeof process !== "undefined" &&
  !!process.versions?.node &&
  !isBun;
