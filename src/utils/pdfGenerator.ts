import { COURSE_PRICING } from '../config/pricing';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

interface PdfLine {
  text: string;
  size?: number;
  bold?: boolean;
  gapAfter?: number;
}

function buildPageStream(lines: PdfLine[]): string {
  const cmds: string[] = [];
  // Subtle header accent bar
  cmds.push('0.000 0.263 0.192 rg 44 756 507 4 re f');
  cmds.push('0 0 0 rg');

  let y = 732;
  for (const line of lines) {
    const font = line.bold ? '/F2' : '/F1';
    const size = line.size ?? 11;
    cmds.push(`BT ${font} ${size} Tf 48 ${y} Td (${escapePdfText(line.text)}) Tj ET`);
    y -= size + (line.gapAfter ?? 6);
  }

  cmds.push('0.435 0.475 0.455 rg');
  cmds.push('BT /F1 9 Tf 48 36 Td (Growth Adda - 4 Days * 35 Powerful Alankars | Keep Practicing * Stay Consistent) Tj ET');
  return cmds.join('\n');
}

/**
 * Generates a valid multi-page %PDF-1.4 document Blob for
 * `4-Days-35-Powerful-Alankars.pdf` personalized with learner details.
 */
export function createCourseWorkbookPdfBlob(
  learnerName = 'Learner',
  txnId: string = COURSE_PRICING.defaultTxnId
): Blob {
  const cleanName = learnerName.trim() || 'Learner';
  const cleanTxn = txnId.trim() || COURSE_PRICING.defaultTxnId;

  const pagesContent: PdfLine[][] = [
    [
      { text: 'GROWTH ADDA - OFFICIAL PRACTICE WORKBOOK', size: 10, bold: true, gapAfter: 8 },
      { text: '4 Days • 35 Powerful Alankars', size: 22, bold: true, gapAfter: 10 },
      { text: 'Harmonium (C# / Kali 1) & Keyboard (C Natural) Mastery System', size: 12, gapAfter: 18 },
      { text: `Licensed Learner: ${cleanName}`, size: 11, bold: true },
      { text: `Verified Transaction: ${cleanTxn}`, size: 10, gapAfter: 18 },
      { text: '1. THE 12 SWARAS & 3 SAPTAKS (OCTAVES)', size: 13, bold: true, gapAfter: 8 },
      { text: 'Shuddha Swaras:  Sa  Re  Ga  Ma  Pa  Dha  Ni  Sa\'', size: 11 },
      { text: 'Komal Swaras:    re  ga  dha  ni   |   Tivra Swar: Ma\'', size: 11, gapAfter: 10 },
      { text: 'Three Octaves: Mandra Saptak (Lower) -> Madhya Saptak (Middle) -> Taar Saptak (Upper)', size: 10, gapAfter: 16 },
      { text: '2. FINGER PLACEMENT GUIDE', size: 13, bold: true, gapAfter: 8 },
      { text: 'C# Harmonium (Kali 1):  Sa(2)  Re(3)  Ga(1)  Ma(2)  Pa(3)  Dha(4)  Ni(1)  Sa\'(2)', size: 11 },
      { text: 'C Natural Keyboard:     Sa(1)  Re(2)  Ga(3)  Ma(1)  Pa(2)  Dha(3)  Ni(4)  Sa\'(5)', size: 11, gapAfter: 14 },
      { text: 'Finger Legend: 1 = Thumb | 2 = Index | 3 = Middle | 4 = Ring | 5 = Pinky', size: 10, gapAfter: 18 },
      { text: '3. DAILY 5-MINUTE PRACTICE RULE', size: 13, bold: true, gapAfter: 8 },
      { text: '- Keep fingers gently curved; avoid stiff wrists.', size: 10 },
      { text: '- Repeat every Alankar sequence 5 times slowly before increasing tempo.', size: 10 },
      { text: '- Sing along softly with each swar to connect voice and hand memory.', size: 10 },
    ],
    [
      { text: 'DAY 1 & DAY 2 - FOUNDATION ALANKARS (1 TO 18)', size: 15, bold: true, gapAfter: 14 },
      { text: 'DAY 1: STEADY HAND & BASIC FLOW (5x Each)', size: 12, bold: true, gapAfter: 8 },
      { text: '1. Aroha: Sa Re Ga Ma Pa Dha Ni Sa\'  |  Avaroha: Sa\' Ni Dha Pa Ma Ga Re Sa', size: 10 },
      { text: '2. Double Note: SaSa ReRe GaGa MaMa PaPa DhaDha NiNi Sa\'Sa\'', size: 10 },
      { text: '3. Triple Step: SaReGa, ReGaMa, GaMaPa, MaPaDha, PaDhaNi, DhaNiSa\'', size: 10 },
      { text: '4. Four-Note Climb: SaReGaMa, ReGaMaPa, GaMaPaDha, MaPaDhaNi, PaDhaNiSa\'', size: 10 },
      { text: '5. Five-Note Flow: SaReGaMaPa, ReGaMaPaDha, GaMaPaDhaNi, MaPaDhaNiSa\'', size: 10 },
      { text: '6. Return Lock: SaReSa, ReGaRe, GaMaGa, MaPaMa, PaDhaPa, DhaNiDha, NiSa\'Ni', size: 10, gapAfter: 18 },
      { text: 'DAY 2: THUMB CROSSING & AGILITY (5x Each)', size: 12, bold: true, gapAfter: 8 },
      { text: '7. Skip-One Pattern: SaGa, ReMa, GaPa, MaDha, PaNi, DhaSa\'', size: 10 },
      { text: '8. Wave Drill: SaReGaSa, ReGaMaRe, GaMaPaGa, MaPaDhaMa, PaDhaNiPa', size: 10 },
      { text: '9. Reverse Wave: Sa\'NiDhaSa\', NiDhaPaNi, DhaPaMaDha, PaMaGaPa, MaGaReMa', size: 10 },
      { text: '10-18. Extended Permutations in Madhya & Mandra Saptak (Sa-Pa-Sa anchor)', size: 10 },
    ],
    [
      { text: 'DAY 3 & DAY 4 - SPEED, GAMAKS & PROGRESS TRACKER', size: 15, bold: true, gapAfter: 14 },
      { text: 'DAY 3: MERUKHAND & SUR STABILITY (Alankars 19 TO 27)', size: 12, bold: true, gapAfter: 8 },
      { text: '19. SaReGaReSa, ReGaMaGaRe, GaMaPaMaGa, MaPaDhaPaMa, PaDhaNiDhaPa', size: 10 },
      { text: '20. SaGaReGa, ReMaGaMa, GaPaMaPa, MaDhaPaDha, PaNiDhaNi, DhaSa\'NiSa\'', size: 10 },
      { text: '21-27. Triplet speed escalations across 3 octaves (60 BPM -> 100 BPM)', size: 10, gapAfter: 18 },
      { text: 'DAY 4: RAGA READINESS & 35-ALANKAR MASTERY (28 TO 35)', size: 12, bold: true, gapAfter: 8 },
      { text: '28-32. Bilawal, Yaman & Bhairav preparatory patterns with Komal/Tivra swaras', size: 10 },
      { text: '33-35. Full 3-Saptak Sprint (Mandra Pa -> Taar Ga -> Mandra Pa)', size: 10, gapAfter: 20 },
      { text: 'PAGE 7 - 4-DAY PROGRESS TRACKER', size: 13, bold: true, gapAfter: 8 },
      { text: '[ ] Day 1 Completed  -  5 Mins Focused  |  6 Sequences x 5 Repeats', size: 11 },
      { text: '[ ] Day 2 Completed  -  5 Mins Focused  |  Thumb Crossing Mastery', size: 11 },
      { text: '[ ] Day 3 Completed  -  5 Mins Focused  |  Speed & Sur Alignment', size: 11 },
      { text: '[ ] Day 4 Completed  -  5 Mins Focused  |  All 35 Alankars Complete!', size: 11, gapAfter: 16 },
      { text: 'Support: support@growthadda.in  |  Mon - Sat, 10:00 AM - 7:00 PM IST', size: 10 },
    ],
  ];

  // Build PDF objects:
  // 1: Catalog, 2: Pages, 3: Font Regular, 4: Font Bold, then pairs of (Page, Contents)
  const objects: string[] = [];
  const pageObjIds: number[] = [];

  // Placeholder slots 1..4
  objects.push(''); // 1
  objects.push(''); // 2
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  let nextId = 5;
  for (const lines of pagesContent) {
    const pageId = nextId++;
    const contentId = nextId++;
    pageObjIds.push(pageId);

    const stream = buildPageStream(lines);
    const pageObj = `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`;
    const contentObj = `${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`;

    objects.push(pageObj);
    objects.push(contentObj);
  }

  objects[0] = '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n';
  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjIds.length} >>\nendobj\n`;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return new Blob([pdf], { type: 'application/pdf' });
}
