import { handleClassifyRequest } from '../server/classify.js'

export const config = { maxDuration: 30 }

export function POST(request: Request) {
  return handleClassifyRequest(request)
}
