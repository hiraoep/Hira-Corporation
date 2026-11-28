import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buildOrganizationJsonLd, defaultSeo, getPageSeo, siteUrl } from '../seo/site'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

function upsertJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

/** Per-route SEO + Organization JSON-LD for Google, GEO, and AI citation. */
export function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = getPageSeo(pathname)
    const url = `${siteUrl}${page.path === '/' ? '/' : page.path}`
    const title = page.title
    const description = page.description
    const image = defaultSeo.image

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    upsertMeta('name', 'googlebot', 'index, follow')
    upsertMeta('name', 'author', 'Hira Corporation')
    upsertMeta('name', 'geo.region', 'PK-PB')
    upsertMeta('name', 'geo.placename', 'Rawalpindi')
    upsertMeta('name', 'geo.position', '33.5973;73.0479')
    upsertMeta('name', 'ICBM', '33.5973, 73.0479')
    upsertMeta('name', 'citation_author', 'Hira Corporation')
    upsertMeta('name', 'citation_title', title)

    upsertMeta('property', 'og:type', page.ogType ?? 'website')
    upsertMeta('property', 'og:site_name', defaultSeo.siteName)
    upsertMeta('property', 'og:locale', defaultSeo.locale)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', image)

    upsertMeta('name', 'twitter:card', defaultSeo.twitterCard)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)

    upsertLink('canonical', url)
    upsertJsonLd('hira-org-jsonld', buildOrganizationJsonLd())

    const gsc = import.meta.env.VITE_GSC_VERIFICATION as string | undefined
    if (gsc) {
      upsertMeta('name', 'google-site-verification', gsc)
    }
  }, [pathname])

  return null
}
