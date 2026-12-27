'use strict';
/* configuración de la página de integrales: usa el mismo motor que el curso completo */
const CURSO = {
  titulo: 'Integrales complejas', clave: 'integrales-complejas', unidad: 'Lección', extraT: 'Herramientas',
  partes: [['Integrar por un camino', 'Qué se suma, cómo se escribe el camino y los dos métodos para calcular'], ['Los teoremas de Cauchy', 'Cuándo da cero, cuándo se puede deformar la curva y cómo evaluar sin integrar'], ['Residuos', 'Un solo número por cada punto malo, y la integral sale sumando'], ['Integrales reales', 'Las que con cálculo normal cuestan horas y aquí se hacen contando polos'], ['Estrategia', 'Elegir bien el método y no perder puntos por descuidos']],
  extras: [['resolver', 'Resolvedor'], ['banco', 'Banco de ejercicios'], ['formulas', 'Formulario'], ['examen', 'Examen'], ['erratas', 'Erratas del PDF']],
  inicio: m => inicioInt(m),
  rutas: { resolver: () => { verTexto(RESOLVER.h, RESOLVER.labs); if (MEM.abre) { const k = MEM.abre; delete MEM.abre; setTimeout(() => { const e = document.getElementById(k); e && e.scrollIntoView(); }, 60); } }, banco: () => verBanco() }
};
