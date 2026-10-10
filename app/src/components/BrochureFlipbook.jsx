import React, { useState, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import portfolioPdf from '../assets/os one portfolio.pdf';


// Set up the worker for pdfjs to properly load the PDF without build issues
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Create a functional component wrapper for the page since HTMLFlipBook requires forwardRef
const PdfPage = React.forwardRef(({ pageNumber }, ref) => {
  return (
    <div className="page bg-white shadow-2xl overflow-hidden" ref={ref}>
      <Page
        pageNumber={pageNumber}
        renderTextLayer={false}
        renderAnnotationLayer={false}
        width={1000} // Render at high resolution for sharpness
        className="flex items-center justify-center w-full h-full [&>canvas]:!w-full [&>canvas]:!h-auto"
      />
    </div>
  );
});

const BrochureFlipbook = () => {
  const [numPages, setNumPages] = useState(null);
  const [loadingError, setLoadingError] = useState(false);
  const bookRef = useRef(null);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setLoadingError(false);
  }

  function onDocumentLoadError(error) {
    console.error("Failed to load PDF:", error);
    setLoadingError(true);
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 flex flex-col items-center pb-20 px-4">
      <div className="max-w-4xl w-full text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-inter tracking-tight">
          Product Portfolio
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover our comprehensive range of medical simulation solutions.
        </p>
      </div>

      <div
        className="flex items-center justify-center relative z-0 mx-auto mt-4 px-2 w-full group"
        style={{ maxWidth: 'calc((100vh - 250px) * 1.35)' }}
      >
        {loadingError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg shadow-sm">
            <h3 className="font-bold text-lg mb-1">Could not load portfolio PDF</h3>
            <p>Please make sure the file exists at <b>src/assets/os one portfolio.pdf</b>.</p>
          </div>
        )}

        <Document
          file={portfolioPdf} // The PDF imported from the assets folder
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          className="flex justify-center w-full h-full"
          loading={
            <div className="flex flex-col items-center justify-center">
              <div className="w-12 h-12 border-4 border-[#01c2cc] border-t-transparent rounded-full animate-spin mb-4"></div>
              <div className="text-xl text-gray-600 font-medium">Loading Brochure...</div>
            </div>
          }
        >
          {numPages && (
            <div className="shadow-2xl rounded-lg flex justify-center items-center w-full h-full px-2 md:px-8 relative">
              {/* Previous Button */}
              <button 
                onClick={() => bookRef.current?.pageFlip().flipPrev()}
                className="absolute left-0 z-20 top-1/2 -translate-y-1/2 -ml-2 md:-ml-6 bg-white/90 hover:bg-white text-[#01c2cc] p-3 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.15)] opacity-80 hover:opacity-100 transition-all focus:outline-none"
                aria-label="Previous page"
              >
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              
              <HTMLFlipBook
                ref={bookRef}
                width={800}
                height={1131} // Standard A4 ratio
                size="stretch"
                minWidth={315}
                maxWidth={1000}
                minHeight={400}
                maxHeight={1414}
                maxShadowOpacity={0.5}
                showCover={true}
                mobileScrollSupport={true}
                className="demo-book"
                usePortrait={true}
              >
                {Array.from(new Array(numPages), (el, index) => (
                  <PdfPage key={`page_${index + 1}`} pageNumber={index + 1} />
                ))}
              </HTMLFlipBook>

              {/* Next Button */}
              <button 
                onClick={() => bookRef.current?.pageFlip().flipNext()}
                className="absolute right-0 z-20 top-1/2 -translate-y-1/2 -mr-2 md:-mr-6 bg-white/90 hover:bg-white text-[#01c2cc] p-3 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.15)] opacity-80 hover:opacity-100 transition-all focus:outline-none"
                aria-label="Next page"
              >
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          )}
        </Document>
      </div>
    </div>
  );
};

export default BrochureFlipbook;
