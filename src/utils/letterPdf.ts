import { birthdayLetter } from "@/data/birthday";

/**
 * Generates a real A4 PDF of the birthday letter in the browser (jsPDF, loaded on demand)
 * and triggers a download. Resolves true only if the file was produced.
 */
export async function downloadLetterPdf(): Promise<boolean> {
  const { jsPDF } = await import("jspdf");
  const L = birthdayLetter;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210;
  const H = 297;
  const M = 22;
  const width = W - M * 2;

  const paper = () => {
    doc.setFillColor(253, 249, 240);
    doc.rect(0, 0, W, H, "F");
    doc.setDrawColor(214, 186, 128);
    doc.setLineWidth(0.4);
    doc.rect(10, 10, W - 20, H - 20);
  };
  paper();
  let y = M + 4;
  const ensure = (h: number) => {
    if (y + h > H - M) {
      doc.addPage();
      paper();
      y = M + 4;
    }
  };

  doc.setFont("times", "italic");
  doc.setFontSize(11);
  doc.setTextColor(122, 90, 72);
  doc.text(L.date, W - M, y, { align: "right" });
  doc.text(`To ${L.recipient}`, M, y);
  y += 14;

  doc.setFont("times", "normal");
  doc.setFontSize(24);
  doc.setTextColor(122, 35, 53);
  doc.text(L.heading, W / 2, y, { align: "center" });
  y += 6;
  doc.setDrawColor(214, 186, 128);
  doc.line(W / 2 - 20, y, W / 2 + 20, y);
  y += 12;

  doc.setFont("times", "italic");
  doc.setFontSize(15);
  doc.setTextColor(122, 35, 53);
  doc.text(L.salutation, M, y);
  y += 10;

  doc.setFont("times", "normal");
  doc.setFontSize(12.5);
  doc.setTextColor(59, 47, 74);
  for (const p of L.paragraphs) {
    const lines = doc.splitTextToSize(p, width) as string[];
    for (const line of lines) {
      ensure(7);
      doc.text(line, M, y);
      y += 6.4;
    }
    y += 3.5;
  }

  ensure(30);
  y += 6;
  doc.setFont("times", "italic");
  doc.setFontSize(13);
  doc.text(L.signoff, W - M, y, { align: "right" });
  y += 12;
  doc.setFontSize(28);
  doc.setTextColor(122, 35, 53);
  doc.text(L.name, W - M, y, { align: "right" });

  doc.save("A-Letter-for-Bhavishya.pdf");
  return true;
}
