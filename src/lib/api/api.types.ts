export type ApiErrorCategory =
  | "BUSINESS_RULE_VIOLATION"
  | "SECURITY"
  | "NOT_FOUND"
  | "ROUTING"
  | "INVALID_INPUT"
  | "INTERNAL_SERVER_ERROR";

export interface ApiError {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance: string;
  category: ApiErrorCategory;
  timestamp: string;
}

export interface ApiValidationError extends ApiError {
  fails: ApiValidationFailure[];
}

export interface ApiValidationFailure {
  field: string;
  errors: string[];
}

export type JsonViolation = "SYNTAX" | "FORMAT";

export interface ApiInvalidJsonError extends ApiError {
  violation: JsonViolation;
}
