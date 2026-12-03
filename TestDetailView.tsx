import { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { TEST_METHODS, type TestMethod } from '../data/testMethods';

interface TestDetailViewProps {
  method: TestMethod;
  mobileQrMode: boolean;
  onToggleMobileQrMode: (mobile: boolean) => void;
  onBackToDirectory: () => void;
  onSelectTest: (testId: string) => void;
}

export function TestDetailView({
  method,
  mobileQrMode,
  onToggleMobileQrMode,
  onBackToDirectory,
  onSelectTest,
}: TestDetailViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [qrSvg, setQrSvg] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const currentIdx = TEST_METHODS.findIndex((m) => m.id === method.id);
  const prevMethod = currentIdx > 0 ? TEST_METHODS[currentIdx - 1] : null;
  const nextMethod =
    currentIdx >= 0 && currentIdx < TEST_METHODS.length - 1
      ? TEST_METHODS[currentIdx + 1]
      : null;

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?test=${method.id}`
      : `https://dsi-smart-lab.local/?test=${method.id}`;

  useEffect(() => {
    setImgFailed(false);
    setCopiedUrl(false);
    let active = true;
    QRCode.toString(shareUrl, {
      type: 'svg',
      margin: 1,
      width: 144,
      color: {
        dark: '#1B365D',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {
        if (active) setQrSvg('');
      });
    return () => {
      active = false;
    };
  }, [method.id, shareUrl]);

  function handleCopyLink() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopiedUrl(true);
        setTimeout(() => setCopiedUrl(false), 2000);
      });
    }
  }

  const VisualSupportCard = (
    <section className="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm">
      {!imgFailed ? (
        <img
          src={method.image}
          alt={method.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-48 md:h-56 object-cover bg-surface-container-high"
        />
      ) : (
        <div className="w-full h-48 md:h-56 bg-gradient-to-br from-primary-container to-surface-container-high flex flex-col items-center justify-center gap-2 p-gutter-md text-center">
          <span className="material-symbols-outlined text-[40px] text-primary" aria-hidden="true">
            precision_manufacturing
          </span>
          <span className="font-title text-title-md text-on-primary-container">
            {method.machine}
          </span>
          <span className="font-mono text-mono-sm text-primary">
            {method.std}
          </span>
        </div>
      )}
      <div className="px-gutter-md py-2.5 bg-surface-container border-t border-outline-variant flex items-center justify-between gap-2">
        <span className="font-body text-body-sm text-on-surface-variant">
          Machine Setup &amp; Specimen Clamping
        </span>
        <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
          {method.id}
        </span>
      </div>
    </section>
  );

  const HeaderCard = (
    <section className="bg-surface rounded-md border border-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-accent text-on-accent font-mono text-mono-sm">
          {method.std}
        </span>
        <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-primary-container text-on-primary-container font-mono text-mono-sm tabular-nums">
          {method.id}
        </span>
      </div>
      <h1 className="font-headline text-headline-md text-on-surface text-balance">
        {method.name}
      </h1>
      <p className="font-body text-body-sm text-on-surface-variant">
        Category: {method.categoryFull}
      </p>
    </section>
  );

  const SummaryGrid = (
    <section aria-label="Test Summary" className="grid grid-cols-2 gap-gutter-sm items-stretch">
      <div className="bg-surface rounded border border-outline-variant p-3 flex flex-col gap-1 h-full">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          Applicable Standard
        </span>
        <span className="font-mono text-mono-md text-on-surface">
          {method.std}
        </span>
      </div>
      <div className="bg-surface rounded border border-outline-variant p-3 flex flex-col gap-1 h-full">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          Testing Machine
        </span>
        <span className="font-title text-title-md text-on-surface">
          {method.machine}
        </span>
      </div>
      <div className="bg-surface rounded border border-outline-variant p-3 flex flex-col gap-1 h-full">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          Evaluation Metric
        </span>
        <span className="font-title text-title-md text-on-surface tabular-nums">
          {method.evaluationMetric}
        </span>
      </div>
      <div className="bg-surface rounded border border-outline-variant p-3 flex flex-col gap-1 h-full">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          Specimen Type
        </span>
        <span className="font-title text-title-md text-on-surface">
          {method.specimenType}
        </span>
      </div>
    </section>
  );

  const ProtocolSections = (
    <section className="flex flex-col gap-gutter-sm">
      <article className="bg-surface rounded-md border border-outline-variant p-gutter-md flex flex-col gap-1.5">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
            target
          </span>
          <h2 className="font-title text-title-md text-on-surface">
            Purpose of the Test
          </h2>
        </header>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {method.purpose}
        </p>
      </article>

      <article className="bg-surface rounded-md border border-outline-variant p-gutter-md flex flex-col gap-1.5">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
            science
          </span>
          <h2 className="font-title text-title-md text-on-surface">
            Testing Principle
          </h2>
        </header>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {method.principle}
        </p>
      </article>

      <article className="bg-surface rounded-md border border-outline-variant p-gutter-md flex flex-col gap-1.5">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
            precision_manufacturing
          </span>
          <h2 className="font-title text-title-md text-on-surface">
            Machine Description &amp; Setup
          </h2>
        </header>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {method.machineSetup}
        </p>
      </article>

      <article className="bg-surface rounded-md border border-outline-variant p-gutter-md flex flex-col gap-2">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
            format_list_numbered
          </span>
          <h2 className="font-title text-title-md text-on-surface">
            Test Procedure Overview
          </h2>
        </header>
        <ol className="list-decimal list-inside flex flex-col gap-1.5 font-body text-body-md text-on-surface-variant">
          {method.procedure.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </article>

      <article className="bg-accent-container rounded-md border border-accent/30 p-gutter-md flex flex-col gap-1.5">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px] text-accent" aria-hidden="true">
            warning
          </span>
          <h2 className="font-title text-title-md text-on-accent-container">
            What Failure Means
          </h2>
        </header>
        <p className="font-body text-body-md text-on-accent-container text-pretty">
          {method.failureMeaning}
        </p>
      </article>

      <article className="bg-surface rounded-md border border-outline-variant p-gutter-md flex flex-col gap-1.5">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
            engineering
          </span>
          <h2 className="font-title text-title-md text-on-surface">
            Practical Application
          </h2>
        </header>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {method.practicalApplication}
        </p>
      </article>
    </section>
  );

  const QrTagPanel = (
    <section className="bg-surface rounded-md border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-1.5 min-w-0">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          Floor Machine QR Tag
        </span>
        <span className="font-title text-title-md text-on-surface">
          {method.id} Diagnostic Link
        </span>
        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
          Scan directly on the shop floor to open this {method.std} protocol sheet.
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label text-label-md cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              {copiedUrl ? 'check' : 'content_copy'}
            </span>
            <span>{copiedUrl ? 'Copied QR URL' : 'Copy QR Link'}</span>
          </button>
        </div>
      </div>
      {qrSvg && (
        <div
          className="w-24 h-24 shrink-0 rounded border border-outline-variant bg-white p-1.5 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
          aria-label={`QR code for ${method.id}`}
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />
      )}
    </section>
  );

  if (mobileQrMode) {
    return (
      <div className="min-h-screen bg-surface-container-high/50 flex flex-col items-center">
        {/* Desktop helper bar above mobile frame */}
        <div className="hidden md:flex w-full bg-surface border-b border-outline-variant px-page-margin py-2.5 items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToDirectory}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Master Test Directory</span>
            </button>
            <span className="text-outline">|</span>
            <span className="font-mono text-mono-sm text-on-surface-variant">
              Mobile QR Sheet Preview ({method.id})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <select
              aria-label="Switch testing method"
              value={method.id}
              onChange={(e) => onSelectTest(e.target.value)}
              className="px-2.5 py-1.5 rounded-sm border border-outline bg-surface text-on-surface font-body text-body-sm"
            >
              {TEST_METHODS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id} — {item.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => onToggleMobileQrMode(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                desktop_windows
              </span>
              <span>Full Desktop View</span>
            </button>
          </div>
        </div>

        {/* Exact Mobile QR Screen Frame matching Test_Detail___SATRA_TM_161__QR_Mobile_.html */}
        <div className="min-h-screen md:min-h-[calc(100vh-49px)] w-full max-w-md mx-auto bg-background flex flex-col md:border-x md:border-outline-variant md:shadow-sm">
          <header className="sticky top-0 z-30 bg-primary text-on-primary px-gutter-md h-14 flex items-center justify-between gap-gutter-sm border-b border-primary-hover">
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={onBackToDirectory}
                aria-label="Back to Master Directory"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-primary-hover text-on-primary hover:opacity-90 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <div className="flex flex-col">
                <span className="font-headline text-label-lg text-on-primary leading-tight">
                  DSI SMART LAB
                </span>
                <span className="font-label text-label-sm text-primary-container">
                  QR Machine Diagnostic
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success-container text-on-success-container">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                qr_code_2
              </span>
              <span className="font-label text-label-sm">Verified</span>
            </span>
          </header>

          <main className="flex-1 px-gutter-md py-gutter-md flex flex-col gap-gutter-md">
            {HeaderCard}
            {SummaryGrid}
            {VisualSupportCard}
            {ProtocolSections}
            {QrTagPanel}
          </main>

          <footer className="bg-primary text-on-primary px-gutter-md py-gutter-md text-center">
            <p className="font-body text-body-sm text-primary-container">
              DSI Smart Lab • DSI Samson Industries QA
            </p>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
      {/* Breadcrumb & Machine Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-sm border-b border-outline-variant">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToDirectory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface border border-outline-variant hover:border-primary font-label text-label-md text-on-surface transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Master Directory</span>
          </button>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            {method.id} · {method.std}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!prevMethod}
            onClick={() => prevMethod && onSelectTest(prevMethod.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-surface border border-outline-variant font-label text-label-md text-on-surface disabled:opacity-40 hover:border-primary transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            <span>Prev</span>
          </button>
          <button
            type="button"
            disabled={!nextMethod}
            onClick={() => nextMethod && onSelectTest(nextMethod.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-surface border border-outline-variant font-label text-label-md text-on-surface disabled:opacity-40 hover:border-primary transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
          </button>
          <button
            type="button"
            onClick={() => onToggleMobileQrMode(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-accent text-on-accent hover:opacity-90 font-label text-label-md transition-opacity cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              smartphone
            </span>
            <span>QR Mobile View</span>
          </button>
        </div>
      </div>

      {/* Responsive 2-column Desktop Split preserving exact Stitch Card hierarchy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          {HeaderCard}
          {SummaryGrid}
          {VisualSupportCard}
          {QrTagPanel}
        </div>
        <div className="lg:col-span-7">
          {ProtocolSections}
        </div>
      </div>
    </div>
  );
}
