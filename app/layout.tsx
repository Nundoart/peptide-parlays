import type { Metadata } from "next";
import "./globals.css";
import "./marketplace.css";
import "./community.css";

const siteUrl = "https://peptide-parlays-q82q.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Peptide Parlays | Community Reviews & Research",
    template: "%s | Peptide Parlays",
  },
  description:
    "Explore source-aware peptide discussions, community reviews, and links to primary research and regulatory information.",
  keywords: [
    "peptide reviews",
    "peptide research",
    "BPC-157 discussion",
    "CJC-1295 discussion",
    "TB-500 discussion",
    "peptide safety",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Peptide Parlays",
    title: "Peptide Parlays | Community Reviews & Research",
    description: "Source-aware peptide reviews, discussions, and primary research links.",
  },
  twitter: {
    card: "summary",
    title: "Peptide Parlays | Community Reviews & Research",
    description: "Source-aware peptide reviews, discussions, and primary research links.",
  },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Peptide Parlays",
  url: siteUrl,
  description: "Source-aware peptide community reviews, discussions, and research links.",
  inLanguage: "en-US",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased"><div dangerouslySetInnerHTML={{__html:"<site-content-finder></site-content-finder>"}}/><script dangerouslySetInnerHTML={{__html:"(function mountEditionFinder(label,selector){\n if(customElements.get('site-content-finder'))return;\n class ContentFinder extends HTMLElement{\n connectedCallback(){\n if(this.shadowRoot)return;\n const root=this.attachShadow({mode:'open'});\n root.innerHTML='<style>:host{display:block;color:#172126;background:#f6f7f6;border-bottom:1px solid #c8cfcc;font:500 15px/1.45 system-ui;text-align:left}details{max-width:78rem;margin:auto;padding:0 1rem}summary{width:fit-content;padding:.55rem 0;cursor:pointer;font-weight:650}input{box-sizing:border-box;width:100%;font:inherit;padding:.65rem;border:1px solid #798582;border-radius:4px;color:#172126;background:white}ul{list-style:none;padding:0;margin:.5rem 0 1rem;max-height:17rem;overflow:auto}li button{border:0;border-bottom:1px solid #d6ddda;background:transparent;color:#172126;display:block;text-align:left;font:inherit;width:100%;padding:.6rem;cursor:pointer}button:hover,button:focus-visible{background:#e3ebe7}</style><details><summary></summary><input type=\"search\" aria-label=\"Filter this page\" placeholder=\"Type to filter this page\"><ul></ul><p role=\"status\"></p></details>';\n const details=root.querySelector('details'),input=root.querySelector('input'),list=root.querySelector('ul'),status=root.querySelector('p');\n root.querySelector('summary').textContent=label;\n const render=()=>{list.replaceChildren();const seen=new Set();let count=0;const query=input.value.trim().toLowerCase();for(const item of document.querySelectorAll(selector)){if(!item.getClientRects().length)continue;const title=(item.innerText||'').trim().replace(/\\s+/g,' ');if(!title||seen.has(title)||!title.toLowerCase().includes(query))continue;seen.add(title);count++;if(count>80)continue;const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.textContent=title;button.onclick=()=>{details.open=false;item.setAttribute('tabindex','-1');item.focus({preventScroll:true});item.scrollIntoView({block:'center'})};li.append(button);list.append(li)}status.textContent=count?(count>80?'Showing the first 80 of '+count+' matches.':count+' matching items.'):'No matches on this page.'};\n details.ontoggle=()=>{if(details.open){input.value='';render();input.focus()}};input.oninput=render;\n }}\n customElements.define('site-content-finder',ContentFinder);\n})(\"Find a discussion or source\",\"main h2,main h3,main article a\")"}}/>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
