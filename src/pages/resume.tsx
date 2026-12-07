import { Document, Page, pdfjs } from "react-pdf";
import resumePDF from "../assets/kourosh_alasti_resume.pdf";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const options = {
  cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/cmaps/`,
  standardFontDataUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/standard_fonts/`,
};

function ResumePage() {
  const pdfOptions = useMemo(() => options, []);
  const [width, setWidth] = useState(720);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const update = () => setWidth(Math.min(760, window.innerWidth - 40));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="resume-page" id="content">
      <div className="resume-bar">
        <Link className="quick-link" to="/">
          Back
        </Link>
        <a className="quick-link" href={resumePDF} download="kouroshalasti-resume">
          Download
        </a>
      </div>
      {failed ? (
        <p className="resume-status">The résumé couldn't be shown. You can still download it.</p>
      ) : (
        <Document
          file={resumePDF}
          options={pdfOptions}
          loading={<p className="resume-status">Loading résumé</p>}
          onLoadError={() => setFailed(true)}
        >
          <Page pageNumber={1} width={width} className="resume-sheet" />
        </Document>
      )}
    </div>
  );
}

export default ResumePage;
