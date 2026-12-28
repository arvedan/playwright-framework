import type { APIRequestContext, APIResponse } from '@playwright/test';

// Base class for reusable HTTP operations across API services.
// Docs: https://playwright.dev/docs/api/class-apirequestcontext
export abstract class BaseApiClient {

    constructor(protected readonly request: APIRequestContext) { }

    // Send a GET request with optional query parameters and headers.
    // Docs: https://playwright.dev/docs/api/class-apirequestcontext#api-request-context-get
    protected async get(
        endpoint: string,
        options?: Parameters<APIRequestContext['get']>[1]
    ): Promise<APIResponse> {

        return this.request.get(endpoint, options);

    }

    // Send a POST request with an optional body, headers and query parameters.
    // Docs: https://playwright.dev/docs/api/class-apirequestcontext#api-request-context-post
    protected async post(
        endpoint: string,
        options?: Parameters<APIRequestContext['post']>[1]
    ): Promise<APIResponse> {

        return this.request.post(endpoint, options);

    }

    // Send a PUT request to create or replace a resource.
    // Docs: https://playwright.dev/docs/api/class-apirequestcontext#api-request-context-put
    protected async put(
        endpoint: string,
        options?: Parameters<APIRequestContext['put']>[1]
    ): Promise<APIResponse> {

        return this.request.put(endpoint, options);

    }

    // Send a PATCH request to partially update a resource.
    // Docs: https://playwright.dev/docs/api/class-apirequestcontext#api-request-context-patch
    protected async patch(
        endpoint: string,
        options?: Parameters<APIRequestContext['patch']>[1]
    ): Promise<APIResponse> {

        return this.request.patch(endpoint, options);

    }

    // Send a DELETE request to remove a resource.
    // Docs: https://playwright.dev/docs/api/class-apirequestcontext#api-request-context-delete
    protected async delete(
        endpoint: string,
        options?: Parameters<APIRequestContext['delete']>[1]
    ): Promise<APIResponse> {

        return this.request.delete(endpoint, options);

    }

    

}