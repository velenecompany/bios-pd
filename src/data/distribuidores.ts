export type Tipo =
  | 'Tienda naturista'
  | 'Homeopática'
  | 'Eco Market'
  | 'Supermercado'
  | 'Gourmet'
  | 'Fitness'
  | 'Clínica / Spa'
  | 'Cadena'

export interface Ubicacion {
  nombre: string
  tipo: Tipo
  estado: 'Jalisco' | 'Michoacán' | 'Nayarit' | 'Sonora'
  direccion?: string
  zona?: string
  ciudad?: string
  telefono?: string
  web?: string
  nota?: string
}

export const ESTADOS = ['Jalisco', 'Michoacán', 'Nayarit', 'Sonora'] as const

export const ubicaciones: Ubicacion[] = [
  // ───── JALISCO · Ultra Soya ─────
  { nombre: 'Ultra Soya · Centro Guadalajara', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Guadalajara', direccion: 'Gonzáles Ortega #109', zona: 'Zona centro', telefono: '33-3613-7179' },
  { nombre: 'Ultra Soya · López Cotilla', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'López Cotilla #428', zona: 'Zona centro', telefono: '33-3613-6996' },
  { nombre: 'Ultra Soya · San Onofre', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Hda. Santiago #2260-A', zona: 'Col. San Onofre', telefono: '33-3609-9566' },
  { nombre: 'Ultra Soya · Arboledas', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Plaza Fiesta Arboledas, local 20 zona G', telefono: '33-3162-0707' },
  { nombre: 'Ultra Soya · Santa Tere', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Manuel Acuña #1520-A', zona: 'Col. Villaseñor', telefono: '33-3825-7468' },
  { nombre: 'Ultra Soya · Gran Plaza', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Av. Vallarta #3959, local 11-P', zona: 'Col. Don Bosco', telefono: '33-3621-0725' },
  { nombre: 'Ultra Soya · Plaza del Sol', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Plaza del Sol, local 3AB', telefono: '33-3121-7633' },

  // ───── JALISCO · Tiendas naturistas ─────
  { nombre: 'Alidan', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'José Ma. Vigil 1701', zona: 'Col. Ladrón de Guevara' },
  { nombre: 'Vida y Salud', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Av. Sta. Margarita 935-3', zona: 'Col. Santa Margarita' },
  { nombre: 'Mi Salud', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Calz. Constituyentes 137, local 23', zona: 'Mercado Constitución' },
  { nombre: 'Demograss', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Av. Ávila Camacho 2190' },
  { nombre: 'Tepeyac', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Zapopan', direccion: 'Av. Patria 1150', zona: 'Plaza Tepeyac' },
  { nombre: 'Aloe', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Zapopan', direccion: 'Matamoros 226', zona: 'Centro de Zapopan' },
  { nombre: 'La Manzana', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Manuel Acuña 1516', zona: 'Santa Tere' },
  { nombre: 'La Naturista', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Av. Federalistas 2054-A', zona: 'Jardines del Valle' },
  { nombre: 'Punto Naturista', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Av. Valdepeñas 3142-B', zona: 'Francisco Villa' },
  { nombre: 'Botánica y Naturista 7 Bendiciones', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Esteban A. la Torre' },
  { nombre: 'Naturista y Nutrición', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Plaza San Isidro, local B11', zona: 'San José del Bajío', nota: 'Estado por confirmar' },
  { nombre: 'Mundo Natural Sukha', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Av. Río Blanco 51-5', zona: 'Plaza Sauce, por Cañadas' },
  { nombre: 'Naturista Mika', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Calle Acueducto 872', zona: 'Col. Santa Margarita' },
  { nombre: 'Petit Manche', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'Av. Paseo Royal Country 4555, local S3', zona: 'Gran Patio Patria' },
  { nombre: 'Sandy Naturista', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Guadalajara', direccion: 'Zaragoza #195', zona: 'Centro' },
  { nombre: 'Naturistas San Francisco', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Tesistán', direccion: 'Av. Federalistas Hidalgo #148' },
  { nombre: 'Cadena de Sabores', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Zapopan', direccion: 'Bruno Traven 4984', zona: 'Jardines Universidad' },
  { nombre: 'La Ortiga', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Guadalajara', direccion: 'Juan Manuel 563', zona: 'Col. Centro' },
  { nombre: 'Naturales Berenice', tipo: 'Tienda naturista', estado: 'Jalisco', direccion: 'San Felipe #455', zona: 'Col. Centro' },
  { nombre: "D'Almendra", tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Guadalajara', direccion: 'Av. Rubén Darío 494', zona: 'Providencia' },
  { nombre: 'Naturista El Arbolito', tipo: 'Tienda naturista', estado: 'Jalisco', ciudad: 'Tepatitlán', direccion: 'Lerdo de Tejada 143' },
  { nombre: 'Don José Gracián', tipo: 'Cadena', estado: 'Jalisco', nota: '11 sucursales: Centro, Fresno, Polanco, Naciones Unidas, Tonalá, Mercado del Mar, Santa Anita, Ángulo, Santa Tere, Tlajomulco y Camichines' },

  // ───── JALISCO · Homeopáticas ─────
  { nombre: 'Farmacia Homeopática Integrativa', tipo: 'Homeopática', estado: 'Jalisco', direccion: 'Av. Guadalupe 1558-J', zona: 'Plaza Chapalita' },
  { nombre: 'Homeopática Sagrado Corazón de Jesús', tipo: 'Homeopática', estado: 'Jalisco', direccion: 'Santa Esther 122' },
  { nombre: 'Homeopatía y Herbolaria', tipo: 'Homeopática', estado: 'Jalisco', ciudad: 'Tonalá', direccion: 'Gaviota 14-A', zona: 'Pinar de las Palomas' },

  // ───── JALISCO · Eco Market ─────
  { nombre: 'Bodega Orgánica · Paseos del Sol', tipo: 'Eco Market', estado: 'Jalisco', direccion: 'Enrique Ladrón de Guevara 3998', zona: 'Paseos del Sol' },
  { nombre: 'Bodega Orgánica · Abastos', tipo: 'Eco Market', estado: 'Jalisco', direccion: 'Av. Lázaro Cárdenas 2549', zona: 'Comercial Abastos' },
  { nombre: 'Verde y Orgánico', tipo: 'Eco Market', estado: 'Jalisco', direccion: 'Av. Netzahualcóyotl 410, local 3, Plaza Xotchil', zona: 'Ciudad del Sol' },
  { nombre: 'O-Mart Ecomarket', tipo: 'Eco Market', estado: 'Jalisco', direccion: 'Av. Terranova 495, local 10' },
  { nombre: 'El Mercadito de Mamá', tipo: 'Eco Market', estado: 'Jalisco', ciudad: 'Zapopan', direccion: 'Av. Acueducto 3925', zona: 'Colinas de San Javier' },
  { nombre: 'Flor de Sal', tipo: 'Eco Market', estado: 'Jalisco', direccion: 'Av. Valle de Atemajac 2139', zona: 'Comercial Abastos' },
  { nombre: 'Kukamonga', tipo: 'Cadena', estado: 'Jalisco', web: 'https://www.kukamonga.mx', nota: '18 sucursales' },

  // ───── JALISCO · Supermercados y gourmet ─────
  { nombre: 'Merkabastos', tipo: 'Supermercado', estado: 'Jalisco', ciudad: 'Zapopan', direccion: 'Av. Mariano Otero 13100', zona: 'Rinconada del Sol' },
  { nombre: 'De Todo Minisúper', tipo: 'Supermercado', estado: 'Jalisco', direccion: 'Av. Industria Textil 1942', zona: 'Parques del Centinela' },
  { nombre: 'Distribuidora de Alba Gourmet', tipo: 'Gourmet', estado: 'Jalisco', direccion: 'Angulo 1363', zona: 'Santa Tere', nota: 'Sucursal: Clemente Orozco 487, Santa Tere' },

  // ───── JALISCO · Fitness, clínicas y spa ─────
  { nombre: 'Gimnasio Olimpo', tipo: 'Fitness', estado: 'Jalisco', ciudad: 'Teuchitlán', zona: 'Centro' },
  { nombre: 'Orgasmic Superfoods', tipo: 'Fitness', estado: 'Jalisco', direccion: 'Eucalipto 2125', zona: 'Col. Del Freno', nota: 'Superalimentos y productos fitness' },
  { nombre: 'Nutrióloga Paola Orozco', tipo: 'Fitness', estado: 'Jalisco', zona: 'Col. Real del Bosque', nota: 'Nutrición deportiva' },
  { nombre: 'Juan Diego Camino de Salud', tipo: 'Clínica / Spa', estado: 'Jalisco', direccion: 'Reforma 811', zona: 'Centro' },
  { nombre: 'Big Tree Depósito Dental', tipo: 'Clínica / Spa', estado: 'Jalisco', direccion: 'Av. López Mateos Sur 4186-9' },
  { nombre: 'Gorety Clínica de Belleza', tipo: 'Clínica / Spa', estado: 'Jalisco', ciudad: 'Zapopan', direccion: 'Piscis 505', zona: 'Lomas Altas' },

  // ───── MICHOACÁN ─────
  { nombre: 'Centro Botánico La Ortiga', tipo: 'Tienda naturista', estado: 'Michoacán', ciudad: 'Morelia', direccion: 'Vasco de Quiroga 44', zona: 'Centro' },
  { nombre: 'Vida y Salud', tipo: 'Tienda naturista', estado: 'Michoacán', ciudad: 'Morelia', direccion: 'Manuel Muñiz 348', zona: 'Centro' },
  { nombre: 'La Michoacana Tienda Naturista', tipo: 'Tienda naturista', estado: 'Michoacán', ciudad: 'Morelia', direccion: 'Vicente Santa María 691-A', zona: 'Col. Ventura Puente' },

  // ───── NAYARIT ─────
  { nombre: 'Tienda Naturista Samaria', tipo: 'Tienda naturista', estado: 'Nayarit', ciudad: 'Tepic', direccion: 'Av. México Norte 176', zona: 'Centro' },
  { nombre: 'Tienda Naturista Salud y Esperanza', tipo: 'Tienda naturista', estado: 'Nayarit', ciudad: 'Tepic', direccion: 'Querétaro #58', zona: 'Centro' },
  { nombre: 'Tienda Naturista El Gallo', tipo: 'Tienda naturista', estado: 'Nayarit', ciudad: 'San Pancho', direccion: 'Av. Tercer Mundo 17' },
  { nombre: 'Tiendas Naturista La Corita', tipo: 'Tienda naturista', estado: 'Nayarit', direccion: 'Durango Nte. 176C', zona: 'Ejido del centro' },
  { nombre: 'Gimnasio y Suplementos DRG', tipo: 'Fitness', estado: 'Nayarit', ciudad: 'Las Varas', direccion: 'Calle México esquina Hidalgo' },

  // ───── SONORA ─────
  { nombre: 'Centro Botánico La Ortiga', tipo: 'Tienda naturista', estado: 'Sonora', ciudad: 'Hermosillo', direccion: 'Av. Monterrey 50', zona: 'Col. Centro' },
]
