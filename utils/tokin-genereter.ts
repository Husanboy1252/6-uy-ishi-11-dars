import jwt from "jsonwebtoken";

interface TokenPayload {
    id: number;
    role: string;
}

class TokenGenerator {
    // Access va Refresh tokenlarni generatsiya qilish
    generateTokens(payload: TokenPayload) {
        const accessToken = jwt.sign(
            payload, 
            process.env.JWT_ACCESS_SECRET as string, 
            { expiresIn: '15m' } // Qisqa vaqtli (xavfsiz)
        );

        const refreshToken = jwt.sign(
            payload, 
            process.env.JWT_REFRESH_SECRET as string, 
            { expiresIn: '30d' } // Uzoq vaqtli
        );

        return { accessToken, refreshToken };
    }

    // Access tokenni tekshirish
    validateAccessToken(token: string) {
        try {
            return jwt.verify(token, process.env.JWT_ACCESS_SECRET as string) as TokenPayload;
        } catch (e) {
            return null;
        }
    }

    // Refresh tokenni tekshirish
    validateRefreshToken(token: string) {
        try {
            return jwt.verify(token, process.env.JWT_REFRESH_SECRET as string) as TokenPayload;
        } catch (e) {
            return null;
        }
    }
}

export default new TokenGenerator();
