import { FC, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

type Props = {
  targetId: string;
};

export const PdfDownloadButton: FC<Props> = ({ targetId }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    setIsLoading(true);
    try {
      const canvas = await html2canvas(target, { scale: 2, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = (canvas.height * pageWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 10, pageWidth, pageHeight);
      pdf.save('mbti-result.pdf');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="flex w-full items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-white px-4 py-3 font-semibold text-indigo-600 shadow-sm"
      disabled={isLoading}
    >
      {isLoading ? 'PDFを作成中…' : '結果をPDFで保存する'}
    </button>
  );
};
