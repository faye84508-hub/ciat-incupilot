import { useEffect, useMemo, useState } from 'react'
import {
  LayoutDashboard, FolderKanban, Users, GraduationCap, CalendarDays,
  ChartNoAxesCombined, Settings, Search, Bell, Plus, Menu, X,
  ArrowUpRight, Sprout, ChevronRight, FileText, LogIn, CheckCircle2,
  Activity, Filter, Eye, EyeOff, House, UserRound, MessageCircle, ShieldCheck,
  Target, Lightbulb, BookOpen, Mail, CalendarCheck, Send, MapPin, Phone, ArrowRight
} from 'lucide-react'
import {
  getProjects,
  createProject,
  login,
  getMe,
  clearTokens,
  register,
  assignMentor,
  getMentors, 
  createEvaluation
} from './api';
import './public-info.css'

const demoProjects = [
  { id: 1, title: 'Teranga Food', owner_name: 'Aminata Diallo', domain: 'Agroalimentaire', status: 'Accompagnement', progress: 65, description: 'Valorisation de produits locaux et réduction des pertes post-récolte.' },
  { id: 2, title: 'AgriNova', owner_name: 'Moussa Ndiaye', domain: 'Agriculture', status: 'En évaluation', progress: 40, description: 'Solutions numériques au service des producteurs.' },
  { id: 3, title: 'SunuTech', owner_name: 'Ibrahima Sarr', domain: 'Technologie', status: 'Sélectionné', progress: 80, description: 'Outils numériques accessibles pour les petites entreprises.' },
  { id: 4, title: 'EduConnect', owner_name: 'Fatou Cissé', domain: 'Éducation', status: 'Candidature', progress: 20, description: 'Accompagnement pédagogique et ressources numériques.' },
]
const managementNav = [
  ['Tableau de bord', LayoutDashboard], ['Projets', FolderKanban], ['Porteurs', Users],
  ['Mentors', GraduationCap], ['Activités', CalendarDays], ['Rapports', ChartNoAxesCombined], ['Paramètres', Settings],
]
function statusClass(status = '') {
  const s = status.toLowerCase()
  if (s.includes('accompagnement')) return 'green'
  if (s.includes('évaluation')) return 'amber'
  if (s.includes('sélection')) return 'blue'
  return 'purple'
}
function Logo({ compact = false, light = false }) {
  return <div className={`brand ${light ? 'brand-light' : ''}`}>
    <img className="brand-img" src="/innovia-logo.png" alt="Logo INNOVIA" />
    {!compact && <div className="brand-copy"><b>INNOV<span>IA</span></b><small>Incubateur d’innovation du CIAT</small></div>}
  </div>
}
function PublicHeader({ onNavigate, activePage = 'Accueil' }) {
  const [open, setOpen] = useState(false)
  const links = [['Accueil', 'Accueil'], ['À propos', 'A propos'], ['Incubateur', 'Incubateur'], ['Projets', 'Projets'], ['Actualités', 'Actualités'], ['Contact', 'Contact']]
  return <header className="public-header">
    <button className="brand-button" onClick={() => onNavigate('Accueil')} aria-label="Accueil"><Logo /></button>
    <button className="public-menu-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X /> : <Menu />}</button>
    <nav className={`public-nav ${open ? 'is-open' : ''}`}>
      {links.map(([label, target], i) => <button key={label} className={(target === activePage || (target === 'A propos' && activePage === 'A propos')) ? 'active' : ''} onClick={() => { onNavigate(target); setOpen(false) }}>{label}</button>)}
      <button className="nav-login" onClick={() => { onNavigate('Connexion'); setOpen(false) }}>Se connecter <ArrowUpRight size={15} /></button>
    </nav>
  </header>
}
function PublicHome({ onNavigate, projectsCount }) {
  return <div className="public-page">
    <PublicHeader onNavigate={onNavigate} />
    <main>
      <section className="public-hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> L’INNOVATION AU SERVICE DU DÉVELOPPEMENT</span>
          <h1>De l’idée au projet,<br /><span>du projet à l’impact.</span></h1>
          <p>INNOVIA est la plateforme de gestion et de suivi de l’incubateur d’innovation du CIAT. Elle accompagne les porteurs d’idées dans la structuration et le développement de leurs projets.</p>
          <div className="hero-actions">
            <button className="btn-green" onClick={() => onNavigate('Déposer un projet')}><Plus size={17} /> Déposer un projet</button>
            <button className="btn-outline" onClick={() => onNavigate('A propos')}>En savoir plus <ChevronRight size={16} /></button>
          </div>
          <div className="hero-assurances"><span><CheckCircle2 size={15} /> Suivi centralisé</span><span><CheckCircle2 size={15} /> Accompagnement structuré</span></div>
        </div>
        <div className="hero-photo-wrap">
          <img src="/ciat-batiment.png" className="hero-photo" alt="Bâtiment et espaces extérieurs du campus" />
          <div className="photo-caption"><span className="senegal-flag" aria-label="Drapeau du Sénégal"><i></i><i></i><i></i></span><div><b>Un écosystème pour innover</b><small>Accompagner les idées, valoriser l’impact</small></div></div>
          <div className="photo-curve" />
        </div>
      </section>
      <section className="public-stats" aria-label="Indicateurs de la plateforme">
        <div className="public-stat"><strong>128</strong><span>Porteurs de projets</span></div>
        <div className="public-stat"><strong>36</strong><span>Projets incubés</span></div>
        <div className="public-stat"><strong>18</strong><span>Mentors actifs</span></div>
        <div className="public-stat"><strong>07</strong><span>Événements</span></div>
        <p className="stats-note">Indicateurs de démonstration à confirmer avec les données réelles du CIAT.</p>
      </section>
      <section className="public-bottom">
        <div><span className="eyebrow">UN ACCOMPAGNEMENT À CHAQUE ÉTAPE</span><h2>Faites grandir votre idée.</h2><p>Présentez votre projet, suivez son évolution et accédez à un écosystème d’accompagnement.</p></div>
        <button className="btn-green" onClick={() => onNavigate('Connexion')}>Accéder à mon espace <ArrowUpRight size={16} /></button>
      </section>
    </main>
    <footer className="public-footer"><Logo /><span>© 2026 INNOVIA · Incubateur d’innovation du CIAT</span><span>Transformer les idées en impact</span></footer>
  </div>
}
function LoginPage({ onLogin, loginForm, setLoginForm, notice, onNavigate }) {
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  return <div className="login-page">
    <div className="login-brandbar"><button className="brand-button" onClick={() => onNavigate('Accueil')}><Logo /></button><button className="login-back" onClick={() => onNavigate('Accueil')}>← Retour à l’accueil</button></div>
    <div className="login-layout">
      <section className="login-form-side">
        <div className="login-card"><div className="login-mark"><Logo /></div><span className="eyebrow">VOTRE ESPACE INNOVIA</span><h1>Connexion</h1><p className="login-subtitle">Accédez à votre espace de travail</p>
          <form onSubmit={onLogin}>
            <label>Adresse e-mail ou nom d’utilisateur<div className="field-with-icon"><UserRound size={17}/><input required autoComplete="username" value={loginForm.username} onChange={e => setLoginForm({ ...loginForm, username: e.target.value })} placeholder="nom@exemple.com" /></div></label>
            <label>Mot de passe<div className="field-with-icon"><ShieldCheck size={17}/><input required autoComplete="current-password" type={showPassword ? 'text' : 'password'} value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} placeholder="Votre mot de passe"/><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div></label>
            <div className="login-options"><label className="remember"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/> Se souvenir de moi</label><button type="button" className="text-link" onClick={() => onNavigate('Mot de passe oublié')}>Mot de passe oublié ?</button></div>
            <button className="btn-blue login-submit" type="submit">Se connecter <ArrowUpRight size={16}/></button>
          </form>
          {notice && <div className="login-notice" role="status">{notice}</div>}
          <div className="login-signup">Vous n’avez pas de compte ? <button onClick={() => onNavigate('Inscription')}>S’inscrire</button></div>
          <div className="or-divider"><span>ou accéder en tant que</span></div>
          <div className="role-buttons"><button onClick={() => onNavigate('Inscription')}><UserRound size={15}/> Porteur de projet</button><button onClick={() => onNavigate('Mentor')}><GraduationCap size={15}/> Mentor</button><button onClick={() => onNavigate('Administration')}><ShieldCheck size={15}/> Administrateur</button></div>
          <small className="login-footnote">La connexion est vérifiée par le serveur Django. Les accès dépendent des comptes configurés.</small>
        </div>
      </section>
      <aside className="login-visual"><img src="/ciat-batiment.png" alt="Campus du CIAT"/><div className="login-visual-shade"/><div className="login-quote"><span>“</span><p>Transformer les idées en impact.</p><small>INNOVIA · CIAT</small></div></aside>
    </div>
  </div>
}
function PageTitle({ eyebrow, title, subtitle, action }) { return <div className="page-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p></div>{action}</div> }
function ProjectsTable({ projects, onSelect, onAll }) {
  return <div className="panel table-panel"><div className="panel-head"><div><h3>Projets récents</h3><p>Suivi des projets de démonstration</p></div>{onAll && <button className="text-btn" onClick={onAll}>Voir tous <ChevronRight size={15}/></button>}</div><div className="table-wrap"><table><thead><tr><th>Projet</th><th>Porteur</th><th>Domaine</th><th>Statut</th><th>Progression</th><th /></tr></thead><tbody>{projects.map(p => <tr key={p.id}><td><button className="project-name" onClick={() => onSelect(p)}><span className="project-mark"><Sprout size={17}/></span><span><b>{p.title}</b><small>Projet incubé</small></span></button></td><td>{p.owner_name || p.owner || '—'}</td><td>{p.domain || '—'}</td><td><span className={`status ${statusClass(p.status)}`}>{p.status || 'Candidature'}</span></td><td><div className="progress-cell"><span>{p.progress ?? 10}%</span><div className="progress-track"><span style={{ width: `${p.progress ?? 10}%` }}/></div></div></td><td><button className="icon-button" aria-label={`Ouvrir ${p.title}`} onClick={() => onSelect(p)}><ChevronRight size={17}/></button></td></tr>)}</tbody></table>{projects.length === 0 && <div className="empty-inline">Aucun projet ne correspond à cette recherche.</div>}</div></div>
}

const publicPageContent = {
  'A propos': {
    eyebrow: 'DÉCOUVRIR INNOVIA',
    title: 'À propos d’INNOVIA',
    subtitle: 'Une plateforme pour structurer le suivi des projets et soutenir les porteurs d’idées.',
  },
  Incubateur: {
    eyebrow: 'ACCOMPAGNEMENT',
    title: 'L’incubateur INNOVIA',
    subtitle: 'Un parcours organisé pour présenter, suivre et faire progresser les projets.',
  },
  Actualités: {
    eyebrow: 'VIE DE L’INNOVATION',
    title: 'Actualités et événements',
    subtitle: 'Retrouvez ici les informations et rendez-vous liés à l’écosystème INNOVIA.',
  },
  Contact: {
    eyebrow: 'RESTONS EN CONTACT',
    title: 'Contactez INNOVIA',
    subtitle: 'Une question sur la plateforme ou le dépôt d’un projet ? Préparez votre message ci-dessous.',
  },
}

const publicHeroImages = {
  'A propos': '/hero-about.jpg',
  Incubateur: '/hero-incubator.jpg',
  Actualités: '/hero-news.jpg',
  Contact: '/hero-contact.jpg',
}

function PublicInfoPage({ page, onNavigate }) {
  const [contact, setContact] = useState({ name: '', email: '', subject: '', message: '' })
  const [contactNotice, setContactNotice] = useState('')
  const info = publicPageContent[page] || publicPageContent['A propos']

  function submitContact(e) {
    e.preventDefault()
    setContactNotice('Votre message est prêt, mais l’envoi n’est pas encore connecté à un service côté serveur. Aucun message n’a été envoyé.')
  }

  return <div className="public-page">
    <PublicHeader onNavigate={onNavigate} activePage={page} />
    <main className="info-page-main">
      <section className={`info-hero info-hero-image info-hero-${page === 'A propos' ? 'about' : page === 'Incubateur' ? 'incubator' : page === 'Actualités' ? 'news' : 'contact'}`}>
        <div className="info-hero-copy">
          <span className="eyebrow">{info.eyebrow}</span>
          <h1>{info.title}</h1>
          <p>{page === 'A propos' ? 'Un incubateur au cœur du CIAT pour transformer les idées en projets à impact.' : page === 'Incubateur' ? 'Un parcours structuré pour transformer les idées en projets à impact.' : page === 'Actualités' ? 'Retrouvez les informations, événements et initiatives de l’écosystème INNOVIA et du CIAT.' : 'Une question sur la plateforme, un accompagnement ou le dépôt d’un projet ? Notre équipe est à votre écoute.'}</p>
          {page !== 'Contact' && <div className="info-hero-actions">
            <button className="btn-green" onClick={() => onNavigate('Déposer un projet')}><Plus size={17}/> Déposer un projet</button>
            {page === 'Actualités' ? <button className="btn-outline" onClick={() => document.getElementById('actualites-list')?.scrollIntoView({ behavior: 'smooth' })}><CalendarDays size={16}/> Voir les actualités <ArrowUpRight size={16}/></button> : <button className="btn-outline" onClick={() => onNavigate('Connexion')}>Accéder à mon espace <ArrowUpRight size={16}/></button>}
          </div>}
          {page === 'Contact' && <div className="info-hero-contact-pills"><a href="mailto:contact@isepat.edu.sn"><Mail size={16}/> contact@isepat.edu.sn</a><a href="tel:+221774458907"><Phone size={16}/> +221 77 445 89 07</a></div>}
          {page === 'Incubateur' && <div className="info-hero-benefits"><span><GraduationCap size={18}/> Formation</span><span><Users size={18}/> Mentorat</span><span><Sprout size={18}/> Mise en réseau</span></div>}
        </div>
        <div className="info-hero-photo-wrap">
          <img className="info-hero-photo" src={publicHeroImages[page]} alt={page === 'Incubateur' ? 'Rencontre de partenariat à l’ISEP de Diamniadio' : 'Campus et environnement de l’ISEP de Diamniadio'} />
          <div className="info-hero-photo-caption"><MapPin size={18}/><span><b>{page === 'A propos' ? 'CIAT · Diamniadio' : page === 'Incubateur' ? 'Partenariats et accompagnement' : page === 'Actualités' ? 'ISEP Diamniadio' : 'Retrouvez-nous à Diamniadio'}</b><small>{page === 'Incubateur' ? 'Formation, accompagnement et mise en réseau' : 'Pôle urbain, Cité du savoir'}</small></span></div>
        </div>
      </section>

      {page === 'A propos' && <>
        <section className="info-section">
          <div className="info-section-heading"><span className="eyebrow">NOTRE RAISON D’ÊTRE</span><h2>Transformer les idées en projets suivis</h2><p>INNOVIA est présentée ici comme une plateforme de gestion et de suivi de l’incubateur d’innovation du CIAT. Elle centralise le parcours des projets et facilite la visibilité sur leur progression.</p></div>
          <div className="info-feature-grid">
            <article className="info-feature-card"><span className="info-feature-icon"><Target size={24}/></span><h3>Notre mission</h3><p>Faciliter la présentation, l’organisation et le suivi des projets portés par les innovateurs.</p></article>
            <article className="info-feature-card"><span className="info-feature-icon"><Lightbulb size={24}/></span><h3>Notre approche</h3><p>Rassembler les informations essentielles du projet dans un espace structuré et lisible.</p></article>
            <article className="info-feature-card"><span className="info-feature-icon"><ChartNoAxesCombined size={24}/></span><h3>Notre objectif</h3><p>Améliorer le suivi des candidatures, des étapes d’accompagnement et des activités associées.</p></article>
          </div>
        </section>
        <section className="info-cta"><div><h2>Vous avez une idée à développer ?</h2><p>Présentez votre projet pour commencer son suivi sur la plateforme.</p></div><button className="btn-green" onClick={() => onNavigate('Déposer un projet')}>Déposer un projet <ArrowUpRight size={16}/></button></section>
      </>}

      {page === 'Incubateur' && <>
        <section className="info-section">
          <div className="info-section-heading"><span className="eyebrow">UN PARCOURS STRUCTURÉ</span><h2>Les étapes du parcours projet</h2><p>Les étapes ci-dessous décrivent un parcours de présentation et de suivi proposé par l’interface. Les critères d’admission et les modalités officielles doivent être confirmés auprès du CIAT.</p></div>
          <div className="info-steps">
            {[['01','Présenter','Décrire l’idée, le problème ciblé et la solution envisagée.'],['02','Examiner','Permettre à l’équipe habilitée d’étudier les informations soumises.'],['03','Accompagner','Organiser le suivi du projet selon les décisions et les ressources disponibles.'],['04','Suivre les progrès','Consigner les étapes, les observations et les évolutions du projet.']].map(([n,title,desc]) => <article className="info-step" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}
          </div>
          <div className="info-note"><ShieldCheck size={20}/><p>Les modalités, critères de sélection, calendriers et services réellement proposés doivent être validés par l’équipe responsable avant publication.</p></div>
        </section>
      </>}

      {page === 'Actualités' && <>
        <section className="info-section" id="actualites-list">
          <div className="info-section-heading"><span className="eyebrow">INFORMATIONS</span><h2>Suivez les activités d’INNOVIA</h2><p>Cette page est prête à accueillir des annonces validées, des appels à candidatures et des événements publiés par l’équipe.</p></div>
          <div className="info-news-grid">
            <article className="info-news-card"><div className="info-news-visual news-visual-one"><CalendarCheck size={34}/></div><div className="info-news-body"><span className="info-news-tag">À publier</span><h3>Appels à candidatures</h3><p>Publiez ici les dates, conditions et documents officiels lorsqu’un appel est ouvert.</p><small>Dates à confirmer</small></div></article>
            <article className="info-news-card"><div className="info-news-visual news-visual-two"><Users size={34}/></div><div className="info-news-body"><span className="info-news-tag">À publier</span><h3>Rencontres et ateliers</h3><p>Retrouvez les ateliers, sessions d’information et rencontres de l’écosystème.</p><small>Programme à confirmer</small></div></article>
            <article className="info-news-card"><div className="info-news-visual news-visual-three"><BookOpen size={34}/></div><div className="info-news-body"><span className="info-news-tag">À publier</span><h3>Ressources et annonces</h3><p>Consultez les ressources et les annonces officielles partagées par l’équipe.</p><small>Contenus à ajouter</small></div></article>
          </div>
          <div className="info-note"><Activity size={20}/><p>Aucune actualité réelle n’est inventée dans cette version. Les cartes sont des emplacements de contenu, pas des annonces publiées.</p></div>
        </section>
      </>}

      {page === 'Contact' && <>
        <section className="info-contact-layout">
          <div className="info-contact-aside"><span className="eyebrow">ÉCRIVEZ-NOUS</span><h2>Comment pouvons-nous vous aider ?</h2><p>Utilisez le formulaire pour préparer votre demande. Les coordonnées officielles et l’envoi du formulaire devront être configurés par l’équipe INNOVIA.</p><a className="info-contact-item" href="mailto:contact@isepat.edu.sn"><Mail size={19}/><span><b>E-mail</b><small>contact@isepat.edu.sn</small></span></a><a className="info-contact-item" href="tel:+221774458907"><Phone size={19}/><span><b>Téléphone</b><small>+221 77 445 89 07</small></span></a><div className="info-contact-item"><MapPin size={19}/><span><b>Localisation</b><small>Diamniadio, Pôle urbain, Cité du savoir</small></span></div></div>
          <form className="info-contact-form" onSubmit={submitContact}>
            <h2>Envoyer une demande</h2>
            <label>Nom complet *<input required value={contact.name} onChange={e => setContact({...contact, name: e.target.value})} placeholder="Votre nom"/></label>
            <label>Adresse e-mail *<input required type="email" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} placeholder="nom@exemple.com"/></label>
            <label>Objet *<input required value={contact.subject} onChange={e => setContact({...contact, subject: e.target.value})} placeholder="Objet de votre demande"/></label>
            <label>Message *<textarea required rows="5" value={contact.message} onChange={e => setContact({...contact, message: e.target.value})} placeholder="Décrivez votre demande..."/></label>
            <button className="btn-green" type="submit"><Send size={16}/> Préparer le message</button>
            {contactNotice && <p className="info-form-notice" role="status">{contactNotice}</p>}
          </form>
        </section>
      </>}

      <section className="info-bottom-cta"><div><span className="eyebrow">INNOVIA · CIAT</span><h2>Une idée mérite un suivi clair.</h2><p>Connectez-vous pour accéder à votre espace ou présentez votre projet.</p></div><div className="info-hero-actions"><button className="btn-outline" onClick={() => onNavigate('Connexion')}>Se connecter <ArrowUpRight size={16}/></button><button className="btn-green" onClick={() => onNavigate('Déposer un projet')}>Déposer un projet <ArrowRight size={16}/></button></div></section>
    </main>
    <footer className="public-footer"><Logo/><span>© 2026 INNOVIA · Incubateur d’innovation du CIAT</span><span>Transformer les idées en impact</span></footer>
  </div>
}

function App() {
  const [page, setPage] = useState('Accueil')
  const [currentUser, setCurrentUser] = useState(null)
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [mobileOpen, setMobileOpen] = useState(false)
  const [projects, setProjects] = useState(demoProjects)
  const [apiState, setApiState] = useState('Données de démonstration')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(demoProjects[0])
  const [form, setForm] = useState({ title: '', owner_name: '', domain: 'Agriculture', description: '', solution: '' })
  const [notice, setNotice] = useState('')
  useEffect(() => { getMe().then(user => { setCurrentUser(user); setApiState('API connectée'); setPage('Tableau de bord'); return getProjects() }).then(data => setProjects(data)).catch(() => setApiState('Connectez-vous pour accéder aux données enregistrées')) }, [])
  const filtered = useMemo(() => projects.filter(p => `${p.title} ${p.owner_name || p.owner || ''} ${p.domain || ''}`.toLowerCase().includes(query.toLowerCase())), [projects, query])
  function go(next) { setPage(next); setMobileOpen(false); setNotice(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  async function submitProject(e) {
    e.preventDefault()
    setNotice('Enregistrement du projet en cours…')
    const payload = { ...form, status: 'Candidature' }
    try {
      const saved = await createProject(payload)
      setProjects(prev => [saved, ...prev])
      setForm({ title: '', owner_name: '', domain: 'Agriculture', description: '', solution: '' })
      setNotice('Projet enregistré avec succès.')
      setPage('Projets')
    } catch (err) {
      const message = typeof err?.message === 'string' && err.message.trim()
        ? err.message
        : 'Le serveur n’a pas confirmé l’enregistrement. Vérifiez la connexion et réessayez.'
      setNotice(`Échec de l’enregistrement : ${message}`)
      // Do not add a fake project or clear the form when the API call fails.
    }
  }
  async function submitLogin(e) {
    e.preventDefault()
    try { const user = await login(loginForm.username, loginForm.password); setCurrentUser(user); setApiState('API connectée'); setNotice('Connexion réussie.'); const rows = await getProjects(); setProjects(rows); setPage('Tableau de bord') }
    catch (err) { setNotice(`Connexion impossible : ${err.message || 'vérifiez vos identifiants et le serveur.'}`) }
  }
  const counts = [
    { label: 'Porteurs de projets', value: '128', change: '+12%', icon: Users, color: 'blue' },
    { label: 'Projets incubés', value: '36', change: '+20%', icon: FolderKanban, color: 'green' },
    { label: 'Candidatures reçues', value: '52', change: '+8%', icon: FileText, color: 'purple' },
    { label: 'Mentors actifs', value: '18', change: '+6%', icon: GraduationCap, color: 'orange' },
  ]
  if (page === 'Accueil') return <PublicHome onNavigate={go} projectsCount={projects.length} />
  if (page === 'Connexion') return <LoginPage onLogin={submitLogin} loginForm={loginForm} setLoginForm={setLoginForm} notice={notice} onNavigate={go} />
  if (['A propos', 'Incubateur', 'Actualités', 'Contact'].includes(page)) return <PublicInfoPage page={page} onNavigate={go} />
  
if (page === 'Inscription') {
  return (
    <div className="public-page">
      <PublicHeader onNavigate={go} />

      <section className="public-info">
        <span className="eyebrow">INNOVIA · CIAT</span>
        <h1>Créer un compte</h1>
        <p>
          Inscris-toi pour soumettre ton projet et accéder
          aux services de l’incubateur.
        </p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();

            const form = e.currentTarget;
            const data = new FormData(form);
            const payload = Object.fromEntries(data.entries());

            const button = form.querySelector('button[type="submit"]');
            const message = form.querySelector('[role="alert"]');

            button.disabled = true;
            button.textContent = 'Création du compte…';
            message.textContent = '';

            try {
              await register(payload);

              message.textContent =
                'Compte créé avec succès. Tu peux maintenant te connecter.';
              message.style.color = 'green';
              form.reset();
            } catch (error) {
              message.textContent =
                error.message || 'Impossible de créer le compte.';
              message.style.color = 'crimson';
            } finally {
              button.disabled = false;
              button.textContent = 'Créer mon compte';
            }
          }}
          style={{
            display: 'grid',
            gap: '14px',
            maxWidth: '480px',
            marginTop: '24px'
          }}
        >
          <input
            name="first_name"
            placeholder="Prénom"
            autoComplete="given-name"
            required
          />

          <input
            name="last_name"
            placeholder="Nom"
            autoComplete="family-name"
            required
          />

          <input
            name="username"
            placeholder="Nom d’utilisateur"
            autoComplete="username"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Adresse e-mail"
            autoComplete="email"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Mot de passe (10 caractères minimum)"
            autoComplete="new-password"
            minLength={10}
            required
          />

          <input
            name="password_confirm"
            type="password"
            placeholder="Confirmer le mot de passe"
            autoComplete="new-password"
            minLength={10}
            required
          />

          <p role="alert" aria-live="polite" />

          <button className="btn-green" type="submit">
            Créer mon compte
          </button>
        </form>

        <p style={{ marginTop: '20px' }}>
          Tu as déjà un compte ?
        </p>

        <button
          className="btn-green"
          onClick={() => go('Connexion')}
        >
          Accéder à la connexion <ArrowUpRight size={16} />
        </button>
      </section>

      <footer className="public-footer">
        <Logo />
        <span>© 2026 INNOVIA</span>
      </footer>
    </div>
  );
}

if (['Mot de passe oublié', 'Administration', 'Mentor'].includes(page)) {
  return (
    <div className="public-page">
      <PublicHeader onNavigate={go} />
      <section className="public-info">
        <span className="eyebrow">INNOVIA · CIAT</span>
        <h1>{page}</h1>
        <p>
          Cette fonctionnalité n’est pas encore disponible.
        </p>
        <button
          className="btn-green"
          onClick={() => go('Connexion')}
        >
          Accéder à la connexion <ArrowUpRight size={16} />
        </button>
      </section>
      <footer className="public-footer">
        <Logo />
        <span>© 2026 INNOVIA</span>
      </footer>
    </div>
  );
}

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}><div className="side-brand"><Logo/></div><div className="side-label">ESPACE DE GESTION</div>{managementNav.map(([label, Icon]) => <button key={label} className={`nav-item ${page === label ? 'active' : ''}`} onClick={() => go(label)}><Icon size={18}/><span>{label}</span></button>)}<button className="nav-item" onClick={() => go('Accueil')}><House size={18}/><span>Site public</span></button><div className="side-bottom"><div className="side-plant"><Sprout size={38}/></div><p>Innovation<br/>Collaboration<br/>Impact</p><small>INNOVIA · CIAT</small></div></aside>
    {mobileOpen && <button className="scrim" aria-label="Fermer le menu" onClick={() => setMobileOpen(false)}/>}
    <main className="main"><header className="topbar"><button className="icon-button mobile-menu" aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button><div className="searchbox"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher un projet, un porteur..."/></div><div className="top-actions"><button className="icon-button" title="Notifications"><Bell size={19}/></button><div className="avatar">{currentUser ? (currentUser.username || 'IN').slice(0,2).toUpperCase() : 'AC'}</div><div className="user-label"><b>{currentUser ? (currentUser.first_name || currentUser.username) : 'Visiteur'}</b><small>{currentUser?.role || 'Non connecté'}</small></div>{currentUser ? <button className="outline-btn" onClick={() => { clearTokens(); setCurrentUser(null); go('Accueil') }}>Déconnexion</button> : <button className="outline-btn" onClick={() => go('Connexion')}>Connexion</button>}</div></header>
      <div className="content">
        {page === 'Tableau de bord' && <><PageTitle eyebrow="VUE D’ENSEMBLE" title="Tableau de bord" subtitle="Pilotez l’innovation et suivez l’activité de l’incubateur." action={<button className="btn-green" onClick={() => go('Déposer un projet')}><Plus size={17}/> Nouveau projet</button>}/><div className="metric-grid">{counts.map(({ label, value, change, icon: Icon, color }) => <div className="metric-card" key={label}><div className={`stat-icon ${color}`}><Icon size={20}/></div><small>{label}</small><div className="metric-bottom"><strong>{value}</strong><span><ArrowUpRight size={14}/>{change}</span></div></div>)}</div><div className="dashboard-grid"><div className="panel chart-panel"><div className="panel-head"><div><h3>Évolution des projets</h3><p>Vue illustrative sur 12 mois</p></div><span className="tag">Données exemple</span></div><div className="chart"><div className="y-labels"><span>50</span><span>40</span><span>30</span><span>20</span><span>10</span><span>0</span></div><svg viewBox="0 0 620 210" preserveAspectRatio="none" role="img" aria-label="Graphique illustratif de progression"><defs><pattern id="grid" width="52" height="35" patternUnits="userSpaceOnUse"><path d="M 52 0 L 0 0 0 35" fill="none" stroke="#e8eef6" strokeWidth="1"/></pattern></defs><rect width="620" height="210" fill="url(#grid)"/><path d="M0,176 C50,160 55,150 105,155 S165,128 210,133 S275,111 315,115 S390,85 420,92 S490,54 525,63 S585,34 620,28" fill="none" stroke="#1768e8" strokeWidth="3"/><path d="M0,188 C50,180 70,174 105,177 S165,163 210,168 S275,142 315,150 S390,130 420,136 S490,106 525,110 S585,85 620,80" fill="none" stroke="#159b62" strokeWidth="3"/><path d="M0,198 C60,190 75,195 105,190 S170,180 210,185 S275,169 315,172 S390,159 420,165 S490,147 525,150 S585,130 620,126" fill="none" stroke="#f2a51a" strokeWidth="3"/></svg></div><div className="chart-legend"><span><i className="blue-dot"/> Candidatures</span><span><i className="green-dot"/> Sélectionnés</span><span><i className="orange-dot"/> Accompagnement</span></div></div><div className="panel activity-panel"><div className="panel-head"><div><h3>À venir</h3><p>Exemples d’activités</p></div><CalendarDays color="#1768e8"/></div>{[['28','OCT','Session de mentoring','Projet Teranga Food'],['30','OCT','Comité de sélection','Évaluation des projets'],['02','NOV','Atelier IA','Salle de formation']].map(a => <div className="activity-row" key={a[0]}><div className="date-tile"><b>{a[0]}</b><small>{a[1]}</small></div><div><b>{a[2]}</b><small>{a[3]}</small></div><ChevronRight size={17}/></div>)}</div></div><ProjectsTable projects={filtered.slice(0, 4)} onSelect={p => { setSelected(p); go('Détail du projet') }} onAll={() => go('Projets')}/></>}
        {page === 'Projets' && <><PageTitle eyebrow="PORTEFEUILLE" title="Projets" subtitle="Consultez et gérez les projets de l’incubateur." action={<button className="btn-green" onClick={() => go('Déposer un projet')}><Plus size={17}/> Nouveau projet</button>}/><div className="filterbar"><div className="searchbox"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher..."/></div><span className="tag"><Filter size={14}/> {filtered.length} projet(s)</span><span className="tag muted-tag">{apiState}</span></div><ProjectsTable projects={filtered} onSelect={p => { setSelected(p); go('Détail du projet') }}/></>}
        {page === 'Déposer un projet' && <><PageTitle eyebrow="CANDIDATURE" title="Déposer un projet" subtitle="Présentez les informations essentielles de votre idée."/><div className="form-panel"><div className="stepper"><span className="step active">1 <small>Informations</small></span><i/><span className="step">2 <small>Description</small></span><i/><span className="step">3 <small>Validation</small></span></div><form className="project-form" onSubmit={submitProject}><div className="form-grid"><label>Titre du projet *<input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Ex. Teranga Food"/></label><label>Nom du porteur *<input required value={form.owner_name} onChange={e => setForm({ ...form, owner_name: e.target.value })} placeholder="Nom et prénom"/></label><label>Domaine *<select value={form.domain} onChange={e => setForm({ ...form, domain: e.target.value })}><option>Agriculture</option><option>Agroalimentaire</option><option>Technologie</option><option>Éducation</option><option>Santé</option><option>Environnement</option><option>Autre</option></select></label><div/><label className="wide">Problématique *<textarea required rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Quel problème votre projet cherche-t-il à résoudre ?"/></label><label className="wide">Solution proposée<textarea rows="3" value={form.solution} onChange={e => setForm({ ...form, solution: e.target.value })} placeholder="Décrivez la solution envisagée."/></label></div><div className="form-footer"><span className="muted">* Champs obligatoires</span><button className="btn-green" type="submit">Enregistrer le projet <ChevronRight size={17}/></button></div></form></div></>}
        {page === 'Détail du projet' && <><PageTitle eyebrow="FICHE PROJET" title={selected?.title || 'Détail du projet'} subtitle="Vue détaillée et informations de suivi." action={<button className="outline-btn" onClick={() => go('Projets')}>← Retour aux projets</button>}/><div className="detail-grid"><div className="panel detail-main"><span className={`status ${statusClass(selected?.status)}`}>{selected?.status || 'Candidature'}</span><h2>{selected?.title}</h2><p>{selected?.description || 'Aucune description disponible.'}</p><div className="detail-facts"><div><small>Porteur</small><b>{selected?.owner_name || selected?.owner || 'Non renseigné'}</b></div><div><small>Domaine</small><b>{selected?.domain || 'Non renseigné'}</b></div><div><small>Progression</small><b>{selected?.progress ?? 10}%</b></div></div><div className="progress-track"><span style={{ width: `${selected?.progress ?? 10}%` }}/></div><h3>Suivi du projet</h3><div className="timeline"><div><i/><b>Candidature enregistrée</b><small>Étape initiale</small></div><div><i/><b>Évaluation</b><small>À confirmer par l’équipe d’incubation</small></div><div><i/><b>Accompagnement</b><small>Selon la décision de sélection</small></div></div></div><div className="panel"><h3>Actions de suivi</h3><p className="muted">Ces actions doivent être reliées au workflow backend.</p>
<button
  className="action-line"
  onClick={async () => {
    if (!selected?.id) {
      setNotice('Impossible d’identifier le projet.');
      return;
    }

    const scoreText = window.prompt(
      'Note du projet sur 100 :'
    );

    if (scoreText === null) return;

    const score = Number(scoreText);

    if (
      scoreText.trim() === '' ||
      !Number.isInteger(score) ||
      score < 0 ||
      score > 100
    ) {
      setNotice('Saisis une note entière comprise entre 0 et 100.');
      return;
    }

    const comments = window.prompt(
      'Commentaires sur le projet :'
    );

    if (comments === null) return;

    const decision = window.prompt(
      'Décision : PENDING, ACCEPTED, REJECTED ou REVISE',
      'PENDING'
    );

    if (decision === null) return;

    const allowedDecisions = [
      'PENDING',
      'ACCEPTED',
      'REJECTED',
      'REVISE'
    ];

    if (!allowedDecisions.includes(decision.trim().toUpperCase())) {
      setNotice('Décision invalide.');
      return;
    }

    try {
      await createEvaluation({
        project: selected.id,
        score,
        comments,
        decision: decision.trim().toUpperCase()
      });

      setNotice('Évaluation enregistrée avec succès.');
    } catch (error) {
      setNotice(
        `Échec de l’évaluation : ${error.message}`
      );
    }
  }}
>
  Évaluer le projet <ChevronRight size={16}/>
</button>

<button
  className="action-line"
  onClick={async () => {
    try {
      if (!selected?.id) {
        setNotice('Aucun projet sélectionné.');
        return;
      }

      const mentors = await getMentors();

      if (mentors.length === 0) {
        setNotice('Aucun mentor disponible. Vérifie les comptes ayant le rôle MENTOR.');
        return;
      }

      const choices = mentors
        .map(m => `${m.id} - ${m.first_name} ${m.last_name} (@${m.username})`)
        .join('\n');

      const mentorId = window.prompt(
        `Choisis le numéro du mentor :\n\n${choices}\n\nSaisis son identifiant :`
      );

      if (mentorId === null) return;

      const id = Number(mentorId.trim());

      if (!Number.isInteger(id) || !mentors.some(m => m.id === id)) {
        setNotice('Identifiant de mentor invalide.');
        return;
      }

      await assignMentor(selected.id, id);
      setNotice('Mentor affecté avec succès.');
    } catch (error) {
      setNotice(`Erreur lors de l'affectation : ${error.message}`);
    }
  }}
>
  Affecter un mentor <ChevronRight size={16} />
</button>
```

**Ne supprime pas** le bouton « Générer une fiche » qui suit.

## Étape 4 — Tester

Dans un terminal ouvert dans `frontend`, lance :

```bat
npm run build
```

Si la compilation réussit, ouvre l’application et connecte-toi avec un compte administrateur ou coordinateur. Ouvre un projet, puis clique sur « Affecter un mentor ».

Attention : la liste sera vide si aucun profil n’a le rôle `MENTOR`. L’API exige également une authentification et des droits suffisants.

Envoie-moi le résultat de `npm run build` avant de passer à la fiche de synthèse.<button className="action-line" onClick={() => setNotice('Fonction à développer : fiche de synthèse.')}>Générer une fiche <ChevronRight size={16}/></button></div></div></>}
        {page === 'Porteurs' && <><PageTitle eyebrow="GESTION DES UTILISATEURS" title="Porteurs de projets" subtitle="Vue de démonstration pour préparer le suivi des porteurs." action={<button className="btn-green" onClick={() => setNotice('Le formulaire de création de porteur doit être connecté à une API autorisée.')}><Plus size={17}/> Ajouter un porteur</button>}/><div className="metric-grid"><div className="metric-card"><small>Porteurs inscrits</small><div className="metric-bottom"><strong>128</strong><span>Exemple</span></div></div><div className="metric-card"><small>Porteurs actifs</small><div className="metric-bottom"><strong>36</strong><span>Exemple</span></div></div><div className="metric-card"><small>Nouveaux ce mois</small><div className="metric-bottom"><strong>22</strong><span>Exemple</span></div></div><div className="metric-card"><small>Taux d’accompagnement</small><div className="metric-bottom"><strong>68%</strong><span>Exemple</span></div></div></div><div className="panel module-panel"><span className="tag">Données illustratives — non issues de Django</span><div className="table-wrap"><table className="module-table"><thead><tr><th>Nom et prénom</th><th>E-mail</th><th>Domaine</th><th>Statut</th><th>Action</th></tr></thead><tbody>{[['Aminata Diallo','aminata@example.com','Agroalimentaire','Actif'],['Moussa Ndiaye','moussa@example.com','Agriculture','En évaluation'],['Ibrahima Sarr','ibrahima@example.com','Technologie','Sélectionné'],['Fatou Cissé','fatou@example.com','Éducation','Candidat']].map(r=><tr key={r[0]}>{r.map(c=><td key={c}>{c}</td>)}<td><button className="outline-btn" onClick={()=>setNotice('La consultation des profils sera disponible après connexion à l’API.')}>Consulter</button></td></tr>)}</tbody></table></div></div></>}
        {page === 'Mentors' && <><PageTitle eyebrow="ACCOMPAGNEMENT" title="Gestion des mentors" subtitle="Préparer l’affectation des mentors et le suivi de leurs expertises." action={<button className="btn-green" onClick={() => setNotice('La création d’un mentor nécessite un endpoint et une permission administrateur.') }><Plus size={17}/> Ajouter un mentor</button>}/><div className="metric-grid"><div className="metric-card"><small>Mentors actifs</small><div className="metric-bottom"><strong>18</strong><span>Exemple</span></div></div><div className="metric-card"><small>Domaines d’expertise</small><div className="metric-bottom"><strong>12</strong><span>Exemple</span></div></div><div className="metric-card"><small>Projets accompagnés</small><div className="metric-bottom"><strong>45</strong><span>Exemple</span></div></div><div className="metric-card"><small>Séances ce mois</small><div className="metric-bottom"><strong>08</strong><span>Exemple</span></div></div></div><div className="panel module-panel"><span className="tag">Données illustratives — non issues de Django</span><div className="table-wrap"><table className="module-table"><thead><tr><th>Mentor</th><th>Expertise</th><th>Organisation</th><th>Statut</th><th>Projets</th></tr></thead><tbody>{[['Dr. Malick Faye','Innovation & entrepreneuriat','CIAT','Actif','12'],['Awa Diouf','AgriTech','ISEP Diamniadio','Disponible','8'],['Cheikh Ndiaye','Transformation digitale','Entreprise partenaire','Actif','10'],['Sophie Fall','Gestion de projet','Cabinet conseil','Indisponible','6']].map(r=><tr key={r[0]}>{r.map(c=><td key={c}>{c}</td>)}</tr>)}</tbody></table></div></div></>}
        {page === 'Activités' && <><PageTitle eyebrow="PROGRAMME DE L’INCUBATEUR" title="Activités et événements" subtitle="Préparer le calendrier des ateliers, formations et rencontres." action={<button className="btn-green" onClick={() => setNotice('La création d’activité sera activée après connexion à l’API.') }><Plus size={17}/> Ajouter une activité</button>}/><div className="metric-grid"><div className="metric-card"><small>Événements</small><div className="metric-bottom"><strong>07</strong><span>Exemple</span></div></div><div className="metric-card"><small>Participants</small><div className="metric-bottom"><strong>145</strong><span>Exemple</span></div></div><div className="metric-card"><small>Formations</small><div className="metric-bottom"><strong>12</strong><span>Exemple</span></div></div><div className="metric-card"><small>Séances ce mois</small><div className="metric-bottom"><strong>05</strong><span>Exemple</span></div></div></div><div className="panel module-panel"><span className="tag">Programme de démonstration</span><div className="table-wrap"><table className="module-table"><thead><tr><th>Activité</th><th>Type</th><th>Date</th><th>Lieu</th><th>Statut</th></tr></thead><tbody>{[['Atelier sur le business plan','Formation','15/10/2026','CIAT Diamniadio','À venir'],['Rencontre avec les investisseurs','Événement','10/10/2026','Salle de conférence','Terminé'],['Formation en marketing digital','Formation','05/10/2026','En ligne','Terminé'],['Salon de l’innovation','Événement','28/09/2026','CIAT Diamniadio','Terminé']].map(r=><tr key={r[0]}>{r.map(c=><td key={c}>{c}</td>)}</tr>)}</tbody></table></div></div></>}
        {page === 'Rapports' && <><PageTitle eyebrow="PILOTAGE" title="Rapports et statistiques" subtitle="Préparer le suivi des indicateurs et la génération de rapports." action={<button className="btn-green" onClick={() => setNotice('Les rapports téléchargeables seront activés lorsque les données réelles et le service de génération seront connectés.') }><FileText size={17}/> Générer un rapport</button>}/><div className="metric-grid"><div className="metric-card"><small>Porteurs</small><div className="metric-bottom"><strong>128</strong><span>Exemple</span></div></div><div className="metric-card"><small>Projets incubés</small><div className="metric-bottom"><strong>36</strong><span>Exemple</span></div></div><div className="metric-card"><small>Mentors</small><div className="metric-bottom"><strong>18</strong><span>Exemple</span></div></div><div className="metric-card"><small>Événements</small><div className="metric-bottom"><strong>07</strong><span>Exemple</span></div></div></div><div className="dashboard-grid"><div className="panel"><h3>Évolution des projets</h3><p className="muted">Zone réservée au graphique calculé depuis les données Django.</p><div className="report-bars">{[38,52,44,66,59,76,68,84,72,92,80,100].map((h,i)=><span key={i} style={{height:`${h}%`}} title={`Période ${i+1}`}/>)}</div><span className="tag">Illustration uniquement</span></div><div className="panel"><h3>Répartition par domaine</h3><p className="muted">Les pourcentages seront calculés à partir des projets enregistrés.</p><div className="report-placeholder"><ChartNoAxesCombined size={42}/><b>Statistiques à connecter</b></div></div></div></>}
        {page === 'Paramètres' && <><PageTitle eyebrow="CONFIGURATION" title="Paramètres de la plateforme" subtitle="Préparer la gestion des informations et préférences d’INNOVIA."/><div className="settings-tabs"><span className="active">Général</span><span>Utilisateurs</span><span>Notifications</span><span>Sécurité</span><span>Apparence</span><span>Site public</span></div><div className="settings-grid"><form className="panel settings-form" onSubmit={e=>{e.preventDefault();setNotice('Prototype : les paramètres ne sont pas enregistrés sur le serveur.')}}><h3>Informations de la plateforme</h3><label>Nom de la plateforme<input defaultValue="INNOVIA" /></label><label>Description<textarea defaultValue="Plateforme de gestion et de suivi de l’incubateur d’innovation du CIAT." rows="3"/></label><label>E-mail de contact<input defaultValue="contact@isepat.edu.sn" type="email"/></label><label>Téléphone<input defaultValue="+221 77 445 89 07"/></label><label>Adresse<input defaultValue="Diamniadio, Pôle urbain, Cité du savoir"/></label><button className="btn-green" type="submit">Enregistrer les modifications</button></form><div className="panel settings-note"><h3>Identité et sécurité</h3><p>Le logo et les paramètres de sécurité doivent être configurés par un administrateur autorisé.</p><p><b>Règle :</b> cette interface de démonstration n’enregistre aucun paramètre en base.</p><span className="tag">Configuration serveur non connectée</span></div></div></>}
        {page === 'Porteurs' && false}
        {!['Tableau de bord', 'Projets', 'Déposer un projet', 'Détail du projet','Porteurs','Mentors','Activités','Rapports','Paramètres'].includes(page) && <><PageTitle eyebrow="ESPACE INNOVIA" title={page} subtitle="Ce module nécessite encore une connexion aux services Django."/><div className="empty-state"><div className="empty-icon"><Activity size={32}/></div><h3>Module en préparation</h3><p>Aucune opération n’est simulée. Les données seront affichées après connexion du module à l’API et définition des permissions.</p><button className="btn-green" onClick={() => go('Tableau de bord')}>Retour au tableau de bord</button></div></>}
        {notice && page !== 'Connexion' && <div className="notice" role="status"><MessageCircle size={18}/><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Fermer"><X size={16}/></button></div>}
        <footer className="footer"><span>© 2026 INNOVIA · Prototype de conception</span><span><span className="status-dot"/> {apiState}</span><span>Transformer les idées en impact</span></footer>
      </div>
    </main>
  </div>
}
export default App
