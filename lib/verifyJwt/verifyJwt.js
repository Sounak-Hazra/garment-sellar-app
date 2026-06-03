import { jwtVerify } from 'jose';

export async function verifyJwt(token) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);

    const { payload } = await jwtVerify(token, secret);
    return payload; // or whatever you need from the payload
  } catch (error) {
    console.error('JWT verification failed:', error);
    return null;
  }
}
