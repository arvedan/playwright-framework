import type { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseApiClient } from '@base/BaseApiClient';

// Template for creating API services.
// Rename this class and file according to the target resource.
export class ExampleService extends BaseApiClient {

  // Replace this path with the target API resource.
  private readonly resourcePath = '/resources';

  constructor(request: APIRequestContext) {
    super(request);
  }

    // Retrieve all resources with optional query parameters.
  async getAll(
    params?: Record<string, string | number | boolean>
  ): Promise<APIResponse> {

    return this.get(this.resourcePath, params ? { params } : {});

  }

  // Retrieve a specific resource by its unique identifier.
  async getById(id: string | number): Promise<APIResponse> {

    return this.get(`${this.resourcePath}/${encodeURIComponent(id)}`);

  }

  // Create a new resource using a JSON request body.
  // Replace the generic payload type with a project-specific interface.
  async create(
    data: Record<string, unknown>
  ): Promise<APIResponse> {

    return this.post(this.resourcePath, { data });

  }

  // Replace an existing resource using its unique identifier.
  // Replace the generic payload type with a project-specific interface.
  async update(
    id: string | number,
    data: Record<string, unknown>
  ): Promise<APIResponse> {

    return this.put(
      `${this.resourcePath}/${encodeURIComponent(id)}`,
      { data }
    );

  }

  // Update specific fields of an existing resource.
  // Replace the generic payload type with a project-specific interface.
  async partialUpdate(
    id: string | number,
    data: Record<string, unknown>
  ): Promise<APIResponse> {

    return this.patch(
      `${this.resourcePath}/${encodeURIComponent(id)}`,
      { data }
    );

  }

  // Delete a specific resource by its unique identifier.
  async remove(id: string | number): Promise<APIResponse> {

    return this.delete(
      `${this.resourcePath}/${encodeURIComponent(id)}`
    );

  }

}