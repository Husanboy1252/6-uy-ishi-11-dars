interface TokenPayload {
    id: number;
    role: string;
}
declare class TokenGenerator {
    generateTokens(payload: TokenPayload): {
        accessToken: string;
        refreshToken: string;
    };
    validateAccessToken(token: string): TokenPayload | null;
    validateRefreshToken(token: string): TokenPayload | null;
}
declare const _default: TokenGenerator;
export default _default;
//# sourceMappingURL=tokin-genereter.d.ts.map