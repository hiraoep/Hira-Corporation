import { handleApi } from '../../server/handleApi'
import type { Env } from '../../server/types'

type PagesContext = {
  request: Request
  env: Env
}

export const onRequest = async (context: PagesContext): Promise<Response> => {
  return handleApi(context.request, context.env)
}
