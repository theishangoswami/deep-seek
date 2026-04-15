import Metaphor from 'metaphor-node';

// Exa (formerly Metaphor) is the fastest and most accurate web search API for AI
export const metaphor = new Metaphor(process.env.EXA_KEY ?? '');
