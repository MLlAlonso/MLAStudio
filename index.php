<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>MLA: Marketing, Landing, Automation</title>

  <meta name="description" content="MLA Studio es una agencia creativa digital que impulsa marcas y negocios desde la idea hasta el liderazgo. 
        Ofrecemos desarrollo web, branding, diseño publicitario y estrategias digitales personalizadas para asegurar 
        tu presencia y crecimiento en el mundo digital">
  <meta name="keywords" content="marketing, automation, landing page">
  <meta name="author" content="Nombre del autor o dueña del sitio">
  <meta property="og:title"
    content="Marketing, Landing & Automation: Transformamos conceptos en presencia online profesional">
  <meta property="og:description" content="Mientras otros solo te dan un link, nosotros te damos presencia">
  <meta property="og:image"
    content="https://raw.githubusercontent.com/MLlAlonso/MLAStudio/refs/heads/main/assets/img/mla_header.png">
  <meta property="og:image:secure_url"
    content="https://raw.githubusercontent.com/MLlAlonso/MLAStudio/refs/heads/main/assets/img/mla_header.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:alt" content="MLA Studio - Desarrollo de software y soluciones digitales">

  <meta name="twitter:title"
    content="Marketing, Landing & Automation: Transformamos conceptos en presencia online profesional">
  <meta name="twitter:description" content="Mientras otros solo te dan un link, nosotros te damos presencia">
  <meta name="theme-color" content="#388E3C">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image"
    content="https://raw.githubusercontent.com/MLlAlonso/MLAStudio/refs/heads/main/assets/img/mla_header.png">
  <meta name="twitter:image:alt" content="MLA Studio - Desarrollo de software y soluciones digitales">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;700;800&family=DM+Sans:wght@400;500;700&display=swap"
    rel="stylesheet">

  <link rel="icon" href="assets/img/Ml.png">
  <link rel="stylesheet" href="assets/styles/main.css">
</head>

<body>
  <header class="site-header">
    <div class="wrap">
      <nav class="nav" aria-label="Principal">
        <a class="logo" href="#top" aria-label="MLA Studio, inicio">
          <img src="assets/img/MLA.png" alt="MLA" height="30">
          <span class="logo__text"></span>
        </a>

        <ul class="nav__links">
          <li><a href="#top">Inicio</a></li>
          <li><a href="#hacemos">Servicios</a></li>
          <li><a href="#web">Productos</a></li>
          <li><a href="#proceso">Proceso</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>

        <a class="btn btn--outline btn--sm"
          href="https://wa.me/529211251131?text=Hola,%20 me%20gustar%C3%ADa%20platicarles%20sobre%20un%20proyecto%20que%20tengo%20en%20mente.%20%C2%BFPodr%C3%ADan%20orientarme%3F"
          target="_blank" rel="noopener noreferrer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.2 18.9z" />
            <path d="M9 9.5c.5 2 2 3.5 4.5 4.5l1.2-1.2" />
          </svg>
          Cuéntanos tu idea
        </a>

      </nav>
    </div>
  </header>

  <main id="top">
    <!-- HERO -->
    <div class="hero">
      <div class="wrap hero__grid">
        <div>
          <div class="eyebrow">Soluciones digitales a medida</div>

          <h1>Convertimos ideas en <span class="grad swap" id="swap"></span></h1>

          <p class="lead">
            Diseñamos y desarrollamos software a medida, plataformas y herramientas que optimizan
            procesos, impulsan negocios y hacen realidad nuevas ideas.
          </p>

          <div class="cta">
            <a class="btn btn--main"
              href="https://wa.me/529211251131?text=%C2%A1Hola%2C%20quisiera%20compartirles%20mi%20idea%20y%20conocer%20c%C3%B3mo%20podemos%20llevarla%20a%20cabo."
              target="_blank" rel="noopener noreferrer">
              Iniciar un proyecto
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </a>

            <a class="btn btn--ghost" href="#hacemos">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M3 1.5v13l11-6.5z" />
              </svg>
              Conocer MLA Studio
            </a>
          </div>
        </div>

        <div class="demo" aria-label="Ejemplo: una idea convertida en sistema">
          <div class="demo__top"><b></b><b></b><b></b><span>De una necesidad a una solución.</span></div>
          <div class="demo__idea" id="idea"></div>
          <div class="demo__arrow">Nosotros lo convertimos en:</div>
          <ul class="demo__mods" id="mods"></ul>
        </div>

        <div class="caps">
          <div><svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
            </svg>Software a medida</div>
          <div><svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5" />
            </svg>Desarrollo web</div>
          <div><svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
            </svg>Automatización de procesos</div>
          <div><svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z" />
            </svg>Diseño y presencia digital</div>
        </div>
        <div class="scroll"><span class="scroll__mouse"></span>Desliza para explorar</div>
      </div>
    </div>

    <!-- MARQUEE -->
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <span>Automatización</span>
        <span>Software a medida</span>
        <span>Páginas web</span>
        <span>Aplicaciones móviles</span>
        <span>Landing pages</span>
        <span>Portafolios</span>
        <span>Branding</span>
        <span>Diseño digital</span>

        <span>Automatización</span>
        <span>Software a medida</span>
        <span>Páginas web</span>
        <span>Aplicaciones móviles</span>
        <span>Portafolios</span>
        <span>Landing pages</span>
        <span>Branding</span>
        <span>Diseño digital</span>
      </div>
    </div>

    <!-- SERVICIOS -->
    <section id="hacemos" class="section">
      <div class="wrap">
        <div class="head rv">
          <h2>Creamos las herramientas que tu negocio necesita.</h2>
          <p class="lead">
            Puedes contratar una sola cosa o el proceso completo. Cada proyecto se hace desde cero, no con plantillas.
          </p>
        </div>

        <div class="three">
          <article class="card card--hl rv">
            <div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
              </svg></div>

            <h3>Aplicaciones a medida</h3>

            <p>Sistemas y apps hechos para tu forma de trabajar. Eliminamos tareas manuales y repetitivas.</p>

            <ul>
              <li>Sistemas y plataformas web</li>
              <li>Apps web y móviles</li>
              <li>Automatización de procesos</li>
            </ul>
          </article>

          <article class="card rv d1">
            <div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 9h18M7 14h5" />
              </svg></div>

            <h3>Páginas web</h3>

            <p>
              Sitios rápidos, modernos y adaptables a cualquier dispositivo,
              diseñados para presentar tu negocio, atraer clientes y generar oportunidades.
            </p>

            <ul>
              <li>Landing pages</li>
              <li>Sitios para negocios</li>
              <li>Portafolios profesionales</li>
            </ul>
          </article>

          <article class="card rv d2">
            <div class="ico">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
              </svg>
            </div>

            <h3>Identidad y presencia digital</h3>

            <p>Construimos una imagen profesional y coherente para que tu marca tenga personalidad, se diferencie y
              conecte con su público.</p>

            <ul>
              <li>Identidad visual y diseño de marca</li>
              <li>Material digital y promocional</li>
              <li>Tarjetas de presentación digitales</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- PRODUCTOS -->
    <section id="web" class="section section--deep">
      <div class="wrap">
        <div class="head rv">
          <h2>Todo listo para estar en línea.</h2>

          <p class="lead">
            Desde portafolios profesionales hasta páginas diseñadas para atraer clientes. Con nuestros propios dominios
            y alojamiento, publicar tu proyecto es mucho más sencillo.
          </p>
        </div>

        <div class="prod">
          <article class="pc rv">
            <h3>PageCraft</h3>

            <p>
              Landing pages y sitios web pensados para que un visitante se convierta en cliente: informan, captan datos
              y guían a la acción.
            </p>

            <span class="pc__for">Para emprendedores, negocios, eventos y marcas.</span>

            <div class="product-preview product-preview--pagecraft">
              <img src="/assets/img/PageCraft - copia.png" alt="Vista previa de PageCraft" loading="lazy" />
            </div>

            <a class="btn btn--ghost btn--sm pc__link" href="https://mlastdio.com/PageCraft/" target="_blank"
              rel="noopener">Conocer PageCraft</a>
          </article>

          <article class="pc rv d1">
            <h3>ProfileX</h3>

            <p>
              Portafolios digitales profesionales para mostrar tu talento, tus proyectos y tu experiencia, y atraer
              nuevas oportunidades.
            </p>

            <span class="pc__for">Para freelancers, artistas, fotógrafos, creadores de contenido y profesionales.</span>

            <div class="product-preview product-preview--profilex">
              <img src="/assets/img/ProfileX - copia.png" alt="Vista previa de ProfileX" loading="lazy" />
            </div>

            <a class="btn btn--ghost btn--sm pc__link" href="https://mlastdio.com/ProfileX/" target="_blank"
              rel="noopener">Conocer ProfileX</a>
          </article>
        </div>
      </div>
    </section>

    <!-- PROCESO -->
    <section id="proceso" class="section">
      <div class="wrap">
        <div class="head rv">
          <h2>Cómo trabajamos contigo.</h2>
          <p class="lead">Solo necesitas una breve descripción de tu idea o negocio. Nosotros nos encargamos del resto.
          </p>
        </div>
        <ol class="steps" id="steps">
          <li>
            <h3>Escuchamos</h3>
            <p>Entendemos tu negocio y lo que quieres lograr.</p>
          </li>
          <li>
            <h3>Analizamos</h3>
            <p>Definimos objetivos, estilo y funciones necesarias.</p>
          </li>
          <li>
            <h3>Proponemos</h3>
            <p>Te presentamos una solución clara y a tu presupuesto.</p>
          </li>
          <li>
            <h3>Desarrollamos</h3>
            <p>Lo construimos, lo publicamos y te acompañamos.</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- PROYECTOS -->
    <section id="proyectos" class="section section--deep section--compact">
      <div class="wrap">
        <div class="head head--tight rv">
          <h2>Experiencias impulsadas</h2>
          <p class="lead">
            Desde plataformas y sistemas personalizados hasta sitios web y portafolios. Así convertimos
            necesidades en experiencias digitales.
          </p>
        </div>
      </div>

      <div class="proj rv" aria-label="Proyectos y clientes">
        <div class="proj__track">
          <a class="pj" href="https://app.mudanzafacil.com.mx/bienvenida" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="assets/img/MudanzaFacil.png" alt=""><b>MF</b></span>
            <span class="pj__name">Mudanza Fácil</span>
          </a>

          <a class="pj" href="https://buskapp.co/" target="_blank" rel="noopener">
            <span class="pj__logo"><img
                src="https://res.cloudinary.com/bcyzogrf/image/upload/v1792562052/buska-isotipo-color.svg"
                alt=""><b>B</b></span>
            <span class="pj__name">BUSKA</span>
          </a>

          <a class="pj" href="https://www.hferr.com/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="assets/img/HFERR.ico" alt=""><b>H</b></span>
            <span class="pj__name">HFERR Consulting</span>
          </a>

          <a class="pj" href="https://www.wisconsign.co/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="assets/img/WISCONSIGN.avif" alt=""><b>W</b></span>
            <span class="pj__name">WISCONSIGN</span>
          </a>

          <a class="pj" href="https://mlastdio.com/PageCraft/CRUANPA/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="assets/img/cruanpaLogo.png" alt=""><b>C</b></span>
            <span class="pj__name">CRUANPA</span>
          </a>

          <a class="pj" href="https://mlastdio.com/PageCraft/BLOMSTARS/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="PageCraft/assets/img/BLOMSTARS/flor.png" alt=""><b>BL</b></span>
            <span class="pj__name">BLOMSTARS</span>
          </a>

          <a class="pj" href="https://mlastdio.com/PageCraft/Valant/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="PageCraft/assets/img/Valant/icon.png" alt=""><b>V</b></span>
            <span class="pj__name">Valant</span>
          </a>

          <a class="pj" href="https://mlastdio.com/karlademariamisxv/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="karlademariamisxv/assets/img/flor.png" alt=""><b>XVs</b></span>
            <span class="pj__name">Mis XVs</span>
          </a>

          <a class="pj" href="https://mlastdio.com/ProfileX/EstrellaRamos/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="ProfileX/assets/img/EstrellaRamos/photo.svg" alt=""><b>ER</b></span>
            <span class="pj__name">Estrella Ramos</span>
          </a>

          <a class="pj" href="https://mlastdio.com/ProfileX/MikkelAlonso/" target="_blank" rel="noopener">
            <span class="pj__logo"><img src="ProfileX/assets/img/Mikkel/Mikkel/Mikkel 1.png" alt=""><b>ML</b></span>
            <span class="pj__name">Mikkel Llaven</span>
          </a>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="section">
      <div class="wrap faq-grid">
        <div class="faq-intro rv">
          <h2>Preguntas frecuentes.</h2>

          <p class="lead">Lo que más nos preguntan antes de empezar. Si no ves tu duda aquí, escríbenos.</p>

          <a class="btn btn--outline" href="https://wa.me/5219211251131?text=Saludos%20tengo%20una%20duda"
            target="_blank" rel="noopener">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.2 18.9z" />
              <path d="M9 9.5c.5 2 2 3.5 4.5 4.5l1.2-1.2" />
            </svg>
            Preguntar por WhatsApp
          </a>
        </div>

        <div class="faq rv d1">
          <details open>
            <summary>¿Puedo contratar solo el diseño o solo el desarrollo?</summary>
            <p>Sí. Los servicios son modulares: puedes contratar solo el diseño, solo el desarrollo o ambos. Adaptamos
              cada proyecto a tus necesidades y presupuesto.</p>
          </details>

          <details>
            <summary>¿Qué necesito para empezar?</summary>
            <p>Solo una breve descripción de tu idea o negocio. Con eso te ayudamos a definir objetivos, estilo visual,
              estructura y funciones.</p>
          </details>

          <details>
            <summary>¿Usan plantillas?</summary>
            <p>No. Cada proyecto se diseña y desarrolla desde cero, según la identidad, los objetivos y el público de
              cada cliente.</p>
          </details>

          <details>
            <summary>¿Cuánto tarda un proyecto?</summary>
            <p>Depende del alcance. Una landing o un portafolio requiere menos tiempo que un sistema a medida. Después
              de escucharte, te damos un tiempo estimado junto con la propuesta.</p>
          </details>
        </div>
      </div>
    </section>

    <!-- CONTACTO -->
    <section id="contacto" class="section contact">
      <div class="wrap contact__grid">
        <div class="rv">
          <h2>Tu idea merece algo <span class="grad">hecho a su medida.</span></h2>
          <p class="lead">Escríbenos y cuéntanos qué quieres construir o qué proceso quieres mejorar. También puedes
            agendar una reunión.</p>
        </div>

        <div class="ways rv d1">
          <a class="way way--main" href="https://wa.me/5219211251131?text=Saludos%20vengo%20de%20MLA%20Studio"
            target="_blank" rel="noopener">
            <span class="way__ico"><svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.2 18.9z" />
                <path d="M9 9.5c.5 2 2 3.5 4.5 4.5l1.2-1.2" />
              </svg></span>
            <span class="way__txt"><span class="way__label">WhatsApp</span><b class="way__value">921 125 1131</b></span>
            <span class="way__go"><svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg></span>
          </a>

          <a class="way" href="https://calendar.app.google/Cm6Y2HLMX4Tkx2qu8" target="_blank" rel="noopener">
            <span class="way__ico"><svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg></span>
            <span class="way__txt"><span class="way__label">Agendar una reunión</span><b class="way__value">Elige día y
                hora</b></span>
            <span class="way__go"><svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg></span>
          </a>

          <a class="way" href="mailto:mikkel_03@outlook.com">
            <span class="way__ico"><svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg></span>
            <span class="way__txt"><span class="way__label">Correo</span><b
                class="way__value">mikkel_03@outlook.com</b></span>
            <span class="way__go"><svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg></span>
          </a>
        </div>
      </div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="wrap">
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <a class="logo" href="#top" aria-label="MLA Studio, inicio">
            <img src="assets/img/MLA.png" alt="MLA" height="30">
          </a>

          <p>Software, diseño y experiencias digitales. De una idea a una solución digital.</p>
        </div>

        <nav aria-label="Navegación del pie">
          </ul>
        </nav>

        <div>
          <h4>Conecta con nosotros</h4>
          <ul class="site-footer__links">
            <li>
              <a href="https://calendar.app.google/Cm6Y2HLMX4Tkx2qu8" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                Agendar una reunión
              </a>
            </li>

            <li>
              <a href="https://www.instagram.com/mla_stud10/" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram @mla_stud10
              </a>
            </li>

            <li>
              <a href="https://g.page/r/CeEK-UOA8X3KEBM/review" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
                </svg>
                Déjanos una reseña en Google
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="site-footer__bottom">
        <span>© 2026 MLA Studio. Todos los derechos reservados.</span>
        <a href="#top">Volver arriba ↑</a>
      </div>
    </div>
  </footer>

  <a class="wa" href="https://wa.me/529211251131" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2a10 10 0 00-8.5 15.3L2 22l4.8-1.4A10 10 0 1012 2zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.6-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z" />
    </svg>
  </a>

  <script src="assets/js/main.js" defer></script>
</body>

</html>