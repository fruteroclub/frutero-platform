export const es = {
  brand: "Frutero Club",
  description: "Noticias prácticas para builders en Latinoamérica, y lo que construye la gente de Frutero Club.",
  newsroom: "Redacción Frutero Club",
  nav: { label: "Secciones", home: "Inicio", skip: "Ir al contenido" },
  footer: { label: "Pie de página", about: "Acerca de", privacy: "Privacidad" },
  topics: { club: "El club", tools: "Herramientas", money: "Dinero y mercado", calls: "Convocatorias", members: "Miembros" },
  issue: { more: "También en esta edición", title: (date: string) => `Edición del ${date}` },
  article: { takeaway: "Para ti", source: "Fuente", next: "Sigue leyendo" },
  invite: { title: "Regístrate como builder", text: "Cuéntanos qué construyes. Te respondemos por correo y te avisamos cuando abra el directorio. Si el botón no abre tu correo, escribe a hola@frutero.club.", action: "Regístrate por correo" },
  register: {
    subject: "Quiero registrarme como builder",
    body: ["Hola, quiero registrarme como builder.", "", "Mi nombre:", "Mi proyecto y para quién es:", "Dónde lo pueden ver (enlace):", "País:", "", "Leí el aviso de privacidad: https://fruteroclub.com/privacidad"],
  },
  notFound: { title: "Esta página no existe", text: "Puede que la dirección esté mal escrita o que la página todavía no esté lista.", action: "Ir al inicio" },
};
