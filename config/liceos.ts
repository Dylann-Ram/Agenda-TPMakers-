export interface Liceo {
  dominio: string;
  nombre: string;
  nombreCorto: string;
  logo: string;
  agendaUrl: string | null;
}

export const LICEOS: Liceo[] = [
  {
    dominio: "liceoaer.cl",
    nombre: "Liceo Industrial Bicentenario de San Miguel Agustín Edwards Ross",
    nombreCorto: "Liceo Agustín Edwards Ross",
    logo: "/logos/liceoaer.png",
    agendaUrl: "https://calendar.google.com/calendar/u/0/appointments/AcZssZ3fz58LsYzyMULskRJjWHjOjlV7PPCbbfAbpsw=",
  },
  {
    dominio: "liceobdl.cl",
    nombre: "Liceo Industrial Bicentenario Benjamín Dávila Larraín",
    nombreCorto: "Liceo Benjamín Dávila Larraín",
    logo: "/logos/liceobdl.png",
    agendaUrl: "https://calendar.google.com/calendar/u/0/appointments/AcZssZ1JQj5Z4eWMVbi89d2yCwwPhkoflcidl3G8ExI=",
  },
  {
    dominio: "liceorbl.cl",
    nombre: "Liceo Bicentenario Industrial de Electrotecnia Ramón Barros Luco",
    nombreCorto: "Liceo Ramón Barros Luco",
    logo: "/logos/liceorbl.png",
    agendaUrl: "https://calendar.google.com/calendar/u/0/appointments/AcZssZ29fnmjqNaL9YY8ohjjsbtyJhx2PErrlXeRSIU=",
  },
  {
    dominio: "liceoepl.cl",
    nombre: "Liceo Industrial Ernesto Pinto Lagarrigue",
    nombreCorto: "Liceo Ernesto Pinto Lagarrigue",
    logo: "/logos/liceoepl.png",
    agendaUrl: null,
  },
  {
    dominio: "liceovpr.cl",
    nombre: "Liceo Bicentenario Industrial Vicente Pérez Rosales",
    nombreCorto: "Liceo Vicente Pérez Rosales",
    logo: "/logos/liceovpr.png",
    agendaUrl: null,
  },
  {
    dominio: "liceodmp.cl",
    nombre: "Liceo Bicentenario Industrial Domingo Matte Pérez",
    nombreCorto: "Liceo Domingo Matte Pérez",
    logo: "/logos/liceodmp.png",
    agendaUrl: null,
  },
  {
    dominio: "liceohvl.cl",
    nombre: "Liceo Bicentenario Industrial Hernán Valenzuela Leyton",
    nombreCorto: "Liceo Hernán Valenzuela Leyton",
    logo: "/logos/liceohvl.png",
    agendaUrl: null,
  },
];