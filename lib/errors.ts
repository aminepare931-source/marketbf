// Erreurs applicatives renvoyées telles quelles au client (message + statut).
export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const badRequest = (msg: string) => new ApiError(400, "bad_request", msg);
export const unauthorized = (msg = "Connexion requise") => new ApiError(401, "unauthorized", msg);
export const forbidden = (msg = "Accès refusé") => new ApiError(403, "forbidden", msg);
export const notFound = (msg = "Introuvable") => new ApiError(404, "not_found", msg);
export const conflict = (msg: string) => new ApiError(409, "conflict", msg);
export const tooMany = (msg = "Trop de tentatives, réessayez plus tard") => new ApiError(429, "too_many", msg);
