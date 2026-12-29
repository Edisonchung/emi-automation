const refs = [
  { client: "Lotus's Stores (Malaysia) — Data Centre Racks", meta: '2026 · Shah Alam & Kuala Lumpur · Data Centre Infrastructure', desc: 'Supply, delivery and installation of four Vertiv VE 42U server racks (600 × 1200 mm, front and split-rear mesh doors) and eight Vertiv monitored rack PDUs (32 A, 7.3 kW, 36 × C13 and 6 × C19 outlets) across two sites — HeiTech Village 2, Shah Alam and the Kepong head office.' },
  { client: 'Universiti Malaya — Faculty of Dentistry', meta: '2026 · Kuala Lumpur · Materialise licence supply', desc: 'Supply of a Materialise Mimics licence to the Faculty of Dentistry — quotation, Materialise ordering with the faculty named as end user, and electronic licence delivery.' },
  { client: "Lotus's Stores (Malaysia) — PDF Software Licences", meta: '2026 · Kuala Lumpur · PDF-XChange licence supply', desc: "Supply of a PDF-XChange Editor Plus 3 User Pack to the Kepong head office, including licence registration, ordering with Lotus's named as end user, electronic delivery and setup instructions." },
  { client: 'Flow Solution (Penang) Sdn Bhd', meta: '2026 · Penang & KL · Industrial Distribution', desc: "Design of a composable, multi-site AI-enabled CCTV and network surveillance platform — ONVIF cameras, on-site edge-AI recording, isolated VLANs and a unified CCTV/network dashboard across the group's premises — plus delivery of a sovereign, self-hosted cloud data-exchange platform (S3-compatible object storage on the client's own domain, zero egress, no vendor lock-in). Phased rollout from the new Simpang Ampat HQ." },
  { client: 'STMicroelectronics', meta: '2023 · Muar · Semiconductor', desc: 'Supply of Booster Pump VFD Panel and PLC Panel complete with full instrumentation and network cabling for production facility automation.' },
  { client: 'PBAPP — Bukit Gedung Pumping Station', meta: '2023 · Penang · Water Utilities', desc: 'PLC Panel Expansion at PBAPP Bukit Gedung Pumping Station. Full upgrading works completed within a critical 8-hour scheduled downtime window.' },
  { client: 'IBM Bridge Data Center', meta: '2023 · Johor Bahru · IT Infrastructure', desc: 'IBM server motherboard replacement including hardware installation, BIOS/firmware updates, compatibility validation, and full system configuration for mission-critical infrastructure.' },
  { client: 'Kiara Indah & Nilam Sari Telemetry', meta: '2023 · Seremban · Multi-Site Utilities', desc: 'End-to-end Telemetry System deployment across Kiara Indah and Nilam Sari sites — PLC Panels, Flowmeters, Level Sensors, Pressure Transmitters and data loggers.' },
  { client: "HP / Dell Server Fleet", meta: 'Penang & KL · IT Infrastructure', desc: 'HP DL380 server maintenance and Dell PowerEdge hard drive replacement — RAID configuration, firmware updates, and network connectivity verification across enterprise environments.' },
  { client: "Lotus's Stores (Malaysia)", meta: '2025 · Kuala Lumpur · Retail Enterprise', desc: "Supply, onsite delivery, installation, testing and commissioning of 8 units Epson EB-2255U WUXGA 3LCD projectors at Lotus's Head Office Technology Department — inclusive of lens alignment, cabling, and after-hours works." },
]

export default function References() {
  return (
    <section id="references" className="section-pad" style={{ padding: '80px 56px', borderTop: '1px solid var(--border)' }}>
      <h2 className="fade-up" style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 'clamp(34px,4vw,54px)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--white)', marginBottom: '12px' }}>Project References</h2>
      <p className="fade-up" style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '52px', lineHeight: 1.65, maxWidth: '680px', transitionDelay: '0.05s' }}>
        A track record spanning semiconductor manufacturing, water utilities, data centers and enterprise retail across Malaysia. Customer references available on request.
      </p>
      <div className="refs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2px' }}>
        {refs.map((r, i) => (
          <div key={i} className="fade-up" style={{
            background: 'var(--mid)', padding: '36px 30px',
            borderLeft: '3px solid var(--red)',
            transitionDelay: `${(i % 3) * 0.08}s`
          }}>
            <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: '18px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--white)', marginBottom: '5px' }}>{r.client}</div>
            <div style={{ fontSize: '11px', color: 'var(--red)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '14px', fontWeight: 600 }}>{r.meta}</div>
            <div style={{ fontSize: '13.5px', color: 'rgba(200,200,200,0.64)', lineHeight: 1.66 }}>{r.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
