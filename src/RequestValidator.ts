import { RequestStruct } from "./HTTPParser";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export class RequestValidator {
  /**
   * Validates a request before generating a payload
   * @param request The request to validate
   * @returns Validation result with errors if any
   */
  public static validate(request: RequestStruct): ValidationResult {
    const errors: string[] = [];
    
    // Check if URL is valid
    if (!request.url) {
      errors.push("URL is missing");
    } else {
      try {
        new URL(request.url);
      } catch (e) {
        errors.push("URL is invalid");
      }
    }
    
    // Check if method is valid
    if (!request.method) {
      errors.push("HTTP method is missing");
    } else if (!['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'].includes(request.method.toUpperCase())) {
      errors.push(`HTTP method '${request.method}' is not supported`);
    }
    
    // Check content-type for POST requests
    if (request.method?.toUpperCase() === 'POST') {
      const contentTypeHeader = Object.keys(request.headers).find(h => h.toLowerCase() === 'content-type');
      if (!contentTypeHeader) {
        errors.push("Content-Type header is missing for POST request");
      }
    }
    
    // Check if headers are valid
    if (!request.headers || Object.keys(request.headers).length === 0) {
      errors.push("Headers are missing");
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
}