import { createReadStream } from 'node:fs';
import path from 'node:path';
import {
  CAREER_BLUEPRINT_PDF_FILENAME,
  CAREER_BLUEPRINT_PDF_PLACEHOLDER_MARKER,
} from '../src/config/careerBlueprint.js';

export class CareerBlueprintPdfUnavailable extends Error {}

export function isCareerBlueprintPdfReady(pdf: Buffer): boolean {
  return (
    pdf.subarray(0, 5).toString('ascii') === '%PDF-' &&
    !pdf.includes(Buffer.from(CAREER_BLUEPRINT_PDF_PLACEHOLDER_MARKER, 'ascii'))
  );
}

export async function getReadyCareerBlueprintPdfPath(): Promise<string> {
  const pdfPath = path.join(
    process.cwd(),
    'private',
    CAREER_BLUEPRINT_PDF_FILENAME,
  );
  const placeholderMarker = Buffer.from(
    CAREER_BLUEPRINT_PDF_PLACEHOLDER_MARKER,
    'ascii',
  );
  let header = Buffer.alloc(0);
  let scanTail = Buffer.alloc(0);
  let placeholderFound = false;

  try {
    for await (const chunk of createReadStream(pdfPath)) {
      const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      if (header.length < 5) {
        header = Buffer.concat([header, bytes]).subarray(0, 5);
      }

      const scanBytes = Buffer.concat([scanTail, bytes]);
      if (scanBytes.includes(placeholderMarker)) {
        placeholderFound = true;
      }
      scanTail = scanBytes.subarray(
        Math.max(0, scanBytes.length - placeholderMarker.length + 1),
      );
    }
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'ENOENT'
    ) {
      throw new CareerBlueprintPdfUnavailable(
        'The Career Blueprint PDF has not been installed.',
      );
    }
    throw error;
  }

  if (header.toString('ascii') !== '%PDF-' || placeholderFound) {
    throw new CareerBlueprintPdfUnavailable(
      'The Career Blueprint PDF is still a placeholder.',
    );
  }

  return pdfPath;
}
