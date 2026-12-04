export interface InferenceRequest {
  readonly model: string;
  readonly messages: readonly {
    readonly role: "system" | "user" | "assistant";
    readonly content: string;
  }[];
  readonly maxOutputTokens: number;
}

export type InferenceResult =
  | {
      readonly ok: true;
      readonly text: string;
      readonly usage?: { readonly inputTokens: number; readonly outputTokens: number };
    }
  | {
      readonly ok: false;
      readonly code: "unsupported_model" | "unauthorized" | "quota_exhausted" | "unavailable" | "cancelled";
    };

export interface InferenceProvider {
  infer(request: InferenceRequest, signal?: AbortSignal): Promise<InferenceResult>;
}
