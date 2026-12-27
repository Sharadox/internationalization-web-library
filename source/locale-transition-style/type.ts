export interface LocaleTransitionStyleProperties {
  /** Replaces the default animation (view transition rules using the `locale-text` and `locale-canvas` classes). */
  css?: string;
  /** The request's Content-Security-Policy nonce, put on the `<style>`. */
  nonce?: string;
}
