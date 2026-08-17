import PageShell from '../components/PageShell'

const content = {
  shipping: {
    eyebrow: 'Delivery & care', title: 'Shipping & returns', intro: 'A clear, simple service policy for the storefront demo.',
    sections: [
      ['Shipping', 'Orders are presented with standard, express and priority delivery choices. Complimentary shipping activates above the configured threshold in the cart and checkout.'],
      ['Returns', 'For demonstration purposes, unopened products may be returned within 14 days. Production terms should be adapted to the merchant’s location, hygiene rules and consumer-protection requirements.'],
      ['Tracking', 'A production implementation can send tracking details after fulfillment. The current static build intentionally does not call a logistics provider.'],
    ],
  },
  privacy: {
    eyebrow: 'Policy', title: 'Privacy policy', intro: 'Demo copy showing how a minimal legal page can fit the brand system.',
    sections: [
      ['Data in this demo', 'Cart and wishlist selections are stored only in the browser using localStorage. Contact, account and checkout forms do not transmit data to a server.'],
      ['Production requirements', 'Before launch, replace this text with a policy covering the real controller, processors, analytics, marketing tools, retention periods, legal bases and user rights applicable to the business.'],
      ['Cookies', 'No custom tracking integration is included in this front-end demo. Add a compliant consent system if analytics or advertising technologies are introduced.'],
    ],
  },
  terms: {
    eyebrow: 'Policy', title: 'Terms & conditions', intro: 'Illustrative commerce terms for presentation only.',
    sections: [
      ['Demo status', 'Afrobeautyshop in this project is a fictional brand and the storefront does not accept real payments or create legally binding orders.'],
      ['Product information', 'Prices, product names, inventory and descriptions are fictional demonstration data. Replace them with merchant-approved information before production.'],
      ['Liability', 'These sample terms are not legal advice. A qualified professional should review the production terms for the jurisdictions in which the business operates.'],
    ],
  },
}

export default function InfoPage({ type }) {
  const page = content[type] || content.shipping
  return <PageShell><section className="container-page py-8 sm:py-12"><div className="max-w-4xl"><p className="eyebrow">{page.eyebrow}</p><h1 className="mt-3 display-title">{page.title}</h1><p className="mt-7 max-w-2xl text-sm leading-7 text-ink/60">{page.intro}</p><div className="mt-12">{page.sections.map(([title, text], i) => <div key={title} className="grid gap-4 border-t border-ink/10 py-7 sm:grid-cols-[180px_1fr]"><span className="font-display text-2xl">0{i+1} · {title}</span><p className="text-sm leading-7 text-ink/60">{text}</p></div>)}</div></div></section></PageShell>
}
