import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, AlertCircle } from 'lucide-react';
import { VERIFIED_IDENTITY } from '../data/portfolioData';

const COLLABORATION_TYPES = [
  'Formation',
  'Conférence',
  'Recherche',
  'Partenariat',
  'Projet Wikimedia',
  'Consultation',
  'Autre',
] as const;

export const ContactPage: React.FC = () => {
  const formLoadedAtRef = useRef<number>(Date.now());

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [collaborationType, setCollaborationType] =
    useState<(typeof COLLABORATION_TYPES)[number]>('Formation');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [backendConfigured, setBackendConfigured] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'unconfigured';
    text: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/contact/status')
      .then((r) => r.json())
      .then((d) => setBackendConfigured(Boolean(d?.configured)))
      .catch(() => setBackendConfigured(null));
  }, []);

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      `[${collaborationType}] ${subject || 'Demande de collaboration'}`
    );
    const body = encodeURIComponent(
      [
        `Nom : ${name || '—'}`,
        `Courriel : ${email || '—'}`,
        `Organisation : ${organization || '—'}`,
        `Type de collaboration : ${collaborationType}`,
        '',
        message || '',
      ].join('\n')
    );
    return `mailto:${VERIFIED_IDENTITY.email}?subject=${mailSubject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Veuillez indiquer votre nom complet.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setFeedback({ type: 'error', text: 'Veuillez saisir une adresse courriel valide.' });
      return;
    }
    if (subject.trim().length < 3) {
      setFeedback({ type: 'error', text: 'Veuillez préciser l’objet de votre message.' });
      return;
    }
    if (message.trim().length < 20) {
      setFeedback({
        type: 'error',
        text: 'Votre message doit contenir au moins 20 caractères.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          subject: subject.trim(),
          collaborationType,
          message: message.trim(),
          website: honeypot,
          elapsedMs: Date.now() - formLoadedAtRef.current,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.ok) {
        setFeedback({
          type: 'success',
          text:
            data.message ||
            'Votre message a été transmis avec succès. Abdel KARIM vous répondra prochainement.',
        });
        setName('');
        setEmail('');
        setOrganization('');
        setSubject('');
        setMessage('');
      } else if (response.status === 503 && data.code === 'DELIVERY_NOT_CONFIGURED') {
        setFeedback({
          type: 'unconfigured',
          text:
            data.message ||
            'Le service serveur d’envoi d’e-mails n’est pas configuré sur cette instance. Vous pouvez envoyer votre message directement via votre messagerie à krachadabdel@gmail.com.',
        });
      } else {
        setFeedback({
          type: 'error',
          text: data.message || 'Une erreur est survenue lors de l’envoi du message.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Impossible de joindre le serveur. Utilisez le contact direct par courriel ci-contre.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F2EA]">
      <section className="bg-[#FFFFFF] border-b border-[#142D29]/12 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
            Collaborations &amp; partenariats
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#142D29]">
            Contact
          </h1>
          <p className="mt-4 text-base text-[#262B29]/80 max-w-2xl leading-relaxed">
            Pour toute proposition de formation, conférence, projet de recherche, initiative
            Wikimedia ou consultation, utilisez ce formulaire ou écrivez directement à l’adresse
            publique vérifiée.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#142D29]/12 p-6 sm:p-10">
            {backendConfigured === false && (
              <div className="mb-6 p-4 bg-[#F5F2EA] border border-[#142D29]/15 text-xs text-[#262B29]/85 leading-relaxed">
                <strong className="text-[#142D29]">Note technique : </strong>
                Aucun relais d’envoi d’e-mails (<code>RESEND_API_KEY</code> ou{' '}
                <code>CONTACT_WEBHOOK_URL</code>) n’est configuré sur cet environnement. Le
                formulaire valide votre demande et vous permet d’ouvrir directement votre client
                messagerie vers <span className="font-mono-tabular">{VERIFIED_IDENTITY.email}</span>.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Honeypot anti-spam field hidden from screen readers and layout */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website-field">Site web</label>
                <input
                  id="website-field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#142D29] mb-2"
                  >
                    Nom complet <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F2EA]/50 border border-[#142D29]/20 text-[#142D29] focus:outline-none focus:border-[#142D29]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#142D29] mb-2"
                  >
                    Adresse courriel <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@organisation.org"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F2EA]/50 border border-[#142D29]/20 text-[#142D29] focus:outline-none focus:border-[#142D29]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-semibold text-[#142D29] mb-2"
                  >
                    Organisation / Institution
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Université, ONG, fondation, collectif…"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F2EA]/50 border border-[#142D29]/20 text-[#142D29] focus:outline-none focus:border-[#142D29]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-semibold text-[#142D29] mb-2"
                  >
                    Type de collaboration <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-type"
                    value={collaborationType}
                    onChange={(e) =>
                      setCollaborationType(
                        e.target.value as (typeof COLLABORATION_TYPES)[number]
                      )
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F2EA]/50 border border-[#142D29]/20 text-[#142D29] focus:outline-none focus:border-[#142D29]"
                  >
                    {COLLABORATION_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#142D29] mb-2"
                >
                  Objet de la demande <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ex. Intervention atelier Wikimedia Commons, partenariat recherche…"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F2EA]/50 border border-[#142D29]/20 text-[#142D29] focus:outline-none focus:border-[#142D29]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#142D29] mb-2"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez le contexte, le calendrier souhaité et les objectifs de la collaboration…"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F2EA]/50 border border-[#142D29]/20 text-[#142D29] focus:outline-none focus:border-[#142D29]"
                />
              </div>

              {feedback && (
                <div
                  role="alert"
                  className={`p-4 border text-sm leading-relaxed flex items-start gap-3 ${
                    feedback.type === 'success'
                      ? 'bg-[#DCE7DF]/50 border-[#142D29] text-[#142D29]'
                      : 'bg-[#F5F2EA] border-[#BB8955] text-[#142D29]'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#142D29] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#BB8955] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p>{feedback.text}</p>
                    {feedback.type === 'unconfigured' && (
                      <a
                        href={buildMailtoHref()}
                        className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#142D29] hover:bg-[#1E403A]"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Envoyer directement via votre messagerie</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#142D29] hover:bg-[#1E403A] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Vérification en cours…' : 'Envoyer la demande'}
                </button>

                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D29] hover:text-[#BB8955]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Ouvrir dans mon client courriel</span>
                </a>
              </div>
            </form>
          </div>

          {/* Direct verified coordinates */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
              <h2 className="font-display text-lg font-bold text-[#142D29]">
                Coordonnées publiques vérifiées
              </h2>
              <p className="mt-2 text-xs text-[#262B29]/75 leading-relaxed">
                Aucune coordonnée fictive n’est affichée. Seuls les canaux officiellement publiés
                sur les profils publics d’Abdel KARIM sont listés ci-dessous.
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="pb-3 border-b border-[#142D29]/10">
                  <dt className="text-xs font-semibold text-[#262B29]/65">Courriel public</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${VERIFIED_IDENTITY.email}`}
                      className="font-mono-tabular text-sm font-semibold text-[#142D29] hover:text-[#BB8955]"
                    >
                      {VERIFIED_IDENTITY.email}
                    </a>
                  </dd>
                </div>

                <div className="pb-3 border-b border-[#142D29]/10">
                  <dt className="text-xs font-semibold text-[#262B29]/65">Localisation</dt>
                  <dd className="mt-1 font-medium text-[#142D29]">Bénin (fuseau UTC+1)</dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#262B29]/65">Réseaux officiels</dt>
                  <dd className="mt-2 space-y-2 text-xs">
                    <a
                      href="https://meta.wikimedia.org/wiki/User:Chado07"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[#142D29] hover:text-[#BB8955]"
                    >
                      <span>Meta-Wiki — User:Chado07</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={VERIFIED_IDENTITY.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[#142D29] hover:text-[#BB8955]"
                    >
                      <span>LinkedIn — Abdel KARIM</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://diff.wikimedia.org/fr/author/chado07/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[#142D29] hover:text-[#BB8955]"
                    >
                      <span>Wikimedia Diff — Chado07</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
