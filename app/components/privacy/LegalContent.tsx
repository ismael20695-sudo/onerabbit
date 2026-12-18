
"use client";

import Link from "next/link";

export default function LegalContent({
  lang = "es",
}: {
  lang?: "es" | "en";
}) {
  const isEnglish = lang === "en";

  function openCookieSettings() {
    window.dispatchEvent(
      new Event("onerabbit-cookie-settings")
    );
  }

  return (
    <main className="legalPage">

      <div className="legalInner">

        <div className="legalTop">
          <Link href={isEnglish ? "/en" : "/"}>
            ONERABBIT
          </Link>

          <div className="legalLanguages">
            <Link
              href="/privacidad"
              className={!isEnglish ? "active" : ""}
            >
              ES
            </Link>

            <span>/</span>

            <Link
              href="/en/privacy"
              className={isEnglish ? "active" : ""}
            >
              EN
            </Link>
          </div>
        </div>

        <div className="legalIntro">

          <span className="legalEyebrow">
            {isEnglish
              ? "LEGAL / PRIVACY"
              : "LEGAL / PRIVACIDAD"}
          </span>

          <h1>
            {isEnglish
              ? "Privacy and terms of use."
              : "Privacidad y condiciones de uso."}
          </h1>

          <p>
            {isEnglish
              ? "Legal information concerning ONERABBIT and the processing of your personal data."
              : "Información legal sobre ONERABBIT y el tratamiento de tus datos personales."}
          </p>

        </div>

        <section className="legalSection">

          <span className="legalNumber">01</span>

          <div className="legalSectionContent">

            <h2>
              {isEnglish
                ? "Legal notice"
                : "Aviso legal"}
            </h2>

            <p>
              {isEnglish
                ? "ONERABBIT is the commercial name under which Ismael Villaverde Martínez carries out his professional activity as a self-employed photographer."
                : "ONERABBIT es el nombre comercial bajo el que Ismael Villaverde Martínez desarrolla su actividad profesional como fotógrafo autónomo."}
            </p>

            <p>
              {isEnglish ? "Owner" : "Titular"}:
              {" "}Ismael Villaverde Martínez
              <br />

              {isEnglish ? "Tax ID" : "NIF"}:
              {" "}71468096N
              <br />

              {isEnglish
                ? "Business address"
                : "Domicilio profesional"}:
              {" "}Calle La Cepeda 12,
              24008 León, España
              <br />

              Email:{" "}
              <a href="mailto:hello@onerabbit.studio">
                hello@onerabbit.studio
              </a>
              <br />

              Web:{" "}
              <a href="https://www.onerabbit.studio">
                www.onerabbit.studio
              </a>
            </p>

            <p>
              {isEnglish
                ? "This website presents photographic work, professional services and contact information. Users must use the website lawfully and respect the rights of its owner and third parties."
                : "Este sitio web presenta trabajos fotográficos, servicios profesionales e información de contacto. Los usuarios deberán utilizarlo de forma lícita y respetar los derechos de su titular y de terceros."}
            </p>

          </div>

        </section>

        <section className="legalSection">

          <span className="legalNumber">02</span>

          <div className="legalSectionContent">

            <h2>
              {isEnglish
                ? "Intellectual property"
                : "Propiedad intelectual"}
            </h2>

            <p>
              {isEnglish
                ? "Photographs, texts, graphic elements, logos and other original content displayed on this website are protected by applicable intellectual property legislation. Rights belong to their respective owners."
                : "Las fotografías, textos, elementos gráficos, logotipos y demás contenidos originales de este sitio web están protegidos por la legislación aplicable en materia de propiedad intelectual. Los derechos corresponden a sus respectivos titulares."}
            </p>

            <p>
              {isEnglish
                ? "Reproduction, distribution, modification, commercial use or use for artificial intelligence training requires prior authorisation from the relevant rights holder, except where expressly permitted by law."
                : "La reproducción, distribución, modificación, utilización comercial o uso para el entrenamiento de inteligencia artificial requiere autorización previa del titular de los derechos, salvo en los supuestos expresamente permitidos por la ley."}
            </p>

            <p>
              {isEnglish
                ? "For licensing enquiries or permission to use photographic material, please contact:"
                : "Para consultas sobre licencias o autorizaciones de uso de material fotográfico, puedes contactar en:"}
              {" "}
              <a href="mailto:hello@onerabbit.studio">
                hello@onerabbit.studio
              </a>.
            </p>

          </div>

        </section>

        <section className="legalSection">

          <span className="legalNumber">03</span>

          <div className="legalSectionContent">

            <h2>
              {isEnglish
                ? "Privacy policy"
                : "Política de privacidad"}
            </h2>

            <p>
              {isEnglish
                ? "The data controller is Ismael Villaverde Martínez, operating under the commercial name ONERABBIT, whose contact details are provided in the legal notice."
                : "El responsable del tratamiento es Ismael Villaverde Martínez, que opera bajo el nombre comercial ONERABBIT, cuyos datos de contacto figuran en el aviso legal."}
            </p>

            <h3>
              {isEnglish
                ? "Personal data processed"
                : "Datos personales tratados"}
            </h3>

            <p>
              {isEnglish
                ? "When you submit a contact enquiry, we process your name, email address, project type, proposed project date where provided, and the contents of your message. Technical information may also be processed to ensure the operation and security of the website."
                : "Cuando envías una consulta de contacto, tratamos tu nombre, correo electrónico, tipo de proyecto, fecha prevista cuando se facilite y el contenido de tu mensaje. También podrán tratarse datos técnicos necesarios para el funcionamiento y la seguridad del sitio web."}
            </p>

            <h3>
              {isEnglish
                ? "Purposes and legal bases"
                : "Finalidades y bases jurídicas"}
            </h3>

            <p>
              {isEnglish
                ? "Project enquiries and quotation requests are processed to take pre-contractual steps at your request or to perform a contract, under Article 6(1)(b) GDPR."
                : "Las consultas sobre proyectos y solicitudes de presupuesto se tratan para aplicar medidas precontractuales solicitadas por el interesado o ejecutar un contrato, conforme al artículo 6.1.b del RGPD."}
            </p>

            <p>
              {isEnglish
                ? "General enquiries and website security are based on the legitimate interest in responding to communications and maintaining a secure website, under Article 6(1)(f) GDPR."
                : "Las consultas generales y la seguridad de la web se basan en el interés legítimo de atender comunicaciones y mantener un sitio web seguro, conforme al artículo 6.1.f del RGPD."}
            </p>

            <p>
              {isEnglish
                ? "Optional website analytics are based on your consent, under Article 6(1)(a) GDPR. Refusing analytics cookies does not prevent access to the portfolio or submission of enquiries."
                : "La analítica web opcional se basa en tu consentimiento, conforme al artículo 6.1.a del RGPD. Rechazar las cookies analíticas no impide acceder al portfolio ni enviar consultas."}
            </p>

            <p>
              {isEnglish
                ? "Where applicable, personal data may also be processed to comply with legal obligations under Article 6(1)(c) GDPR."
                : "Cuando corresponda, también podrán tratarse datos personales para cumplir obligaciones legales, conforme al artículo 6.1.c del RGPD."}
            </p>

            <h3>
              {isEnglish
                ? "Required information"
                : "Datos obligatorios"}
            </h3>

            <p>
              {isEnglish
                ? "Fields marked as required must be completed to submit the contact form. The proposed project date is optional. Please avoid including sensitive personal information in your message."
                : "Los campos obligatorios deben completarse para enviar el formulario de contacto. La fecha prevista del proyecto es opcional. Evita incluir datos personales sensibles en tu mensaje."}
            </p>

            <h3>
              {isEnglish
                ? "Data retention"
                : "Conservación de los datos"}
            </h3>

            <p>
              {isEnglish
                ? "Enquiries that do not result in a professional engagement will generally be retained for up to 12 months from the last communication, unless a legal obligation or the defence of legal claims requires longer retention."
                : "Las consultas que no deriven en una contratación profesional se conservarán, con carácter general, durante un máximo de 12 meses desde la última comunicación, salvo obligación legal o necesidad de defender reclamaciones."}
            </p>

            <p>
              {isEnglish
                ? "Where a professional engagement takes place, relevant data will be retained during the contractual relationship and for the applicable statutory periods."
                : "Cuando exista una contratación profesional, los datos necesarios se conservarán durante la relación contractual y los plazos legales aplicables."}
            </p>

            <p>
              {isEnglish
                ? "Google Analytics user-level and event-level data retention is configured to two months. Aggregated statistical reports may be retained for longer."
                : "La conservación de datos de usuario y eventos en Google Analytics está configurada en dos meses. Los informes estadísticos agregados pueden conservarse durante más tiempo."}
            </p>

          </div>

        </section>

        <section className="legalSection">

          <span className="legalNumber">04</span>

          <div className="legalSectionContent">

            <h2>
              {isEnglish
                ? "Service providers"
                : "Proveedores de servicios"}
            </h2>

            <p>
              {isEnglish
                ? "The following technology services support the operation of this website:"
                : "Para el funcionamiento de este sitio web se utilizan los siguientes servicios tecnológicos:"}
            </p>

            <ul>

              <li>
                <strong>Vercel.</strong>{" "}
                {isEnglish
                  ? "Website hosting and technical infrastructure."
                  : "Alojamiento web e infraestructura técnica."}
              </li>

              <li>
                <strong>Brevo.</strong>{" "}
                {isEnglish
                  ? "Transactional email delivery for contact form enquiries."
                  : "Envío de correos transaccionales procedentes del formulario de contacto."}
              </li>

              <li>
                <strong>Google Gmail.</strong>{" "}
                {isEnglish
                  ? "Reception and management of professional email communications."
                  : "Recepción y gestión de comunicaciones profesionales por correo electrónico."}
              </li>

              <li>
                <strong>Google Analytics 4.</strong>{" "}
                {isEnglish
                  ? "Optional website analytics, activated after consent."
                  : "Analítica web opcional, activada tras obtener el consentimiento."}
              </li>

            </ul>

            <p>
              {isEnglish
                ? "Information about these services is available in their respective privacy policies:"
                : "Puedes consultar información sobre estos servicios en sus respectivas políticas de privacidad:"}
            </p>

            <ul>
              <li>
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel
                </a>
              </li>

              <li>
                <a
                  href="https://www.brevo.com/legal/privacypolicy/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Brevo
                </a>
              </li>

              <li>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google
                </a>
              </li>
            </ul>

            <h3>
              {isEnglish
                ? "International data transfers"
                : "Transferencias internacionales"}
            </h3>

            {/* TODO: Verify actual providers, contractual
                terms, transfer destinations and safeguards
                before publishing this section. */}

           <p>
  {isEnglish
    ? "Some technology providers may process personal data outside the European Economic Area, including in the United States. Information about their processing locations and international data transfer safeguards is available in their respective privacy policies. You may contact ONERABBIT to request further information about the processing of your personal data."
    : "Algunos proveedores tecnológicos pueden tratar datos personales fuera del Espacio Económico Europeo, incluidos los Estados Unidos. La información sobre sus lugares de tratamiento y las garantías de las transferencias internacionales está disponible en sus respectivas políticas de privacidad. Puedes contactar con ONERABBIT para solicitar información adicional sobre el tratamiento de tus datos personales."}
</p>

          </div>

        </section>

        <section className="legalSection">

          <span className="legalNumber">05</span>

          <div className="legalSectionContent">

            <h2>
              {isEnglish
                ? "Your rights"
                : "Tus derechos"}
            </h2>

            <p>
              {isEnglish
                ? "Under applicable data protection legislation, you may exercise your rights of access, rectification, erasure, restriction of processing, objection and data portability where applicable."
                : "De acuerdo con la normativa de protección de datos, puedes ejercer tus derechos de acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad cuando resulten aplicables."}
            </p>

            <p>
              {isEnglish
                ? "You may withdraw your consent at any time without affecting the lawfulness of processing carried out before withdrawal."
                : "Puedes retirar tu consentimiento en cualquier momento, sin que ello afecte a la licitud del tratamiento realizado anteriormente."}
            </p>

            <p>
              {isEnglish
                ? "To exercise your rights, contact:"
                : "Para ejercer tus derechos, contacta en:"}
              {" "}
              <a href="mailto:hello@onerabbit.studio">
                hello@onerabbit.studio
              </a>.
            </p>

            <p>
              {isEnglish
                ? "You may also lodge a complaint with the Spanish Data Protection Agency (AEPD)."
                : "También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD)."}
              {" "}
              <a
                href="https://www.aepd.es"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.aepd.es
              </a>.
            </p>

          </div>

        </section>

        <section
          className="legalSection"
          id="cookies"
        >

          <span className="legalNumber">06</span>

          <div className="legalSectionContent">

            <h2>
              {isEnglish
                ? "Cookie policy"
                : "Política de cookies"}
            </h2>

            <p>
              {isEnglish
                ? "Cookies are small files stored on your device that may allow a website to remember information about your visit."
                : "Las cookies son pequeños archivos almacenados en tu dispositivo que pueden permitir a un sitio web recordar información sobre tu visita."}
            </p>

            <p>
              {isEnglish
                ? "ONERABBIT uses local storage to remember your privacy preferences and optional Google Analytics cookies to understand how visitors use the portfolio."
                : "ONERABBIT utiliza almacenamiento local para recordar tus preferencias de privacidad y cookies opcionales de Google Analytics para conocer cómo se visita el portfolio."}
            </p>

            <h3>
              {isEnglish
                ? "Storage and cookies used"
                : "Almacenamiento y cookies utilizadas"}
            </h3>

            <div className="legalCookieItem">
              <strong>
                onerabbit-cookie-consent-v1
              </strong>

              <p>
                {isEnglish
                  ? "First-party local storage. Remembers your acceptance or rejection of analytics cookies. Valid for 180 days."
                  : "Almacenamiento local propio. Recuerda tu aceptación o rechazo de las cookies analíticas. Validez de 180 días."}
              </p>
            </div>

            <div className="legalCookieItem">
              <strong>_ga</strong>

              <p>
                {isEnglish
                  ? "Google Analytics. Distinguishes visitors through an identifier. Default duration: two years. Requires consent."
                  : "Google Analytics. Distingue visitantes mediante un identificador. Duración predeterminada: dos años. Requiere consentimiento."}
              </p>
            </div>

            <div className="legalCookieItem">
              <strong>_ga_PGHHQ0WE6N</strong>

              <p>
                {isEnglish
                  ? "Google Analytics. Maintains session information. Default duration: two years. Requires consent."
                  : "Google Analytics. Mantiene información de la sesión. Duración predeterminada: dos años. Requiere consentimiento."}
              </p>
            </div>

            <h3>
              {isEnglish
                ? "Managing consent"
                : "Gestión del consentimiento"}
            </h3>

            <p>
              {isEnglish
                ? "Analytics cookies are not activated until you accept them. You may reject them or change your decision at any time using the cookie settings available on this website."
                : "Las cookies analíticas no se activan hasta que las aceptas. Puedes rechazarlas o modificar tu decisión en cualquier momento mediante la configuración de cookies disponible en este sitio web."}
            </p>

            <p>
              {isEnglish
                ? "You may also delete or block cookies through your browser settings."
                : "También puedes eliminar o bloquear las cookies mediante la configuración de tu navegador."}
            </p>

            <p>
              {isEnglish
                ? "Further information about Google’s use of data:"
                : "Más información sobre el uso de datos por parte de Google:"}
              {" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy & Terms
              </a>.
            </p>

            <button
              type="button"
              className="legalCookieButton"
              onClick={openCookieSettings}
            >
              {isEnglish
                ? "COOKIE SETTINGS"
                : "CONFIGURACIÓN DE COOKIES"}
              {" "}↗
            </button>

          </div>

        </section>

        <div className="legalEnd">

          <span>© 2026 ONERABBIT</span>

          <Link href={isEnglish ? "/en" : "/"}>
            {isEnglish
              ? "BACK TO PORTFOLIO"
              : "VOLVER AL PORTFOLIO"}
            {" "}↗
          </Link>

        </div>

      </div>

    </main>
  );
}
