"use client";

import Image from "next/image";
import Link from "next/link";
import { ContentPage, PageIntro } from "@/components/content-page";
import ArrowIcon from "@/components/arrow-icon";
import { useEffect, useRef, useState } from "react";

const stages = [
  { number: "01", label: "3D Model", image: "/assets/process-step-1.png", description: "Proses dimulai dengan model digital yang menentukan bentuk, ukuran, dan detail objek sebelum dicetak." },
  { number: "02", label: "Slicing", image: "/assets/process-step-2.png", description: "Perangkat lunak slicing membagi model menjadi lapisan dan mengubahnya menjadi instruksi yang dibaca printer." },
  { number: "03", label: "Printing", image: "/assets/process-step-3.png", description: "Printer mengikuti jalur cetak dan mengeluarkan material untuk mulai membentuk objek." },
  { number: "04", label: "Layer by layer", image: "/assets/process-step-4.png", description: "Material ditambahkan lapis demi lapis. Setiap lapisan menyatu untuk membangun tinggi dan detail objek." },
  { number: "05", label: "Final product", image: "/assets/process-step-5.png", description: "Material ditambahkan lapis demi lapis. Setiap lapisan menyatu untuk membangun tinggi dan detail objek." },
];

const types = [
  { name: "FDM", image: "/assets/bg-printer.png", text: "Filamen dilelehkan dan disusun berlapis untuk membentuk objek yang kuat dan fungsional." },
  { name: "SLA", image: "/assets/bg-mug.png", text: "Resin cair dipadatkan dengan cahaya untuk menghasilkan detail permukaan yang halus." },
  { name: "SLS", image: "/assets/bg-products.png", text: "Serbuk material disatukan secara selektif untuk membuat bentuk kompleks tanpa banyak penyangga." },
];

export default function PrintingPage() {
  const [activeStage, setActiveStage] = useState<(typeof stages)[number] | null>(null);
  const [activeType, setActiveType] = useState<(typeof types)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const typeDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeStage && !dialog.open) dialog.showModal();
    if (!activeStage && dialog.open) dialog.close();
  }, [activeStage]);

  useEffect(() => {
    const dialog = typeDialogRef.current;
    if (!dialog) return;
    if (activeType && !dialog.open) dialog.showModal();
    if (!activeType && dialog.open) dialog.close();
  }, [activeType]);

  return (
    <ContentPage className="printing-page">
      <PageIntro index="02 / 05 · 3D PRINTING" title="What is 3D Printing?" description="Dari model digital ke objek nyata, lapis demi lapis. Kenali proses yang membuka cara baru untuk merancang dan membuat." />

      <section className="printing-explainer page-rule-section">
        <div className="printing-copy">
          <p className="editorial-kicker">Sebuah proses aditif</p>
          <h2>Membentuk ide, satu lapisan dalam satu waktu.</h2>
          <p>3D printing membuat objek dengan menambahkan material secara bertahap berdasarkan model digital. Proses ini memberi ruang untuk mencoba bentuk, ukuran, dan fungsi dengan lebih cepat.</p>
        </div>
        <figure className="printing-hero-image">
          <Image src="/assets/printing-header.png" alt="Kepala printer 3D sedang membentuk objek" fill priority sizes="(max-width: 760px) 100vw, 58vw" />
          <figcaption>FROM DIGITAL MODEL TO PHYSICAL FORM</figcaption>
        </figure>
      </section>

      <section className="process-section page-rule-section">
        <div className="section-heading"><p className="editorial-kicker">The process</p><p className="section-note">Lima tahap dari ide awal hingga hasil akhir.</p></div>
        <div className="process-steps">
          {stages.map((stage, index) => (
            <div className="process-step" key={stage.number}>
              <span className="process-number">{stage.number}</span>
              <button type="button" className="process-visual" aria-label={`Open ${stage.label} details`} onClick={() => setActiveStage(stage)}>
                <Image src={stage.image} alt={stage.label} fill sizes="(max-width: 760px) 40vw, 16vw" />
              </button>
              <p>{stage.label}</p>
              {index < stages.length - 1 && <span className="process-arrow"><ArrowIcon direction="right" /></span>}
            </div>
          ))}
        </div>
      </section>

      <dialog
        className="process-dialog"
        ref={dialogRef}
        aria-labelledby="process-dialog-title"
        onClose={() => setActiveStage(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {activeStage && (
          <div className="process-dialog-content">
            <button type="button" className="process-dialog-close" aria-label="Close details" autoFocus onClick={() => dialogRef.current?.close()}>×</button>
            <div className="process-dialog-image">
              <Image src={activeStage.image} alt={activeStage.label} fill sizes="(max-width: 820px) 90vw, 42vw" />
            </div>
            <div className="process-dialog-copy">
              <p className="editorial-kicker">{activeStage.number} / THE PROCESS</p>
              <h2 id="process-dialog-title">{activeStage.label}</h2>
              <p>{activeStage.description}</p>
            </div>
          </div>
        )}
      </dialog>

      <section className="types-section page-rule-section">
        <div className="section-heading"><p className="editorial-kicker">Choose a process</p><p className="section-note">Setiap teknologi punya karakter dan kegunaan yang berbeda.</p></div>
        <div className="printing-types-grid">
          {types.map((type) => (
            <article className="printing-type" key={type.name}>
              <button type="button" className="printing-type-image" aria-label={"Open " + type.name + " details"} onClick={() => setActiveType(type)}><Image src={type.image} alt={`Contoh hasil proses ${type.name}`} fill sizes="(max-width: 760px) 100vw, 32vw" /></button>
              <div className="printing-type-copy"><p className="editorial-kicker">Process / {type.name}</p><h3>{type.name}</h3><p>{type.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <dialog
        className="process-dialog"
        ref={typeDialogRef}
        aria-labelledby="type-dialog-title"
        onClose={() => setActiveType(null)}
        onClick={(event) => {
          if (event.target === typeDialogRef.current) typeDialogRef.current?.close();
        }}
      >
        {activeType && (
          <div className="process-dialog-content">
            <button type="button" className="process-dialog-close" aria-label="Close details" autoFocus onClick={() => typeDialogRef.current?.close()}>×</button>
            <div className="process-dialog-image">
              <Image src={activeType.image} alt={`Contoh hasil proses ${activeType.name}`} fill sizes="(max-width: 820px) 90vw, 42vw" />
            </div>
            <div className="process-dialog-copy">
              <p className="editorial-kicker">PROCESS / {activeType.name}</p>
              <h2 id="type-dialog-title">{activeType.name}</h2>
              <p>{activeType.text}</p>
            </div>
          </div>
        )}
      </dialog>

      <section className="materials-section page-rule-section">
        <figure><Image src="/assets/material-study.png" alt="Kotak kecil hasil cetak 3D" fill sizes="(max-width: 760px) 100vw, 45vw" /></figure>
        <div><p className="editorial-kicker">Material study</p><h2>Material memberi ide karakter.</h2><p>PLA, PETG, resin, dan material lain membawa tekstur, kekuatan, serta hasil akhir yang berbeda. Pilihan yang tepat dimulai dari tujuan objek yang ingin dibuat.</p><Link className="text-link" href="/opportunities">Lihat peluang material <ArrowIcon /></Link></div>
      </section>

      <section className="applications-section">
        <p className="editorial-kicker">Made for many ideas</p>
        <h2>Applications</h2>
        <div className="application-links"><Link href="/create"><span>01</span><strong>Prototype & product design</strong><ArrowIcon /></Link><Link href="/opportunities"><span>02</span><strong>Creative business</strong><ArrowIcon /></Link></div>
      </section>
    </ContentPage>
  );
}
