-- Payment Manager v54. Run once in the intended Neon database's SQL Editor.
-- Intentionally non-destructive. Re-running this script does not delete data.
BEGIN;
CREATE TABLE IF NOT EXISTS public.payment_manager_state (
    owner_id text PRIMARY KEY CHECK (char_length(owner_id) BETWEEN 1 AND 255),
    revision bigint NOT NULL CHECK (revision BETWEEN 1 AND 9007199254740991),
    cards jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(cards) = 'array'),
    history jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(history) = 'array'),
    encrypted_accounts jsonb CHECK (encrypted_accounts IS NULL OR jsonb_typeof(encrypted_accounts) = 'object'),
    settings jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(settings) = 'object'),
    last_mutation uuid NOT NULL,
    last_mutation_hash text NOT NULL CHECK (char_length(last_mutation_hash) = 64),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);
-- Each login maps to a verified Google sub. The request never supplies owner_id.
-- The app's backend always filters by owner_id and guards writes with revision.
-- Account vaults are ciphertext only; plaintext legacy 'accounts' are never stored here.
REVOKE ALL ON TABLE public.payment_manager_state FROM PUBLIC;
COMMIT;
