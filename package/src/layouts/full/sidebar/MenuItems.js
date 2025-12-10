import {
  IconAperture,
  IconCopy,
  IconLayoutDashboard,
  IconTypography,
} from '@tabler/icons-react';

import { uniqueId } from 'lodash';

const Menuitems = [
  {
    navlabel: true,
    subheader: 'Inicio',
  },

  {
    id: uniqueId(),
    title: 'Cultivo',
    icon: IconLayoutDashboard,
    children: [
      {
        id: uniqueId(),
        title: 'Monitoreo de Cultivos',
        icon: IconLayoutDashboard,
        href: '/dashboard',
      },
      {
        id: uniqueId(),
        title: 'Zona de Cultivos',
        icon: IconTypography,
        href: '/zonaCultivo',
      },
      {
        id: uniqueId(),
        title: 'Mapa de Cultivos',
        icon: IconTypography,
        href: '/mapaCultivo',
      },
      {
        id: uniqueId(),
        title: 'Actividades',
        icon: IconCopy,
        href: '/calendario',
      },
    ],
  },

  {
    id: uniqueId(),
    title: 'Curado',
    icon: IconAperture,
    children: [
      {
        id: uniqueId(),
        title: 'Monitoreo',
        icon: IconAperture,
        href: '/curado/monitoreo',
      },
      {
        id: uniqueId(),
        title: 'Casa de Tabaco',
        icon: IconAperture,
        href: '/curado/casa-tabaco',
      },
      {
        id: uniqueId(),
        title: 'Acciones Automáticas',
        icon: IconAperture,
        href: '/curado/acciones',
      },
      {
        id: uniqueId(),
        title: 'Control Diario',
        icon: IconAperture,
        href: '/curado/control-diario',
      },
    ],
  },
  {
    id: uniqueId(),
    title: 'Fermentación',
    icon: IconAperture,
    href: '/fermentacion',
  },
  {
    id: uniqueId(),
    title: 'Selección y Clasificación',
    icon: IconAperture,
    href: '/seleccion-clasificacion',
  },
  {
    id: uniqueId(),
    title: 'Torcido',
    icon: IconAperture,
    href: '/torcido',
  },
  {
    id: uniqueId(),
    title: 'Almacenamiento',
    icon: IconAperture,
    href: '/almacenamiento',
  },

  


  {
    navlabel: true,
    subheader: 'Historial',
  },
  {
    id: uniqueId(),
    title: 'Tabla Mensual',
    icon: IconCopy,
    href: '/tabla',
  },
  {
    id: uniqueId(),
    title: 'Gráficos de Tendencias',
    icon: IconCopy,
    href: '/graficos',
  },
  {
    navlabel: true,
    subheader: 'Configuración',
  },
  /*{
    id: uniqueId(),
    title: 'Sensores',
    icon: IconAperture,
    href: '/sensores',
  },*/

  {
    id: uniqueId(),
    title: 'Alertas',
    icon: IconAperture,
    href: '/sample-page',
  },
  {
    id: uniqueId(),
    title: 'Usuario',
    icon: IconAperture,
    href: '/ui/typography',
  },


];

export default Menuitems;
