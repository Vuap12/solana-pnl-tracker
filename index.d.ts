export interface PnlOptions {
  prices?: Map<string, number>;
  solUsd?: number | null;
}

export declare function computePnl(trades: unknown[], options?: PnlOptions): Record<string, unknown>;
export declare function spanOf(signatures: unknown[]): { from: number | null; to: number | null; days: number };
export declare function toCsv(rows: Record<string, unknown>[]): string;
export declare function parseWalletTx(tx: unknown, wallet: string): Record<string, unknown> | null;
export declare function tokenInfo(mints: string[]): Promise<Map<string, Record<string, unknown>>>;
export declare function solUsd(): Promise<number | null>;
export declare function isAddress(value: string): boolean;
export declare function short(address: string): string;
export declare function usd(value: number | null | undefined): string;
