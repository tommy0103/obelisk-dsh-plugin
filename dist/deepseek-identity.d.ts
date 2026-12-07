export type DeepseekAssistantMessageKind = 'reasoning' | 'text' | 'tool_use';
/** Return the deterministic project discriminator used by every DeepSeek identity. */
export declare function deepseekProjectScope(cwd: unknown): string;
/**
 * Return the canonical Obelisk session/member id inside one DeepSeek-family
 * project scope. `source` names a sibling provider in the same DSH format
 * family (DS Bot passes `dsbot`); the default keeps DSH plugin ids unchanged.
 */
export declare function canonicalDeepseekTreeSessionId(nativeSessionId: string, scope: string, source?: string): string;
/** Return one assistant uuid from an already-canonical DeepSeek member id. */
export declare function canonicalDeepseekAssistantMessageUuid(memberId: string, turn: unknown, step: unknown, kind: DeepseekAssistantMessageKind): string;
/** Return the canonical Obelisk assistant uuid for one DeepSeek-family tree member. */
export declare function canonicalDeepseekMemberAssistantMessageUuid(memberNativeSessionId: string, scope: string, turn: unknown, step: unknown, kind: DeepseekAssistantMessageKind, source?: string): string;
