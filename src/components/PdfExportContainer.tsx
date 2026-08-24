import React from 'react';
import { BodyScanData, BodyScanResults } from '../types';
import { PdfReportEnglish } from './pdf/PdfReportEnglish';
import { PdfReportBengali } from './pdf/PdfReportBengali';

interface PdfExportContainerProps {
  data: BodyScanData;
  results: BodyScanResults;
  includePhoto: boolean;
}

/**
 * PdfExportContainer
 * 
 * Renders the high-definition 5-page PDF templates off-screen for html2canvas & jsPDF export.
 * Follows the boutique health-tech deliverable design system with semantic coloring,
 * 4-tier typographic hierarchy, visual progress indicators, and zero dead whitespace.
 */
export const PdfExportContainer: React.FC<PdfExportContainerProps> = ({
  data,
  results,
  includePhoto,
}) => {
  return (
    <div
      id="pdf-export-root"
      style={{
        position: 'absolute',
        left: '-9999px',
        top: '0px',
        width: '794px',
        zIndex: -1,
        pointerEvents: 'none',
        opacity: 1,
        visibility: 'visible',
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* 5-Page English Report (for high-fidelity PDF/JPG export) */}
      <PdfReportEnglish
        data={data}
        results={results}
        includePhoto={includePhoto}
        idPrefix="pdf-page-en"
      />

      {/* 5-Page Bengali Report (for high-fidelity PDF/JPG export) */}
      <PdfReportBengali
        data={data}
        results={results}
        includePhoto={includePhoto}
        idPrefix="pdf-page-bn"
      />
    </div>
  );
};
