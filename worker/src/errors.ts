// free signals: https://194-242-56-10.sslip.io/m/gh
export class InputError extends Error {
  constructor(public code: string, message: string) {
    super(message);
  }
}
