import type { ComponentType } from 'react';
import { Portada, EmpresaRecibida, Diagnostico, CincoDecisiones } from './act1';
import { P2Mapa, P2Costo } from './act2';
import { P1Decision, P1Resultado, P2Seleccion, P3, P4Decision, P4Resultado, P5Decision, P5Resultado, Tablero } from './act2v';
import { EvolucionValor, IngresosResultados, Comercial, Operativa, Financiera } from './act3';
import { GanarVsValer, Balance, Cierre } from './act45';
import { A1, A2, A3, A4, A5, A6, A7, A8, A9 } from './annex';
import { QueEsOmega, Estrategia } from './intro';
import { MercadoJuega, Marketing4P, Precios, CuentaResultados, CashFlow, Interdependencia } from './areas';

export type Theme = 'light' | 'dark' | 'graphite' | 'paper2' | 'blue';
export interface Curtain { num: string; title: string; bg: string; fg: string; accent: string }
export interface SlideDef { id: string; name: string; theme: Theme; C: ComponentType; chapter?: boolean; annex?: boolean; act: string; curtain?: Curtain }

export const SLIDES: SlideDef[] = [
  { id: 'portada', name: 'Portada', theme: 'dark', C: Portada, chapter: true, act: 'Acto 1 · La compañía' },
  { id: 'que-es', name: 'Qué es OMEGA', theme: 'paper2', C: QueEsOmega, act: 'Acto 1 · La compañía' },
  { id: 'empresa', name: 'La empresa que recibimos', theme: 'light', C: EmpresaRecibida, act: 'Acto 1 · La compañía' },
  { id: 'diagnostico', name: 'Diagnóstico estratégico', theme: 'paper2', C: Diagnostico, act: 'Acto 1 · La compañía' },
  { id: 'estrategia', name: 'Tres niveles de estrategia', theme: 'graphite', C: Estrategia, act: 'Acto 1 · La compañía' },
  { id: 'decisiones', name: 'Cinco decisiones', theme: 'dark', C: CincoDecisiones, chapter: true, act: 'Acto 2 · Cinco períodos' },
  { id: 'p1-decision', name: 'P1 · Optimizar antes de expandir', theme: 'light', C: P1Decision, chapter: true, curtain: { num: '01', title: 'Optimizar antes de expandir', bg: '#0A0F1E', fg: '#F3F0E8', accent: '#F2602F' }, act: 'Acto 2 · Cinco períodos' },
  { id: 'p1-resultado', name: 'P1 · Resultados', theme: 'light', C: P1Resultado, act: 'Acto 2 · Cinco períodos' },
  { id: 'p2-seleccion', name: 'P2 · Por qué USA', theme: 'light', C: P2Seleccion, chapter: true, curtain: { num: '02', title: 'La expansión', bg: '#F2602F', fg: '#FFFFFF', accent: '#FFFFFF' }, act: 'Acto 2 · Cinco períodos' },
  { id: 'p2-mapa', name: 'P2 · La expansión', theme: 'light', C: P2Mapa, act: 'Acto 2 · Cinco períodos' },
  { id: 'p2-costo', name: 'P2 · El costo de crecer', theme: 'dark', C: P2Costo, act: 'Acto 2 · Cinco períodos' },
  { id: 'p3', name: 'P3 · Consolidar y corregir', theme: 'light', C: P3, chapter: true, curtain: { num: '03', title: 'Consolidar y corregir', bg: '#2F5BFF', fg: '#FFFFFF', accent: '#FFFFFF' }, act: 'Acto 2 · Cinco períodos' },
  { id: 'p4-decision', name: 'P4 · Rentabilidad y eficiencia', theme: 'light', C: P4Decision, chapter: true, curtain: { num: '04', title: 'Rentabilidad y eficiencia', bg: '#141B2D', fg: '#F3F0E8', accent: '#35D0E8' }, act: 'Acto 2 · Cinco períodos' },
  { id: 'p4-resultado', name: 'P4 · Resultados', theme: 'paper2', C: P4Resultado, act: 'Acto 2 · Cinco períodos' },
  { id: 'p5-decision', name: 'P5 · La decisión final', theme: 'dark', C: P5Decision, chapter: true, curtain: { num: '05', title: 'La decisión final', bg: '#F3F0E8', fg: '#0E1424', accent: '#2F5BFF' }, act: 'Acto 2 · Cinco períodos' },
  { id: 'p5-resultado', name: 'P5 · Resultados', theme: 'light', C: P5Resultado, act: 'Acto 2 · Cinco períodos' },
  { id: 'tablero', name: 'Tablero de decisiones', theme: 'light', C: Tablero, act: 'Acto 2 · Cinco períodos' },
  { id: 'mercado-juega', name: 'El mercado también juega', theme: 'dark', C: MercadoJuega, chapter: true, curtain: { num: 'Acto 3', title: 'Las áreas de la empresa', bg: '#141B2D', fg: '#F3F0E8', accent: '#35D0E8' }, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'valor', name: 'Evolución del valor', theme: 'graphite', C: EvolucionValor, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'marketing', name: 'Marketing: las 4P', theme: 'light', C: Marketing4P, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'precios', name: 'Precios: criterios', theme: 'paper2', C: Precios, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'comercial', name: 'Evolución comercial', theme: 'light', C: Comercial, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'operativa', name: 'Producción y capacidad', theme: 'paper2', C: Operativa, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'ingresos', name: 'Ingresos y resultados', theme: 'light', C: IngresosResultados, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'cuenta', name: 'Cuenta de resultados', theme: 'light', C: CuentaResultados, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'cashflow', name: 'Cash flow: fuentes y usos', theme: 'graphite', C: CashFlow, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'financiera', name: 'Evolución financiera', theme: 'dark', C: Financiera, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'interdependencia', name: 'Interdependencia entre áreas', theme: 'graphite', C: Interdependencia, act: 'Acto 3 · Las áreas de la empresa' },
  { id: 'ganar-valer', name: 'Ganar más no es valer más', theme: 'blue', C: GanarVsValer, chapter: true, curtain: { num: 'Acto 4', title: 'Balance estratégico', bg: '#0A0F1E', fg: '#F3F0E8', accent: '#5B82FF' }, act: 'Acto 4 · Balance estratégico' },
  { id: 'balance', name: 'Qué aprendimos', theme: 'light', C: Balance, act: 'Acto 4 · Balance estratégico' },
  { id: 'cierre', name: 'Cierre', theme: 'light', C: Cierre, chapter: true, act: 'Acto 5 · Cierre' },
  { id: 'a1', name: 'A1 · Precios', theme: 'light', C: A1, annex: true, act: 'Anexo' },
  { id: 'a2', name: 'A2 · Presupuestos', theme: 'light', C: A2, annex: true, act: 'Anexo' },
  { id: 'a3', name: 'A3 · Producción y capacidad', theme: 'light', C: A3, annex: true, act: 'Anexo' },
  { id: 'a4', name: 'A4 · Mercados y marca', theme: 'light', C: A4, annex: true, act: 'Anexo' },
  { id: 'a5', name: 'A5 · Resultados y márgenes', theme: 'light', C: A5, annex: true, act: 'Anexo' },
  { id: 'a6', name: 'A6 · Cash flow', theme: 'light', C: A6, annex: true, act: 'Anexo' },
  { id: 'a7', name: 'A7 · Endeudamiento e inversiones', theme: 'light', C: A7, annex: true, act: 'Anexo' },
  { id: 'a8', name: 'A8 · Competencia y parámetros', theme: 'light', C: A8, annex: true, act: 'Anexo' },
  { id: 'a9', name: 'A9 · Cuenta de resultados reconstruida', theme: 'light', C: A9, annex: true, act: 'Anexo' },
];
export const MAIN_COUNT = SLIDES.filter((s) => !s.annex).length;
export const slideNum = (id: string) => SLIDES.findIndex((s) => s.id === id) + 1;

/** Índice temático: para saltar durante las preguntas. */
export const TEMAS: { t: string; ids: string[] }[] = [
  { t: 'La compañía y su estrategia', ids: ['que-es', 'empresa', 'diagnostico', 'estrategia'] },
  { t: 'Competencia', ids: ['mercado-juega', 'valor', 'p3', 'ganar-valer', 'a8'] },
  { t: 'Marketing y mercados', ids: ['marketing', 'p2-seleccion', 'comercial', 'p1-decision', 'a2', 'a4'] },
  { t: 'Precios', ids: ['precios', 'p4-decision', 'p4-resultado', 'a1'] },
  { t: 'Producción y capacidad', ids: ['operativa', 'p1-resultado', 'p2-mapa', 'p5-decision', 'a3'] },
  { t: 'Innovación y tecnología', ids: ['p3', 'comercial', 'p2-costo', 'a2'] },
  { t: 'Economía · resultados', ids: ['cuenta', 'ingresos', 'p5-resultado', 'a5', 'a9'] },
  { t: 'Finanzas · cash flow', ids: ['cashflow', 'financiera', 'p2-costo', 'p5-decision', 'a6', 'a7'] },
  { t: 'Valor de la compañía', ids: ['valor', 'ganar-valer', 'a8'] },
  { t: 'Decisiones por área (las hojas)', ids: ['tablero', 'decisiones'] },
  { t: 'Balance y aprendizajes', ids: ['interdependencia', 'balance', 'cierre'] },
];
