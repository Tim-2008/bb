
import { Category, Formula } from './types';

export const PHYSICS_FORMULAS: Formula[] = [
  {
    id: 'speed',
    name: '速度公式',
    formula: 'v = s / t',
    category: Category.MECHANICS,
    description: '表示物体运动快慢的物理量。',
    variables: [
      { symbol: 'v', meaning: '速度', unit: 'm/s (或 km/h)' },
      { symbol: 's', meaning: '路程', unit: 'm (或 km)' },
      { symbol: 't', meaning: '时间', unit: 's (或 h)' }
    ],
    important: true
  },
  {
    id: 'density',
    name: '密度公式',
    formula: 'ρ = m / V',
    category: Category.MECHANICS,
    description: '单位体积某种物质的质量。',
    variables: [
      { symbol: 'ρ', meaning: '密度', unit: 'kg/m³ (或 g/cm³)' },
      { symbol: 'm', meaning: '质量', unit: 'kg (或 g)' },
      { symbol: 'V', meaning: '体积', unit: 'm³ (或 cm³)' }
    ],
    important: true
  },
  {
    id: 'gravity',
    name: '重力公式',
    formula: 'G = mg',
    category: Category.MECHANICS,
    description: '由于地球吸引而使物体受到的力。',
    variables: [
      { symbol: 'G', meaning: '重力', unit: 'N' },
      { symbol: 'm', meaning: '质量', unit: 'kg' },
      { symbol: 'g', meaning: '重力加速度', unit: '9.8N/kg' }
    ],
    important: true
  },
  {
    id: 'pressure',
    name: '压强公式',
    formula: 'p = F / S',
    category: Category.MECHANICS,
    description: '垂直作用在物体表面上的力。',
    variables: [
      { symbol: 'p', meaning: '压强', unit: 'Pa (N/m²)' },
      { symbol: 'F', meaning: '压力', unit: 'N' },
      { symbol: 'S', meaning: '受力面积', unit: 'm²' }
    ]
  },
  {
    id: 'ohm-law',
    name: '欧姆定律',
    formula: 'I = U / R',
    category: Category.ELECTRICITY,
    description: '一段电路中的电流跟这段电路两端的电压成正比，跟这段电路的电阻成反比。',
    variables: [
      { symbol: 'I', meaning: '电流', unit: 'A' },
      { symbol: 'U', meaning: '电压', unit: 'V' },
      { symbol: 'R', meaning: '电阻', unit: 'Ω' }
    ],
    important: true
  },
  {
    id: 'electric-power',
    name: '电功率公式',
    formula: 'P = UI',
    category: Category.ELECTRICITY,
    description: '电流在单位时间内所做的功。',
    variables: [
      { symbol: 'P', meaning: '电功率', unit: 'W' },
      { symbol: 'U', meaning: '电压', unit: 'V' },
      { symbol: 'I', meaning: '电流', unit: 'A' }
    ]
  },
  {
    id: 'specific-heat',
    name: '热量公式',
    formula: 'Q = cmΔt',
    category: Category.THERMODYNAMICS,
    description: '物体吸收或放出热量的计算。',
    variables: [
      { symbol: 'Q', meaning: '热量', unit: 'J' },
      { symbol: 'c', meaning: '比热容', unit: 'J/(kg·℃)' },
      { symbol: 'm', meaning: '质量', unit: 'kg' },
      { symbol: 'Δt', meaning: '温度变化量', unit: '℃' }
    ]
  }
];

export const CATEGORIES = Object.values(Category);
