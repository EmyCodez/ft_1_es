import { authenticator } from 'otplib';
import qrcode from 'qrcode';

export const generateTwoFactorSecret = (label: string) => {
  const secret = authenticator.generateSecret();
  const uri = authenticator.keyuri(label, 'ft-transcendence', secret);
  return { secret, uri };
};

export const generateQrDataUrl = async (uri: string) => {
  return qrcode.toDataURL(uri);
};

export const verifyTwoFactor = (token: string, secret: string) => {
  return authenticator.check(token, secret);
};
