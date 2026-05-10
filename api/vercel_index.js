import { handleRequest } from "../src/handle_request.js";

export default async function handler(req) {
  return handleRequest(req);
}

export const config = {
  runtime: 'edge',
  regions: [
    "arn1",
    "bom1",
    "cdg1",
    "cle1",
    "cpt1",
    "dub1",
    "fra1",
    "gru1",
    "hnd1",
    "iad1",
    "icn1",
    "kix1",
    "pdx1",
    "sfo1",
    "sin1",
    "syd1",
  ],
};
