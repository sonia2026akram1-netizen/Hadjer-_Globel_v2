import { PRIVACY_VERSION, TERMS_VERSION } from "./legal-texts";
import {
  hasSupabaseAdminEnv,
  hasSupabasePublicEnv,
  isMissingSupabaseTableError,
} from "./mock-store.server";

export type LegalConsentRecord = {
  termsVersion: string;
  privacyVersion: string;
  acceptedAt: string;
};

export type MerchantLegalConsentStatus = {
  tableAvailable: boolean;
  acceptedCurrentVersion: boolean;
  latestConsent: LegalConsentRecord | null;
  currentTermsVersion: string;
  currentPrivacyVersion: string;
};

type LegalConsentRow = {
  id: string;
  account_id: string;
  username: string | null;
  shop_id: string | null;
  terms_version: string;
  privacy_version: string;
  accepted_at: string;
};

type LegalQueryError = {
  code?: string | null;
  message?: string | null;
  details?: string | null;
} | null;

// Untyped minimal interface because public.legal_consents is user-managed in Supabase
// and intentionally not added to generated Database types.
type LegalConsentsClient = {
  from: (table: string) => {
    select: (columns: string) => {
      eq: (
        column: string,
        value: string,
      ) => {
        order: (
          column: string,
          opts: { ascending: boolean },
        ) => {
          limit: (count: number) => Promise<{ data: unknown; error: LegalQueryError }>;
        };
      };
    };
    insert: (row: Record<string, unknown>) => {
      select: (columns: string) => {
        single: () => Promise<{ data: unknown; error: LegalQueryError }>;
      };
    };
  };
};

// In-memory fallback so preview / non-Supabase environments still work gracefully.
const fallbackConsentsByAccount = new Map<string, LegalConsentRecord[]>();

function hasSupabaseEnv(): boolean {
  return hasSupabaseAdminEnv() || hasSupabasePublicEnv();
}

async function getSupabaseClient(): Promise<LegalConsentsClient> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin as unknown as LegalConsentsClient;
}

function recordFallbackConsent(accountId: string, termsVersion: string, privacyVersion: string) {
  const entry: LegalConsentRecord = {
    termsVersion,
    privacyVersion,
    acceptedAt: new Date().toISOString(),
  };
  const existing = fallbackConsentsByAccount.get(accountId) ?? [];
  fallbackConsentsByAccount.set(accountId, [entry, ...existing]);
  return entry;
}

export async function recordLegalConsent(params: {
  accountId: string;
  username: string;
  shopId: string | null;
  termsVersion?: string;
  privacyVersion?: string;
}): Promise<{ ok: boolean; tableAvailable: boolean; record: LegalConsentRecord | null }> {
  const termsVersion = (params.termsVersion ?? TERMS_VERSION).trim() || TERMS_VERSION;
  const privacyVersion = (params.privacyVersion ?? PRIVACY_VERSION).trim() || PRIVACY_VERSION;

  if (!hasSupabaseEnv()) {
    const entry = recordFallbackConsent(params.accountId, termsVersion, privacyVersion);
    return { ok: true, tableAvailable: false, record: entry };
  }

  try {
    const client = await getSupabaseClient();
    const { data, error } = await client
      .from("legal_consents")
      .insert({
        account_id: params.accountId,
        username: params.username,
        shop_id: params.shopId,
        terms_version: termsVersion,
        privacy_version: privacyVersion,
        accepted_at: new Date().toISOString(),
      })
      .select("id, account_id, username, shop_id, terms_version, privacy_version, accepted_at")
      .single();

    if (error) {
      if (isMissingSupabaseTableError(error)) {
        const entry = recordFallbackConsent(params.accountId, termsVersion, privacyVersion);
        return { ok: true, tableAvailable: false, record: entry };
      }
      console.warn("Legal consent insert failed:", error.message);
      const entry = recordFallbackConsent(params.accountId, termsVersion, privacyVersion);
      return { ok: false, tableAvailable: false, record: entry };
    }

    const row = data as LegalConsentRow;
    const record: LegalConsentRecord = {
      termsVersion: row.terms_version,
      privacyVersion: row.privacy_version,
      acceptedAt: row.accepted_at,
    };
    return { ok: true, tableAvailable: true, record };
  } catch (err) {
    console.warn("Legal consent insert skipped:", err instanceof Error ? err.message : String(err));
    const entry = recordFallbackConsent(params.accountId, termsVersion, privacyVersion);
    return { ok: false, tableAvailable: false, record: entry };
  }
}

export async function getMerchantLegalConsentStatusByAccount(
  accountId: string,
): Promise<MerchantLegalConsentStatus> {
  const base: MerchantLegalConsentStatus = {
    tableAvailable: false,
    acceptedCurrentVersion: false,
    latestConsent: null,
    currentTermsVersion: TERMS_VERSION,
    currentPrivacyVersion: PRIVACY_VERSION,
  };

  if (!accountId) return base;

  const fallbackRows = fallbackConsentsByAccount.get(accountId) ?? [];
  const fallbackMatch = fallbackRows.find(
    (row) => row.termsVersion === TERMS_VERSION && row.privacyVersion === PRIVACY_VERSION,
  );

  if (!hasSupabaseEnv()) {
    return {
      ...base,
      tableAvailable: false,
      acceptedCurrentVersion: Boolean(fallbackMatch),
      latestConsent: fallbackRows[0] ?? null,
    };
  }

  try {
    const client = await getSupabaseClient();
    const { data, error } = await client
      .from("legal_consents")
      .select("id, account_id, username, shop_id, terms_version, privacy_version, accepted_at")
      .eq("account_id", accountId)
      .order("accepted_at", { ascending: false })
      .limit(20);

    if (error) {
      if (isMissingSupabaseTableError(error)) {
        return {
          ...base,
          tableAvailable: false,
          acceptedCurrentVersion: Boolean(fallbackMatch),
          latestConsent: fallbackRows[0] ?? null,
        };
      }
      console.warn("Legal consent lookup failed:", error.message);
      return {
        ...base,
        tableAvailable: false,
        acceptedCurrentVersion: Boolean(fallbackMatch),
        latestConsent: fallbackRows[0] ?? null,
      };
    }

    const rows = Array.isArray(data) ? (data as LegalConsentRow[]) : [];
    const latest = rows[0]
      ? {
          termsVersion: rows[0].terms_version,
          privacyVersion: rows[0].privacy_version,
          acceptedAt: rows[0].accepted_at,
        }
      : null;
    const acceptedCurrentVersion = rows.some(
      (row) => row.terms_version === TERMS_VERSION && row.privacy_version === PRIVACY_VERSION,
    );

    return {
      ...base,
      tableAvailable: true,
      acceptedCurrentVersion,
      latestConsent: latest,
    };
  } catch (err) {
    console.warn("Legal consent lookup skipped:", err instanceof Error ? err.message : String(err));
    return {
      ...base,
      tableAvailable: false,
      acceptedCurrentVersion: Boolean(fallbackMatch),
      latestConsent: fallbackRows[0] ?? null,
    };
  }
}
