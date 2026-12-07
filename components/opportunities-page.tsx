"use client";

import Image from "next/image";
import Link from "next/link";
import { ContentPage, PageIntro } from "@/components/content-page";
import ArrowIcon from "@/components/arrow-icon";
import { useEffect, useRef, useState } from "react";

const opportunities = [
  { number: "01", title: "Creative industries", summary: "Eksplorasi pemanfaatan teknologi 3D Printing dalam industri kreatif untuk mengubah ide, ilustrasi, dan desain menjadi karya fisik yang nyata.", text: "Creative Industries membahas pemanfaatan teknologi 3D printing di industri kreatif, terutama untuk mewujudkan ilustrasi, desain karakter, maupun eksplorasi bentuk menjadi objek fisik yang nyata. Pembahasan ini memberi wawasan tentang bagaimana daya cipta dan keahlian desain dapat diwujudkan menjadi sesuatu yang dapat disentuh.", image: "/assets/opportunity-model.png", imageWidth: 452, imageHeight: 296, source: "", tag: "DESIGN / OBJECTS" },
  { number: "02", title: "Business ideas", summary: "Eksplorasi peluang bisnis berbasis teknologi 3D Printing melalui produk custom dan inovatif yang memiliki nilai jual serta potensi untuk dikembangkan menjadi usaha.", text: "Business Ideas membahas pemanfaatan teknologi 3D printing sebagai peluang usaha. Produk dapat dimulai dari uji coba skala kecil atau pesanan khusus (custom order), lalu dikembangkan dengan menonjolkan keunikan produk. Ini menunjukkan bahwa teknologi 3D printing dapat bernilai komersial hingga berkembang menjadi bisnis.", image: "/assets/opportunity-lantern.png", imageWidth: 452, imageHeight: 296, source: "", tag: "PRODUCT / BUSINESS" },
  { number: "03", title: "Case studies", summary: "Pelajari penerapan teknologi 3D Printing melalui studi kasus nyata, mulai dari proses pengembangan produk hingga pemanfaatannya sebagai peluang bisnis.", source: "https://elsstudio.id", text: "Case Studies memberikan wawasan tentang penerapan dan alur pengembangan produk berbasis 3D printing. Dari studi kasus, kita dapat mempelajari bagaimana seseorang memanfaatkan teknologi 3D printing sebagai peluang untuk berbisnis.", image: "/assets/opportunity-print.png", imageWidth: 452, imageHeight: 296, tag: "PROCESS / STORIES" },
];

export default function OpportunitiesPage() {
  const [activeOpportunity, setActiveOpportunity] = useState<(typeof opportunities)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeOpportunity && !dialog.open) dialog.showModal();
    if (!activeOpportunity && dialog.open) dialog.close();
  }, [activeOpportunity]);

  return (
    <ContentPage className="opportunities-page">
      <PageIntro index="03 / 05 · OPPORTUNITIES" title="Creative Opportunities" description="Teknologi 3D mempertemukan kreativitas, keterampilan, dan peluang untuk membangun sesuatu yang baru." />
      <div className="opportunities-intro page-rule-section">
        <p className="editorial-kicker">Find your direction</p>
        <p className="opportunities-lead">Setiap ide bisa menjadi awal dari jalur yang berbeda.</p>
      </div>
      <section className="opportunity-list" aria-label="Peluang kreatif">
        {opportunities.map((item) => (
          <article className="opportunity-card" key={item.number}>
            <div className="opportunity-index"><span>{item.number}</span><span className="editorial-kicker">{item.tag}</span></div>
            <figure style={{ aspectRatio: item.imageWidth / item.imageHeight }}><Image src={item.image} alt={item.title} fill sizes="(max-width: 760px) 86vw, 32vw" /></figure>
            <div className="opportunity-copy"><h2>{item.title}</h2><p>{item.summary}</p><button type="button" className="text-link" onClick={() => setActiveOpportunity(item)}>Explore this path <ArrowIcon /></button></div>
          </article>
        ))}
      </section>
      <dialog
        className="opportunity-dialog"
        ref={dialogRef}
        aria-labelledby="opportunity-dialog-title"
        onClose={() => setActiveOpportunity(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {activeOpportunity && (
          <div className="opportunity-dialog-content">
            <button
              type="button"
              className="opportunity-dialog-close"
              aria-label="Close details"
              autoFocus
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
            <div className="opportunity-dialog-image" style={{ aspectRatio: activeOpportunity.imageWidth / activeOpportunity.imageHeight }}>
              <Image
                src={activeOpportunity.image}
                alt={activeOpportunity.title}
                fill
                sizes="(max-width: 820px) 90vw, 42vw"
              />
            </div>
            <div className="opportunity-dialog-copy">
              <p className="editorial-kicker">{activeOpportunity.number} / {activeOpportunity.tag}</p>
              <h2 id="opportunity-dialog-title">{activeOpportunity.title}</h2>
              <p>{activeOpportunity.text}</p>
              {activeOpportunity.source && (
                <>
                  <p className="opportunity-source-note">Contoh case studies dapat dilihat dari salah satu usaha 3D Printing dari elsstudio</p>
                  <a className="text-link" href={activeOpportunity.source} target="_blank" rel="noreferrer">
                    elsstudio.id <ArrowIcon />
                  </a>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
      <section className="opportunities-cta"><p className="editorial-kicker">Ready to begin?</p><h2>Pilih satu ide. Mulai dari sana.</h2><Link href="/create" className="cta content-page-cta">Start creating</Link></section>
    </ContentPage>
  );
}
