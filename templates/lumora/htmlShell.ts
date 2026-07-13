/**
 * Lumora Dental — HTML shell for the Pitchsite renderer.
 *
 * This is BODY CONTENT ONLY — no <html>, <head>, or <body> wrapper tags.
 * Next.js provides the outer document shell; the renderer injects the
 * template CSS link and palette <style> block into the page's <head> via
 * standard Next.js mechanisms (see app/[clientId]/page.tsx).
 *
 * Asset paths have been rewritten from `assets/...` to `/templates/lumora/assets/...`
 * so they resolve correctly when served from Next.js public/.
 *
 * Human-readable content is replaced with {{slotKey}} tokens matching structure.ts.
 * Webflow IX2 / GSAP / slider infrastructure is preserved.
 *
 * Sections dropped for brevity (not easily slotted / Webflow-runtime-dependent):
 *   - story_slider (5-panel stats carousel — Webflow slider runtime required)
 *   - section_value (tabbed "Why Choose Us" accordion)
 *   - section_testimonial
 *   - FAQ accordion section
 *   - blog preview section
 *
 * Kept: navbar, hero (with carousel), about header, services (4 cards), CTA, footer.
 *
 * Special tokens:
 *   {{SERVICES_CARDS}} — expanded to service card HTML by substitute()
 *   {{IMAGE_GUARD_SCRIPT}} — injected by the page component (not expanded here)
 */
export const LUMORA_HTML_SHELL = /* html */ `
<!-- font loader -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link href="https://fonts.gstatic.com" rel="preconnect"/>
<script src="https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js"></script>
<script>WebFont.load({google:{families:["Sora:300,400,500,600,700"]}});</script>
<script>!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);</script>
<link href="/templates/lumora/assets/img/favicon.svg" rel="shortcut icon" type="image/x-icon"/>
<script src="/templates/lumora/assets/js/gsap.min.js"></script>
<script src="/templates/lumora/assets/js/ScrollTrigger.min.js"></script>

<div class="page-wrapper">

  <!-- ═══════════════════════════════ NAVBAR ═══════════════════════════════ -->
  <div data-collapse="medium" data-animation="default" data-duration="400"
       data-easing="ease" data-easing2="ease" role="banner"
       class="navbar_wrap w-nav">
    <div class="navbar_container">
      <a href="#" class="navbar_logo w-nav-brand">
        <img loading="eager"
             src="{{logo}}"
             alt="{{businessName}} logo"
             class="logo_image"/>
      </a>
      <div class="navbar-content_wrap">
        <nav role="navigation" class="navbar_menu w-nav-menu">
          <a href="#" class="navbar_link w-inline-block"><div>Home</div></a>
          <a href="#about" class="navbar_link w-inline-block"><div>About Us</div></a>
          <a href="#services" class="navbar_link w-inline-block"><div>Services</div></a>
          <a href="#contact" class="navbar_link w-inline-block"><div>Contact</div></a>
        </nav>
        <div class="navbar-button_wrapper">
          <div class="navbar_button hide-mobile">
            <div class="button-container">
              <a href="{{ctaUrl}}" class="button_primary w-variant-fb89ee7f-8db1-8e54-55c6-075f0151c951 w-inline-block">
                <div class="button_inner">
                  <div class="button-text_wrap"><div class="button_text">{{ctaText}}</div></div>
                  <div class="button-icon_group w-variant-fb89ee7f-8db1-8e54-55c6-075f0151c951">
                    <div class="button-icon_wrap w-variant-fb89ee7f-8db1-8e54-55c6-075f0151c951">
                      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                        <path d="M4.70139 0.75L10.5303 0.750201L10.5303 6.55165M0.530334 10.75L10.2896 0.990932" stroke="currentColor" stroke-width="1.5"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div class="navbar-toggler-button w-nav-button">
            <div class="navbar-toggle_icon">
              <div class="navbar-toggler_bar_top"></div>
              <div class="navbar-toggler_bar-middle"><div class="navbar-toggler_bar-middle_inner"></div></div>
              <div class="navbar_toggler-bar-bottom"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ═══════════════════════════════ MAIN ═══════════════════════════════ -->
  <main class="main-wrapper">

    <!-- ─── HERO ─── -->
    <header id="home" class="section_hero is-home-hero">
      <div class="section-padding padding-home-hero">
        <div class="container">
          <div class="section_component">
            <div class="home-hero_content">
              <div class="margin-bottom margin-16px">
                <h1 class="hero-text-split" data-w-id="hero-headline" style="opacity:0">{{heroHeadline}}</h1>
              </div>
              <div class="margin-bottom margin-32px">
                <p data-w-id="hero-subhead" style="opacity:0" class="home-hero_para">{{heroSubhead}}</p>
              </div>
              <div data-w-id="hero-cta" style="opacity:0" class="button-container">
                <a href="{{ctaUrl}}"
                   class="button_primary w-variant-62db4792-8717-dbe8-e811-0d36eb02f9ec w-inline-block">
                  <div class="button_inner">
                    <div class="button-text_wrap"><div class="button_text">{{ctaText}}</div></div>
                    <div class="button-icon_group w-variant-62db4792-8717-dbe8-e811-0d36eb02f9ec">
                      <div class="button-icon_wrap">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                          <path d="M4.70139 0.75L10.5303 0.750201L10.5303 6.55165M0.530334 10.75L10.2896 0.990932" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- info strip -->
      <div data-w-id="our-info" style="opacity:0" class="our-info_wrap">
        <div class="section-padding">
          <div class="container">
            <div class="section_component">
              <div class="our-info_list">
                <div class="our-info_item">
                  <div class="our-info_item-header">
                    <div class="our-info_icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 40 40" fill="none">
                        <path d="M35.625 21.875H35.4231L32.4594 14.465C32.2292 13.8837 31.8292 13.3854 31.3116 13.0348C30.7939 12.6843 30.1827 12.4979 29.5575 12.5H25V11.875C24.999 11.0465 24.6694 10.2522 24.0836 9.66639C23.4978 9.08055 22.7035 8.75099 21.875 8.75H16.25V8.125C16.25 7.2962 15.9208 6.50134 15.3347 5.91529C14.7487 5.32924 13.9538 5 13.125 5C12.2962 5 11.5013 5.32924 10.9153 5.91529C10.3292 6.50134 10 7.2962 10 8.125V8.75H4.375C3.5465 8.75099 2.75222 9.08055 2.16639 9.66639C1.58055 10.2522 1.25099 11.0465 1.25 11.875V28.125C1.25099 28.9535 1.58055 29.7478 2.16639 30.3336C2.75222 30.9194 3.5465 31.249 4.375 31.25H6.925C7.07444 32.2905 7.594 33.2423 8.3884 33.9308C9.18281 34.6193 10.1988 34.9982 11.25 34.9982C12.3012 34.9982 13.3172 34.6193 14.1116 33.9308C14.906 33.2423 15.4256 32.2905 15.575 31.25H26.925C27.0744 32.2905 27.594 33.2423 28.3884 33.9308C29.1828 34.6193 30.1988 34.9982 31.25 34.9982C32.3012 34.9982 33.3172 34.6193 34.1116 33.9308C34.906 33.2423 35.4256 32.2905 35.575 31.25H36.875C37.3723 31.25 37.8492 31.0525 38.2008 30.7008C38.5525 30.3492 38.75 29.8723 38.75 29.375V25C38.749 24.1715 38.4194 23.3772 37.8336 22.7914C37.2478 22.2056 36.4535 21.876 35.625 21.875Z" fill="currentColor"/>
                      </svg>
                    </div>
                    <h2 class="our-info_title">Book a Visit</h2>
                  </div>
                  <div class="our-info_item-body">
                    <a href="{{ctaUrl}}" class="our-info_item-link w-inline-block">
                      <div class="our-info_item-para">{{ctaText}}</div>
                    </a>
                  </div>
                </div>
                <div class="our-info_item">
                  <div class="our-info_item-header">
                    <div class="our-info_icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 40 40" fill="none">
                        <g clip-path="url(#ph1)">
                          <path d="M20 0.9375C9.48875 0.9375 0.9375 9.48875 0.9375 20C0.9375 30.5106 9.48875 39.0625 20 39.0625C30.5106 39.0625 39.0625 30.5106 39.0625 20C39.0625 9.48875 30.5106 0.9375 20 0.9375ZM20 37.1875C10.5225 37.1875 2.8125 29.4769 2.8125 20C2.8125 10.5225 10.5225 2.8125 20 2.8125C29.4769 2.8125 37.1875 10.5225 37.1875 20C37.1875 29.4769 29.4769 37.1875 20 37.1875Z" fill="currentColor"/>
                        </g>
                        <defs><clipPath id="ph1"><rect width="40" height="40" fill="currentColor"/></clipPath></defs>
                      </svg>
                    </div>
                    <h2 class="our-info_title">Call Us</h2>
                  </div>
                  <div class="our-info_item-body">
                    <a href="tel:{{phone}}" class="our-info_item-link w-inline-block">
                      <div class="our-info_item-para">{{phone}}</div>
                    </a>
                    <a href="mailto:{{email}}" class="our-info_item-link w-inline-block">
                      <div class="our-info_item-para">{{email}}</div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hero_overlay-wrap">
        <div class="hero_overlay is-gradient"></div>
      </div>
      <div data-w-id="hero-image-wrap" class="hero-image_wrap">
        <img src="{{heroImage}}"
             loading="lazy"
             alt="{{businessName}} hero"
             class="home-hero_image hero-carousel-img is-active"/>
        <img src="/templates/lumora/assets/img/gen_hero-2.jpg"
             loading="lazy" alt="" class="home-hero_image hero-carousel-img"/>
        <img src="/templates/lumora/assets/img/gen_hero-3.jpg"
             loading="lazy" alt="" class="home-hero_image hero-carousel-img"/>
      </div>
    </header>

    <!-- ─── ABOUT / OUR STORY ─── -->
    <section id="about" class="section_story">
      <div class="section-padding padding-120x120">
        <div class="container">
          <div class="margin-bottom margin-56px">
            <div class="our-story_header">
              <div class="content-align-center">
                <div data-w-id="story-tag" style="opacity:0" class="margin-bottom margin-12px">
                  <div class="section_tag">
                    <div class="icon_wrap is-small">
                      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                        <path d="M12 5.45455H7.31455L10.6255 2.14364L9.85636 1.37455L6.54545 4.68545V0H5.45455V4.68545L2.14364 1.37455L1.37455 2.14364L4.68545 5.45455H0V6.54545H4.68545L1.37455 9.85636L2.14364 10.6255L5.45455 7.31455V12H6.54545V7.31455L9.85636 10.6255L10.6255 9.85636L7.31455 6.54545H12V5.45455Z" fill="currentColor"/>
                      </svg>
                    </div>
                    <div>Our Story</div>
                  </div>
                </div>
                <h2 data-w-id="story-title" style="opacity:0">{{aboutTitle}}</h2>
                <div data-w-id="story-body" style="opacity:0" class="margin-top margin-24px">
                  <p class="body-text-18px">{{aboutBody}}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── SERVICES ─── -->
    <section id="services" class="section_service">
      <div class="section-padding padding-0x120">
        <div class="container">
          <div class="service_sticky-trigger">
            <div class="service_sticky-camera">
              <div class="margin-bottom margin-56px">
                <div class="home-service_header">
                  <div class="home-service_header-content">
                    <div data-w-id="svc-tag" style="opacity:0" class="margin-bottom margin-12px">
                      <div class="section_tag">
                        <div class="icon_wrap is-small">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                            <path d="M12 5.45455H7.31455L10.6255 2.14364L9.85636 1.37455L6.54545 4.68545V0H5.45455V4.68545L2.14364 1.37455L1.37455 2.14364L4.68545 5.45455H0V6.54545H4.68545L1.37455 9.85636L2.14364 10.6255L5.45455 7.31455V12H6.54545V7.31455L9.85636 10.6255L10.6255 9.85636L7.31455 6.54545H12V5.45455Z" fill="currentColor"/>
                          </svg>
                        </div>
                        <div>Our Services</div>
                      </div>
                    </div>
                    <div class="margin-bottom margin-16px">
                      <h2 data-w-id="svc-title" style="opacity:0">What We Offer</h2>
                    </div>
                    <p data-w-id="svc-desc" style="opacity:0">Comprehensive care tailored to your needs — book today.</p>
                  </div>
                  <div id="w-node-svc-btn" data-w-id="svc-btn" style="opacity:0" class="home-service_button">
                    <a href="{{ctaUrl}}" class="button_primary w-inline-block">
                      <div class="button_inner">
                        <div class="button-text_wrap"><div class="button_text">{{ctaText}}</div></div>
                        <div class="button-icon_group">
                          <div class="button-icon_wrap">
                            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                              <path d="M4.70139 0.75L10.5303 0.750201L10.5303 6.55165M0.530334 10.75L10.2896 0.990932" stroke="currentColor" stroke-width="1.5"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <div class="scroll-mobile_trigger">
                <div data-w-id="svc-scroll" style="opacity:0" class="scroll-mobile_camera">
                  <div class="service_wrap">
                    <div class="scroll_track">
                      <div class="scroll_list">
                        <div class="collection-list-wrapper w-dyn-list">
                          <div role="list" class="service_list w-dyn-items">
                            {{SERVICES_CARDS}}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── CTA SECTION ─── -->
    <section id="contact" class="section_cta">
      <div class="section-padding padding-100x100">
        <div class="container">
          <div class="section_component">
            <div class="cta_element">
              <div class="cta_content">
                <div data-w-id="cta-tag" class="cta_tag">
                  <div class="icon_wrap is-small">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                      <path d="M12 5.45455H7.31455L10.6255 2.14364L9.85636 1.37455L6.54545 4.68545V0H5.45455V4.68545L2.14364 1.37455L1.37455 2.14364L4.68545 5.45455H0V6.54545H4.68545L1.37455 9.85636L2.14364 10.6255L5.45455 7.31455V12H6.54545V7.31455L9.85636 10.6255L10.6255 9.85636L7.31455 6.54545H12V5.45455Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <div>Get In Touch</div>
                </div>
                <h2 data-w-id="cta-title">
                  Ready to <span class="text-highlighted">Get Started?</span>
                </h2>
                <p data-w-id="cta-sub" class="text-color-light">{{heroSubhead}}</p>
              </div>
              <div data-w-id="cta-btn" class="button-container">
                <a href="{{ctaUrl}}"
                   class="button_primary w-variant-62db4792-8717-dbe8-e811-0d36eb02f9ec w-inline-block">
                  <div class="button_inner">
                    <div class="button-text_wrap"><div class="button_text">{{ctaText}}</div></div>
                    <div class="button-icon_group w-variant-62db4792-8717-dbe8-e811-0d36eb02f9ec">
                      <div class="button-icon_wrap">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                          <path d="M4.70139 0.75L10.5303 0.750201L10.5303 6.55165M0.530334 10.75L10.2896 0.990932" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="cta-overlay-wrap">
        <div class="cta_overlay is-bottom-right"></div>
        <div class="cta_overlay is-top-right"></div>
      </div>
    </section>

  </main>

  <!-- ═══════════════════════════════ FOOTER ═══════════════════════════════ -->
  <footer class="section_footer">
    <div class="section-padding">
      <div class="container">
        <div data-w-id="footer-header" class="footer_header">
          <a href="#" class="footer_brand w-inline-block">
            <img src="{{logo}}"
                 loading="lazy"
                 alt="{{businessName}} logo"
                 class="brand_logo"/>
          </a>
          <div class="footer-contact_wrap">
            <a href="tel:{{phone}}" class="footer-contact_link w-inline-block">
              <div>{{phone}}</div>
            </a>
            <a href="mailto:{{email}}" class="footer-contact_link w-inline-block">
              <div>{{email}}</div>
            </a>
          </div>
        </div>
        <div data-w-id="footer-element" class="footer_element">
          <div class="footer_info">
            <div class="margin-bottom margin-24px">
              <div class="footer-info_para-wrap">
                <p class="footer-info_para">{{heroSubhead}}</p>
              </div>
            </div>
            <a href="{{ctaUrl}}"
               class="button_primary w-variant-62db4792-8717-dbe8-e811-0d36eb02f9ec w-inline-block">
              <div class="button_inner">
                <div class="button-text_wrap"><div class="button_text">{{ctaText}}</div></div>
                <div class="button-icon_group w-variant-62db4792-8717-dbe8-e811-0d36eb02f9ec">
                  <div class="button-icon_wrap">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
                      <path d="M4.70139 0.75L10.5303 0.750201L10.5303 6.55165M0.530334 10.75L10.2896 0.990932" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          </div>
          <div class="footer_menu">
            <div class="footer-links-column">
              <div class="footer-menu_title">Navigation</div>
              <div class="footer-menu_link-wrap">
                <a href="#" class="footer-menu_link w-inline-block"><div>Home</div></a>
                <a href="#about" class="footer-menu_link w-inline-block"><div>About</div></a>
                <a href="#services" class="footer-menu_link w-inline-block"><div>Services</div></a>
                <a href="#contact" class="footer-menu_link w-inline-block"><div>Contact</div></a>
              </div>
            </div>
          </div>
        </div>
        <div data-w-id="footer-bottom" class="footer_bottom">
          <div class="footer-bottom_element">
            <div class="text-color-dark">&copy; 2026 {{businessName}}. Powered by Pitchsite.</div>
          </div>
        </div>
      </div>
    </div>
  </footer>

</div><!-- /page-wrapper -->

<script src="/templates/lumora/assets/js/jquery-3.5.1.min.js"></script>
<script src="/templates/lumora/assets/js/webflow.schunk.36b8fb49256177c8.js"></script>
<script src="/templates/lumora/assets/js/webflow.schunk.5e71080783712679.js"></script>
<script src="/templates/lumora/assets/js/webflow.c9187143.3b5f57f78ed8e3cc.js"></script>
<script src="/templates/lumora/assets/js/SplitText.min.js"></script>

<script>
/* Lumora reveal engine v2: fade+slide reveals for Webflow IX2 elements */
(function(){
  function runReveals(){
    if(!window.gsap) return;
    var hasST=!!window.ScrollTrigger;
    if(hasST) gsap.registerPlugin(ScrollTrigger);
    var els=gsap.utils.toArray('[data-w-id]').filter(function(el){
      var s=el.getAttribute('style')||'';
      if(s.indexOf('opacity:0')===-1) return false;
      if(el.closest('.navbar_wrap')||el.closest('.w-nav')||el.closest('.w-dropdown-list')) return false;
      return true;
    });
    els.forEach(function(el){
      gsap.set(el,{clearProps:'transform,filter'});
      gsap.fromTo(el,{opacity:0,y:40},{
        opacity:1,y:0,duration:0.9,ease:'power2.out',
        scrollTrigger:hasST?{trigger:el,start:'top 97%',once:true}:undefined
      });
    });
    if(hasST){
      window.addEventListener('load',function(){ScrollTrigger.refresh();});
      ScrollTrigger.refresh();
    }
    setTimeout(function(){
      els.forEach(function(el){
        if(parseFloat(getComputedStyle(el).opacity)===0){
          gsap.set(el,{opacity:1,y:0,clearProps:'transform,filter'});
        }
      });
    },2600);
  }
  if(document.readyState!=='loading') setTimeout(runReveals,150);
  else document.addEventListener('DOMContentLoaded',function(){setTimeout(runReveals,150);});
})();
</script>

<script>
/* Hero carousel: crossfade every 5s */
(function(){
  function startCarousel(){
    var imgs=document.querySelectorAll('.hero-carousel-img');
    if(imgs.length<2) return;
    var i=0;
    setInterval(function(){
      imgs[i].classList.remove('is-active');
      i=(i+1)%imgs.length;
      imgs[i].classList.add('is-active');
    },5000);
  }
  document.readyState!=='loading'?startCarousel():document.addEventListener('DOMContentLoaded',startCarousel);
})();
</script>
`;

/**
 * Build a single service card HTML block.
 * Called by lib/render.ts substitute() when expanding {{SERVICES_CARDS}}.
 */
const SERVICE_BG_COLORS = ["#f3f6ff", "#fef5ec", "#effff7", "#f7efff"];
const SERVICE_IMAGES = [
  "/templates/lumora/assets/img/gen_service-thumbnail-image.jpg",
  "/templates/lumora/assets/img/gen_service-thumbnail-image-2.jpg",
  "/templates/lumora/assets/img/gen_service-thumbnail-image-3.jpg",
  "/templates/lumora/assets/img/gen_service-thumbnail-image-4.jpg",
];

export function buildServiceCard(name: string, index: number): string {
  const num = String(index + 1).padStart(2, "0");
  const bg = SERVICE_BG_COLORS[index % SERVICE_BG_COLORS.length];
  const img = SERVICE_IMAGES[index % SERVICE_IMAGES.length];
  const escapedName = name.replace(/[<>&"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c] ?? c,
  );
  return `
    <div role="listitem" class="service_item-wrap w-dyn-item">
      <div style="background-color:${bg}" class="service_item">
        <div class="service_content">
          <div class="service-item_number">
            <div class="service-item_number_text">[</div>
            <div class="service-item_number_text">${num}</div>
            <div class="service-item_number_text">]</div>
          </div>
          <div class="service-item_content">
            <div class="service-item_info">
              <div class="service-item_info-title">${escapedName}</div>
            </div>
            <div class="service-item_button">
              <a class="button_primary w-variant-fb89ee7f-8db1-8e54-55c6-075f0151c951 w-inline-block" href="#">
                <div class="button_inner">
                  <div class="button-text_wrap"><div class="button_text">Learn More</div></div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div class="service-item_showcase">
          <div style="background-image:url('${img}')" class="service-item_image">
            <div class="service-item_showcase-inner"></div>
            <div class="service-overlay_wrap"></div>
          </div>
        </div>
      </div>
    </div>`;
}
