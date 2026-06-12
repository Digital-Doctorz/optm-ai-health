declare namespace Deno {
  interface ServeOptions {
    port?: number;
    hostname?: string;
    signal?: AbortSignal;
    onListen?: (params: { hostname: string; port: number }) => void;
    onError?: (error: unknown) => Response | Promise<Response>;
  }
  function serve(
    handler: (req: Request) => Response | Promise<Response>,
    options?: ServeOptions,
  ): void;
}

declare module "npm:@base44/sdk@*" {
  export function createClientFromRequest(req: Request): any;
}
