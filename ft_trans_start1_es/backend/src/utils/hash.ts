import argon2 from 'argon2';

export const hashPassword = async (pw: string) => await argon2.hash(pw);
export const verifyPassword = async (pw: string, hash: string) => await argon2.verify(hash, pw);
