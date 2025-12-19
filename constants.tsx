
import { ClothingItem } from './types';

export const COLOR_PALETTE = [
  { name: 'Preto', hex: '#1a1a1a', label: 'Black' },
  { name: 'Vermelho', hex: '#b91c1c', label: 'Red' },
  { name: 'Azul', hex: '#1e3a8a', label: 'Blue' },
  { name: 'Nude', hex: '#e5c2a7', label: 'Skin' },
];

export const CLOTHING_CATALOG: ClothingItem[] = [
  {
    id: 'set-fio-dental-1',
    name: 'Conjunto Fio Dental Lux',
    type: 'set',
    color: 'preto',
    material: 'renda e microfibra',
    description: 'Conjunto sensual com calcinha fio dental e sutiã de renda trabalhada.',
    previewUrl: 'https://images.unsplash.com/photo-1570535352693-e96287754388?auto=format&fit=crop&q=60&w=200&h=200'
  },
  {
    id: 'set-fio-dental-2',
    name: 'Linha Carioca Rubi',
    type: 'set',
    color: 'vermelho',
    material: 'tule e cetim',
    description: 'Design cavado com fio dental duplo, ideal para um caimento invisível e sensual.',
    previewUrl: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=60&w=200&h=200'
  },
  {
    id: 'panty-fio-dental-3',
    name: 'Calcinha Fio Dental Silk',
    type: 'panty',
    color: 'nude',
    material: 'seda premium',
    description: 'O clássico fio dental brasileiro em seda pura para conforto e estilo.',
    previewUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=60&w=200&h=200'
  },
  {
    id: 'set-lace-black',
    name: 'Conjunto Renda Noir',
    type: 'set',
    color: 'preto',
    material: 'renda francesa',
    description: 'Corte tradicional sofisticado com detalhes em renda.',
    previewUrl: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=60&w=200&h=200'
  },
  {
    id: 'bra-luxury',
    name: 'Sutiã Bralette Chic',
    type: 'bra',
    color: 'azul',
    material: 'renda e cetim',
    description: 'Peça versátil que une conforto e sensualidade.',
    previewUrl: 'https://images.unsplash.com/photo-1516575150278-771892843324?auto=format&fit=crop&q=60&w=200&h=200'
  },
  {
    id: 'panty-classic',
    name: 'Brief Confort Plus',
    type: 'panty',
    color: 'preto',
    material: 'algodão e renda',
    description: 'Corte clássico para o máximo conforto.',
    previewUrl: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=60&w=200&h=200'
  }
];

export const INITIAL_MANNEQUIN_PROMPT = "Uma manequim 3D estilizada de porcelana cinza fosca, corpo feminino genérico e elegante, pose de modelo de alta costura, fundo de estúdio minimalista em tons neutros. Visual de estátua, sem feições faciais, sem cabelo. Focado em design de moda. 0 impacto, sem nudez, censura artística/tarjas se necessário para manter a estética de manequim.";
