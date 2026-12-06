import { useState, useEffect } from 'react'

const WHATSAPP_NUMBER = "212714747009"
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const voituresInit = [
  { id: 1, marque: 'Lamborghini', modele: 'Huracan', prix: 4500, annee: 2023, image: '/assets/lamborghini.jpeg', description: 'V10, 640ch' },
  { id: 2, marque: 'Ferrari', modele: '488 GTB', prix: 4200, annee: 2022, image: '/assets/ferrari.jpeg', description: 'V8 Turbo, 670ch' },
  { id: 3, marque: 'Porsche', modele: '911 Carrera', prix: 2800, annee: 2023, image: '/assets/porsche.jpeg', description: 'Flat-6, sportive' },
  { id: 4, marque: 'Rolls Royce', modele: 'Cullinan', prix: 6000, annee: 2023, image: '/assets/rollsroys.cullinan.jpeg', description: 'Luxe absolu' },
  { id: 5, marque: 'Mercedes', modele: 'Classe G', prix: 3500, annee: 2023, image: '/assets/mercedes.g.jpeg', description: 'G-Wagon' },
  { id: 6, marque: 'Mercedes', modele: 'AMG GT', prix: 3000, annee: 2023, image: '/assets/mercedes.jpeg', description: 'AMG V8' },
  { id: 7, marque: 'BMW', modele: 'M4 Competition', prix: 2200, annee: 2023, image: '/assets/bmw.jpeg', description: 'M Power, 510ch' },
  { id: 8, marque: 'Audi', modele: 'R8', prix: 3200, annee: 2022, image: '/assets/audi.jpeg', description: 'V10 quattro' },
  { id: 9, marque: 'Maserati', modele: 'MC20', prix: 3800, annee: 2023, image: '/assets/maserati.jpeg', description: 'V6 Nettuno' },
  { id: 10, marque: 'Ford', modele: 'Mustang', prix: 1800, annee: 2022, image: '/assets/ford.mustang.jpeg', description: 'V8 5.0' },
  { id: 11, marque: 'Range Rover', modele: 'Autobiography', prix: 2900, annee: 2023, image: '/assets/range.rover.jpeg', description: 'Confort luxe' },
  { id: 12, marque: 'Toyota', modele: 'Land Cruiser', prix: 1500, annee: 2023, image: '/assets/toyota.jpeg', description: 'Fiable Marrakech' },
]

const textes = {
  fr: { voitures:'Voitures', reserver:'Réserver', apropos:'À propos', contact:'Contact', mesRes:'Mes Réservations', ajouter:'Ajouter une voiture', heroTitle:'Louez Votre', heroSub:'Les meilleures voitures de luxe à Marrakech', voir:'Voir les voitures ↓', reserverNow:'Réserver Maintenant', nosVoitures:'Nos Voitures', choisir:'Choisissez votre supercar', chercher:'Chercher... ex: Ferrari', recherche:'Rechercher', jour:'MAD / Jour', annee:'Année', supprimer:'Supprimer', reserverTitre:'Réserver Votre Voiture', reserverSub:'Remplissez le formulaire, on vous appelle pour confirmer', choisirVoiture:'Choisir une voiture *', choisirOpt:'-- Choisir --', nom:'Nom complet *', tel:'Téléphone *', dateDebut:'Date début *', dateFin:'Date fin', confirmer:'Confirmer sur WhatsApp 📲', aproposTitre:'À Propos De Nous', aproposText:'Bienvenue chez Marrakech Luxury Car, la première agence de location de voitures de luxe à Marrakech.', contactTitre:'Contactez-Nous', adresse:'Adresse', adresseVal:'Avenue Mohammed V, Guéliz, Marrakech', telephone:'Téléphone', horaires:'Horaires', horairesVal:'7j/7 - 08h00 à 23h00', votreNom:'Votre nom', votreEmail:'Votre email', votreMessage:'Votre message...', envoyer:'Envoyer le message', merciContact:'Merci ! Votre message est envoyé.', footer:'© 2026 Marrakech Luxury Car', aucuneRes:'Aucune réservation pour le moment.', marque:'Marque', modele:'Modèle', prix:'Prix par jour', description:'Description', ajouterBtn:'Ajouter la voiture ✅', total:'Total', jours:'jours', totalLabel:'Prix total :', afficherAjouter:'+ Ajouter une voiture', masquer:'Masquer' },
  en: { voitures:'Cars', reserver:'Book Now', apropos:'About Us', contact:'Contact', mesRes:'My Bookings', ajouter:'Add a car', heroTitle:'Rent Your', heroSub:'The best luxury cars in Marrakech', voir:'See Cars ↓', reserverNow:'Book Now', nosVoitures:'Our Cars', choisir:'Choose your supercar', chercher:'Search... ex: Ferrari', recherche:'Search', jour:'MAD / Day', annee:'Year', supprimer:'Delete', reserverTitre:'Book Your Car', reserverSub:'Fill the form, we will contact you', choisirVoiture:'Choose a car *', choisirOpt:'-- Choose --', nom:'Full Name *', tel:'Phone *', dateDebut:'Start Date *', dateFin:'End Date', confirmer:'Confirm on WhatsApp 📲', aproposTitre:'About Us', aproposText:'Welcome to Marrakech Luxury Car, the first luxury car rental agency in Marrakech.', contactTitre:'Contact Us', adresse:'Address', adresseVal:'Mohammed V Avenue, Guéliz, Marrakech', telephone:'Phone', horaires:'Hours', horairesVal:'7/7 - 08:00 to 23:00', votreNom:'Your name', votreEmail:'Your email', votreMessage:'Your message...', envoyer:'Send message', merciContact:'Thank you! Your message is sent.', footer:'© 2026 Marrakech Luxury Car', aucuneRes:'No bookings yet.', marque:'Brand', modele:'Model', prix:'Price per day', description:'Description', ajouterBtn:'Add car ✅', total:'Total', jours:'days', totalLabel:'Total price:', afficherAjouter:'+ Add a car', masquer:'Hide' },
  ar: { voitures:'السيارات', reserver:'احجز', apropos:'من نحن', contact:'اتصل بنا', mesRes:'الحجوزات ديالي', ajouter:'زيد سيارة', heroTitle:'اكري سيارتك', heroSub:'أفضل سيارات فاخرة في مراكش', voir:'شوف السيارات ↓', reserverNow:'احجز دابا', nosVoitures:'سياراتنا', choisir:'اختار السوبر كار ديالك', chercher:'قلب... مثلا Ferrari', recherche:'قلب', jour:'درهم / اليوم', annee:'السنة', supprimer:'مسح', reserverTitre:'احجز سيارتك', reserverSub:'عمر الاستمارة و غادي نعيطو ليك', choisirVoiture:'اختار سيارة *', choisirOpt:'-- اختار --', nom:'الاسم الكامل *', tel:'الهاتف *', dateDebut:'تاريخ البداية *', dateFin:'تاريخ النهاية', confirmer:'أكد فـ WhatsApp 📲', aproposTitre:'من نحن', aproposText:'مرحبا بيك في Marrakech Luxury Car، أول وكالة كراء السيارات الفاخرة في مراكش.', contactTitre:'اتصل بنا', adresse:'العنوان', adresseVal:'شارع محمد الخامس، كليز، مراكش', telephone:'الهاتف', horaires:'التوقيت', horairesVal:'كل يوم - 08:00 حتى 23:00', votreNom:'سميتك', votreEmail:'الإيميل ديالك', votreMessage:'الرسالة ديالك...', envoyer:'صيفط الرسالة', merciContact:'شكرا! الرسالة ديالك تصيفطات.', footer:'© 2026 Marrakech Luxury Car', aucuneRes:'ماكاين حتى حجز دابا.', marque:'الماركة', modele:'الموديل', prix:'الثمن في اليوم', description:'الوصف', ajouterBtn:'زيد السيارة ✅', total:'المجموع', jours:'أيام', totalLabel:'الثمن الإجمالي:', afficherAjouter:'+ زيد سيارة', masquer:'خبي' }
}

function App() {
  const [search, setSearch] = useState('')
  const [voitures, setVoitures] = useState(voituresInit)
  const [selectedCar, setSelectedCar] = useState('')
  const [nom, setNom] = useState('')
  const [telephone, setTelephone] = useState('')
  const [dateDebut, setDateDebut] = useState('')
  const [dateFin, setDateFin] = useState('')
  const [messageRes, setMessageRes] = useState('')
  const [messageContact, setMessageContact] = useState('')
  const [lang, setLang] = useState('fr')
  const [dark, setDark] = useState(true)
  const [reservations, setReservations] = useState([])
  const [showAjouter, setShowAjouter] = useState(false)
  const [newMarque, setNewMarque] = useState('')
  const [newModele, setNewModele] = useState('')
  const [newPrix, setNewPrix] = useState('')
  const [newAnnee, setNewAnnee] = useState('2024')
  const [newDesc, setNewDesc] = useState('')
  const [contactNom, setContactNom] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMsg, setContactMsg] = useState('')
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [adminToken, setAdminToken] = useState(null)
  const [serverRes, setServerRes] = useState([])

  useEffect(()=>{
    try { const saved = localStorage.getItem('mes_reservations'); if(saved) setReservations(JSON.parse(saved)) }
    catch { localStorage.removeItem('mes_reservations') }
  },[])

  // Admin: connexion, déconnexion et chargement des réservations du serveur
  const connexionAdmin = async () => {
    const pw = window.prompt('Mot de passe admin')
    if(!pw) return
    try {
      const rep = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pw }),
      })
      if(rep.status===429){ alert('Trop de tentatives. Réessayez dans 15 minutes.'); return }
      if(!rep.ok){ alert('Mot de passe incorrect'); return }
      setAdminToken(pw)
    } catch { alert('Serveur indisponible') }
  }
  const deconnexionAdmin = () => { setAdminToken(null); setServerRes([]) }

  useEffect(()=>{
    if(!adminToken) return
    fetch(`${API_URL}/api/reservations`, { headers: { 'X-Admin-Token': adminToken } })
      .then(r => r.ok ? r.json() : Promise.reject(new Error('auth')))
      .then(data => setServerRes(data.map(x => ({
        id: x.id, voiture: x.carName, nom: x.customerName, telephone: x.phone,
        dateDebut: x.startDate, dateFin: x.endDate, jours: x.days, total: x.total,
        dateCreation: x.createdAt ? new Date(x.createdAt).toLocaleString() : '',
      }))))
      .catch(() => { setServerRes([]); setAdminToken(null) })
  }, [adminToken, reservations])

  const t = textes[lang]
  const isRTL = lang === 'ar'
  const bg = dark ? 'radial-gradient(ellipse at top, #1c1c1c 0%, #0a0a0a 65%)' : 'linear-gradient(180deg, #ffffff 0%, #eeeeee 100%)'
  const cardBg = dark ? '#161616' : '#ffffff'
  const textColor = dark ? 'white' : 'black'
  const subColor = dark ? '#aaa' : '#666'
  const sectionBg = dark ? '#101010' : '#e4e4e4'

  const filtered = voitures.filter(v => (v.marque + ' ' + v.modele).toLowerCase().includes(search.toLowerCase()))
  const supprimer = (id) => { if(confirm('Supprimer ?')) setVoitures(voitures.filter(v => v.id !== id)) }
  const reserver = (nomV) => { setSelectedCar(nomV); document.getElementById('reserver').scrollIntoView({behavior:'smooth'}) }

  // حساب عدد الأيام و الثمن
  const voitureChoisie = voitures.find(v => (v.marque+' '+v.modele) === selectedCar)
  let nbJours = 0, totalPrix = 0
  if(dateDebut && dateFin && voitureChoisie){
    const d1 = new Date(dateDebut); const d2 = new Date(dateFin)
    nbJours = Math.ceil((d2 - d1) / (1000*60*60*24)) + 1
    if(nbJours > 0) totalPrix = nbJours * voitureChoisie.prix
    else { nbJours = 0; totalPrix = 0 }
  } else if(dateDebut && voitureChoisie){ nbJours = 1; totalPrix = voitureChoisie.prix }

  // نحول رقم الهاتف لصيغة واتساب الدولية (212...)
  const normaliserTel = (tel) => {
    const chiffres = (tel || '').replace(/\D/g, '')
    if (chiffres.startsWith('00')) return chiffres.slice(2)
    if (chiffres.startsWith('0')) return '212' + chiffres.slice(1)
    return chiffres
  }

  const handleReserver = async (e) => {
    e.preventDefault()
    if(!nom || !telephone || !selectedCar || !dateDebut){ alert('Remplir tous les champs'); return }
    if(dateFin && dateFin < dateDebut){ alert('La date de fin doit être après la date de début'); return }
    const nouvelle = { id: Date.now(), voiture: selectedCar, nom, telephone, dateDebut, dateFin, jours: nbJours, total: totalPrix, dateCreation: new Date().toLocaleString() }
    const updated = [nouvelle, ...reservations]
    setReservations(updated)
    localStorage.setItem('mes_reservations', JSON.stringify(updated))

    let serveurOk = false
    try {
      const rep = await fetch(`${API_URL}/api/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carName: selectedCar, customerName: nom, phone: telephone, startDate: dateDebut, endDate: dateFin || dateDebut, total: totalPrix }),
      })
      serveurOk = rep.ok
    } catch { serveurOk = false }

    setMessageRes(serveurOk
      ? `✅ Réservation enregistrée ! Total: ${totalPrix} MAD`
      : `⚠️ Réservation sauvegardée sur cet appareil seulement (serveur indisponible). Total: ${totalPrix} MAD`)
    const msg = `Bonjour Marrakech Luxury Car! Je veux réserver:\n🚗 Voiture: ${selectedCar}\n👤 Nom: ${nom}\n📞 Tel: ${telephone}\n📅 Du: ${dateDebut} au ${dateFin}\n📆 Durée: ${nbJours} jours\n💰 Total: ${totalPrix} MAD`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank')
    setNom(''); setTelephone(''); setDateDebut(''); setDateFin('')
  }

  const handleAjouter = (e) => {
    e.preventDefault()
    if(!newMarque || !newModele || !newPrix){ alert('Remplir Marque, Modèle, Prix'); return }
    const nouvelleVoiture = { id: Date.now(), marque: newMarque, modele: newModele, prix: parseInt(newPrix), annee: parseInt(newAnnee), image: '/assets/lamborghini.jpeg', description: newDesc || 'Nouvelle voiture' }
    setVoitures([nouvelleVoiture, ...voitures])
    setNewMarque(''); setNewModele(''); setNewPrix(''); setNewDesc('')
    setShowAjouter(false)
    alert('Voiture ajoutée ✅')
  }

  const supprimerRes = (id) => { const u = reservations.filter(r=>r.id!==id); setReservations(u); localStorage.setItem('mes_reservations', JSON.stringify(u)) }
  const handleContact = async (e) => {
    e.preventDefault()
    setEnvoiEnCours(true)
    try {
      const rep = await fetch(`${API_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: contactNom, email: contactEmail, message: contactMsg }),
      })
      if(!rep.ok) throw new Error('bad status')
      setMessageContact(t.merciContact)
      setContactNom(''); setContactEmail(''); setContactMsg('')
    } catch {
      alert('Message non envoyé. Réessayez ou contactez-nous sur WhatsApp.')
    } finally {
      setEnvoiEnCours(false)
    }
  }

  return (
    <div style={{background:bg, minHeight:'100vh', color:textColor, direction: isRTL ? 'rtl' : 'ltr'}}>
      <nav className="navbar navbar-dark py-3 sticky-top" style={{background:'#000', borderBottom:'2px solid #facc15'}}>
        <div className="container d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span className="fw-bold fs-5">MARRAKECH <span style={{color:'#facc15'}}>LUXURY</span> Car</span>
          <div className="d-flex gap-2 align-items-center flex-wrap">
            <a href="#voitures" className="text-white text-decoration-none">{t.voitures}</a>
            <a href="#reserver" className="text-white text-decoration-none">{t.reserver}</a>
            <a href="#mes-reservations" className="text-white text-decoration-none">📋 {t.mesRes} ({reservations.length})</a>
            <a href="#apropos" className="text-white text-decoration-none">{t.apropos}</a>
            <a href="#contact" className="text-white text-decoration-none">{t.contact}</a>
            <button onClick={adminToken ? deconnexionAdmin : connexionAdmin} className="btn btn-sm btn-outline-warning">{adminToken ? '🔓 Admin' : '🔐 Admin'}</button>
            <select value={lang} onChange={(e)=>setLang(e.target.value)} className="form-select form-select-sm" style={{width:'90px'}}><option value="fr">🇫🇷 FR</option><option value="ar">🇲🇦 AR</option><option value="en">🇬🇧 EN</option></select>
            <button onClick={()=>setDark(!dark)} className="btn btn-sm fw-bold" style={{background:'#facc15', color:'black'}}>{dark ? '☀️ Light' : '🌙 Dark'}</button>
          </div>
        </div>
      </nav>

      <div className="position-relative text-center d-flex align-items-center justify-content-center" style={{height:'420px', background:'#111', overflow:'hidden'}}>
        <img src="/assets/lamborghini.jpeg" style={{width:'100%', height:'100%', objectFit:'cover', opacity:0.5}} alt="hero" />
        <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(10,10,10,0.95) 100%)'}} />
        <div className="position-absolute w-100 text-white">
          <h1 className="fw-bold display-5" style={{textShadow:'2px 2px 10px black'}}>{t.heroTitle} <span style={{color:'#facc15'}}>Supercar</span></h1>
          <p>{t.heroSub}</p>
          <a href="#voitures" className="btn fw-bold me-2" style={{background:'#facc15', color:'black'}}>{t.voir}</a>
          <a href="#reserver" className="btn btn-outline-light fw-bold">{t.reserverNow}</a>
        </div>
      </div>

      <div className="container py-5" id="voitures">
        <h2 className="text-center fw-bold">{t.nosVoitures} <span className="badge" style={{background:'#facc15', color:'black'}}>{voitures.length}</span></h2>
        <p className="text-center" style={{color:subColor}}>{t.choisir}</p>
        <div className="d-flex justify-content-center mb-4">
          <input value={search} onChange={(e)=>setSearch(e.target.value)} className="form-control me-2" style={{maxWidth:'400px'}} placeholder={t.chercher} />
          <button className="btn fw-bold" style={{background:'#facc15', color:'black'}}>{t.recherche}</button>
        </div>

        {adminToken && (
          <div className="text-center mb-4">
            <button onClick={()=>setShowAjouter(!showAjouter)} className="btn fw-bold" style={{background:'#facc15', color:'black'}}>{showAjouter ? t.masquer : t.afficherAjouter}</button>
          </div>
        )}

        {adminToken && showAjouter && (
          <form onSubmit={handleAjouter} className="p-4 rounded mb-4 mx-auto" style={{background:cardBg, maxWidth:'700px', border:'2px solid #facc15'}}>
            <h5 className="text-center mb-3">➕ {t.ajouter}</h5>
            <div className="row">
              <div className="col-md-6"><label>{t.marque} *</label><input className="form-control mb-2" value={newMarque} onChange={(e)=>setNewMarque(e.target.value)} placeholder="Ex: Ferrari" /></div>
              <div className="col-md-6"><label>{t.modele} *</label><input className="form-control mb-2" value={newModele} onChange={(e)=>setNewModele(e.target.value)} placeholder="Ex: 488 GTB" /></div>
              <div className="col-md-6"><label>{t.prix} *</label><input type="number" className="form-control mb-2" value={newPrix} onChange={(e)=>setNewPrix(e.target.value)} placeholder="Ex: 3500" /></div>
              <div className="col-md-6"><label>{t.annee}</label><input type="number" className="form-control mb-2" value={newAnnee} onChange={(e)=>setNewAnnee(e.target.value)} /></div>
              <div className="col-12"><label>{t.description}</label><input className="form-control mb-3" value={newDesc} onChange={(e)=>setNewDesc(e.target.value)} placeholder="Ex: V8, 670ch" /></div>
            </div>
            <button className="btn w-100 fw-bold" style={{background:'#25D366', color:'white'}}>{t.ajouterBtn}</button>
          </form>
        )}

        <div className="row g-4">
          {filtered.map(v => (
            <div className="col-md-4" key={v.id}>
              <div className="card car-card h-100 border-0 overflow-hidden" style={{background:cardBg, color:textColor, borderRadius:'18px', border:'1px solid '+(dark ? '#222' : '#ddd')}}>
                <img src={v.image} style={{height:'220px', objectFit:'cover', width:'100%'}} alt={v.marque} />
                <div className="card-body">
                  <h5 className="fw-bold">{v.marque} {v.modele}</h5>
                  <p className="fw-bold fs-5 mb-1" style={{color:'#facc15'}}>{v.prix} {t.jour}</p>
                  <p style={{color:subColor, fontSize:'13px'}}>{t.annee}: {v.annee} • {v.description}</p>
                  <div className="d-flex gap-2 mt-3">
                    <button onClick={()=>reserver(v.marque+' '+v.modele)} className="btn btn-success flex-fill fw-bold">{t.reserver}</button>
                    {adminToken && <button onClick={()=>supprimer(v.id)} className="btn btn-danger">{t.supprimer}</button>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="py-5" id="reserver" style={{background:sectionBg, borderTop:'2px solid #facc15', borderBottom:'2px solid #facc15'}}>
        <div className="container">
          <h2 className="text-center fw-bold mb-1">📅 <span style={{color:'#facc15'}}>{t.reserverTitre}</span></h2>
          <p className="text-center" style={{color:subColor}}>{t.reserverSub}</p>
          <div className="row justify-content-center mt-4"><div className="col-md-7">
            <form onSubmit={handleReserver} className="p-4 rounded" style={{background:cardBg}}>
              <label className="mb-1">{t.choisirVoiture}</label>
              <select className="form-control mb-3" value={selectedCar} onChange={(e)=>setSelectedCar(e.target.value)}>
                <option value="">{t.choisirOpt}</option>
                {voitures.map(v=><option key={v.id} value={v.marque+' '+v.modele}>{v.marque} {v.modele} - {v.prix} MAD</option>)}
              </select>
              <div className="row">
                <div className="col-md-6"><label>{t.nom}</label><input className="form-control mb-3" value={nom} onChange={(e)=>setNom(e.target.value)} /></div>
                <div className="col-md-6"><label>{t.tel}</label><input className="form-control mb-3" value={telephone} onChange={(e)=>setTelephone(e.target.value)} placeholder="06 00 00 00 00" /></div>
              </div>
              <div className="row">
                <div className="col-md-6"><label>{t.dateDebut}</label><input type="date" className="form-control mb-3" value={dateDebut} onChange={(e)=>setDateDebut(e.target.value)} /></div>
                <div className="col-md-6"><label>{t.dateFin}</label><input type="date" className="form-control mb-3" value={dateFin} onChange={(e)=>setDateFin(e.target.value)} /></div>
              </div>
              {totalPrix > 0 && (
                <div className="alert alert-warning text-center fw-bold">
                  📆 {nbJours} {t.jours} × {voitureChoisie.prix} MAD = <span style={{fontSize:'18px'}}>{totalPrix} MAD</span><br/>
                  <small>{t.totalLabel} {totalPrix} MAD</small>
                </div>
              )}
              <button className="btn w-100 fw-bold py-2" style={{background:'#25D366', color:'white'}}>{t.confirmer}</button>
              {messageRes && <div className="alert alert-success mt-3">{messageRes}</div>}
            </form>
          </div></div>
        </div>
      </div>

      <div className="container py-5" id="mes-reservations">
        <h2 className="text-center fw-bold mb-4">📋 {t.mesRes} <span className="badge bg-success">{(adminToken ? serverRes : reservations).length}</span></h2>
        {(adminToken ? serverRes : reservations).length===0 ? <p className="text-center" style={{color:subColor}}>{t.aucuneRes}</p> : (
          <div className="row g-3">
            {(adminToken ? serverRes : reservations).map(r=>(
              <div className="col-md-6" key={r.id}>
                <div className="p-3 rounded" style={{background:cardBg, border:'1px solid #facc15'}}>
                  <h5 style={{color:'#facc15'}}>{r.voiture}</h5>
                  <p className="mb-1">👤 {r.nom} - 📞 {r.telephone}</p>
                  <p className="mb-1">📅 {r.dateDebut} → {r.dateFin} ({r.jours} {t.jours})</p>
                  <p className="mb-1 fw-bold">💰 Total: {r.total} MAD</p>
                  <small style={{color:subColor}}>{r.dateCreation}</small>
                  <div className="mt-2"><a href={`https://wa.me/${normaliserTel(r.telephone)}`} target="_blank" className="btn btn-success btn-sm me-2">WhatsApp Client</a>{!adminToken && <button onClick={()=>supprimerRes(r.id)} className="btn btn-danger btn-sm">Supprimer</button>}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="container py-5" id="apropos">
        <div className="row align-items-center">
          <div className="col-md-6"><img src="/assets/rollsroys.cullinan.jpeg" className="w-100 rounded" style={{height:'320px', objectFit:'cover'}} alt="apropos" /></div>
          <div className="col-md-6">
            <h2 className="fw-bold">{t.aproposTitre} <span style={{color:'#facc15'}}>Luxury</span></h2>
            <p style={{color:subColor, lineHeight:'1.8'}}>{t.aproposText}</p>
            <p style={{color:subColor}}>✅ +12 voitures de luxe<br/>✅ +500 clients satisfaits<br/>✅ Livraison partout à Marrakech<br/>✅ Prix sans frais cachés</p>
          </div>
        </div>
      </div>

      <div className="py-5" id="contact" style={{background:sectionBg}}>
        <div className="container">
          <h2 className="text-center fw-bold mb-4">{t.contactTitre}</h2>
          <div className="row">
            <div className="col-md-5">
              <h5>📍 {t.adresse}</h5><p style={{color:subColor}}>{t.adresseVal}</p>
              <h5>📞 {t.telephone}</h5><p style={{color:subColor}}>+212 714747009</p>
              <h5>📧 Email</h5><p style={{color:subColor}}>contact@marrakechluxury.ma</p>
              <h5>⏰ {t.horaires}</h5><p style={{color:subColor}}>{t.horairesVal}</p>
            </div>
            <div className="col-md-7">
              <form onSubmit={handleContact} className="p-4 rounded" style={{background:cardBg}}>
                <input className="form-control mb-3" placeholder={t.votreNom} value={contactNom} onChange={(e)=>setContactNom(e.target.value)} required />
                <input className="form-control mb-3" placeholder={t.votreEmail} type="email" value={contactEmail} onChange={(e)=>setContactEmail(e.target.value)} required />
                <textarea className="form-control mb-3" rows="4" placeholder={t.votreMessage} value={contactMsg} onChange={(e)=>setContactMsg(e.target.value)} required></textarea>
                <button disabled={envoiEnCours} className="btn w-100 fw-bold" style={{background:'#facc15', color:'black'}}>{t.envoyer}</button>
                {messageContact && <div className="alert alert-success mt-3">{messageContact}</div>}
              </form>
            </div>
          </div>
        </div>
      </div>
      <footer className="text-center py-3" style={{background:'#000', color:'#888'}}>{t.footer}</footer>
    </div>
  )
}
export default App