/**
 * VerifyGPGKeyOption options verifies user GPG key
 */
export type VerifyGPGKeyOption = {
    armored_signature?: string;
    /**
     * An Signature for a GPG key token
     */
    key_id: string;
};
