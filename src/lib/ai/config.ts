import { google } from "@ai-sdk/google";

/**
 * AI Configuration Utility
 * Menggunakan Gemini 2.5 Flash-Lite untuk efisiensi biaya maksimal (Februari 2026).
 * Model ini memberikan rasio performa-ke-harga terbaik untuk layanan publik massal.
 */
export const aiModel = google("gemini-2.5-flash-lite"); 

export const defaultGenerationConfig = {
  temperature: 0.4,
  topP: 0.8,
  topK: 40,
  maxSteps: 5, // Allow up to 5 steps for tool calling (e.g. extract -> calculate -> respond)
};
