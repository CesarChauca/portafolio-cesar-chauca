/* ==========================================================================
   DATA.JS — Fuente de Datos de Proyectos, Métricas, Galería y Referencias (?ref=)
   Edita este archivo para actualizar capturas, enlaces o agregar proyectos.
   ========================================================================== */

'use strict';

const PORTFOLIO_CATEGORIES = Object.freeze([
  { id: 'all', label: 'Todos los proyectos' },
  { id: 'wordpress-php', label: 'WordPress & PHP' },
  { id: 'fullstack', label: 'Full-Stack & Cloud' },
  { id: 'pos-sunat', label: 'Gestión, POS & SUNAT' }
]);

const PORTFOLIO_PROJECTS = Object.freeze([
  {
    id: 'enroll-recruitment',
    // Alias aceptados en URL desde el footer del cliente: ?ref=enroll o ?ref=enroll-recruitment
    refAliases: ['enroll', 'enroll-recruitment', 'enrollrecruitment'],
    clientName: 'Enroll Recruitment',
    title: 'Enroll Recruitment (ATS)',
    category: 'wordpress-php',
    categoryLabel: 'Plugin WordPress / Backend PHP',
    status: 'En Producción',
    role: 'Desarrollador Full-Stack & Admin. de Servidor',
    sector: 'Recursos Humanos & Selección',
    // CAPTURA PRINCIPAL REAL (ej. 'assets/img/enroll-1.webp'):
    image: '',
    // GALERÍA OPCIONAL DE CAPTURAS PARA EL MODAL (ej. ['assets/img/enroll-1.webp', 'assets/img/enroll-2.webp']):
    gallery: [],
    imageAlt: 'Panel de gestión de candidatos y contratos PDF en Enroll Recruitment ATS',
    placeholderBadge: 'ATS · PHP 8.x · PDF Engine',
    placeholderType: 'ats',
    summary:
      'Plugin empresarial a medida para WordPress en PHP 8.x y MySQL que centraliza el proceso de reclutamiento, control granular de roles y generación automática de contratos laborales en PDF.',
    tags: ['PHP 8.x', 'MySQL', 'WordPress Plugin API', 'FPDF / FPDI', 'RBAC', 'Linux Server'],
    // OPCIONAL — Enlace público del proyecto si deseas mostrarlo (ej. 'https://enrollrecruitment.com'):
    liveUrl: '',
    metrics: [
      { value: '-85%', label: 'Tiempo de emisión de contratos PDF' },
      { value: 'RBAC', label: 'Permisos aislados por rol operativo' },
      { value: '0', label: 'Dependencia de plugins pesados externos' }
    ],
    caseStudy: {
      challenge:
        'La operación de selección de personal gestionaba postulantes, filtros y redacción de contratos laborales mediante procesos manuales desconectados, provocando demoras operativas, riesgo de errores en documentos formales y falta de control de permisos según el perfil del reclutador.',
      solution:
        'Desarrollé desde cero un plugin propietario para WordPress en PHP 8.x con esquema relacional propio en MySQL. Implementé generación dinámica y estampado de contratos listos para firma usando FPDF y FPDI, arquitectura estricta de roles y capacidades (RBAC), optimización frontend y aseguramiento del servidor.',
      results: [
        'Emisión automatizada de contratos laborales en PDF en segundos, eliminando errores de transcripción.',
        'Control de acceso segmentado por roles operativos para proteger datos sensibles de postulantes.',
        'Incremento notable en velocidad de carga y estabilidad sobre servidor optimizado para producción.'
      ]
    }
  },
  {
    id: 'yucedent',
    // Alias aceptados en URL desde el footer del cliente: ?ref=yucedent
    refAliases: ['yucedent', 'clinica-yucedent'],
    clientName: 'Yucedent',
    title: 'Yucedent — Gestión Clínica Dental',
    category: 'fullstack',
    categoryLabel: 'Aplicación Web Full-Stack',
    status: 'En Producción',
    role: 'Arquitecto & Desarrollador Full-Stack',
    sector: 'Salud & Odontología',
    // CAPTURA PRINCIPAL REAL (ej. 'assets/img/yucedent-1.webp'):
    image: '',
    // GALERÍA OPCIONAL DE CAPTURAS PARA EL MODAL:
    gallery: [],
    imageAlt: 'Sistema web Yucedent con agenda clínica y odontograma digital interactivo',
    placeholderBadge: 'HealthTech · JS · Supabase',
    placeholderType: 'dental',
    summary:
      'Aplicación web full-stack construida desde cero para la administración integral de clínica odontológica: historial de pacientes, agenda de citas y odontograma digital interactivo sobre PostgreSQL.',
    tags: ['JavaScript (ES6+)', 'HTML5 / CSS3', 'Supabase', 'PostgreSQL', 'Auth & RLS', 'UI/UX Clínico'],
    liveUrl: '',
    metrics: [
      { value: '100%', label: 'Historias clínicas y citas digitalizadas' },
      { value: 'RLS', label: 'Seguridad a nivel de fila en PostgreSQL' },
      { value: '< 1s', label: 'Respuesta interactiva en odontograma' }
    ],
    caseStudy: {
      challenge:
        'La clínica requería digitalizar fichas médicas físicas y agendas manuales en una plataforma rápida, segura y fácil de operar durante la consulta, permitiendo registrar hallazgos y tratamientos directamente sobre cada pieza dental.',
      solution:
        'Construí una aplicación web moderna desde cero utilizando HTML5 semántico, CSS3 y JavaScript modular (Vanilla ES6+) integrada con Supabase (PostgreSQL). Diseñé un módulo completo de pacientes, control de citas sin solapamientos, odontograma interactivo visual y políticas de seguridad Row Level Security (RLS) para resguardar la información clínica.',
      results: [
        'Digitalización completa de expedientes clínicos, evolución de tratamientos y programación de citas.',
        'Odontograma visual intuitivo con actualización inmediata del estado clínico por paciente.',
        'Rendimiento instantáneo sin sobrecarga de frameworks y respaldo relacional seguro en PostgreSQL.'
      ]
    }
  },
  {
    id: 'sidecom',
    // Alias aceptados en URL desde el footer del cliente: ?ref=sidecom
    refAliases: ['sidecom', 'distribuidora-sidecom'],
    clientName: 'Sidecom',
    title: 'Sidecom — Inventario, Caja & SUNAT',
    category: 'pos-sunat',
    categoryLabel: 'Sistema POS & Gestión de Inventarios',
    status: 'En Producción',
    role: 'Ingeniero de Sistemas & Desarrollador Full-Stack',
    sector: 'Comercios, Distribuidoras & Panaderías',
    // CAPTURA PRINCIPAL REAL (ej. 'assets/img/sidecom-1.webp'):
    image: '',
    // GALERÍA OPCIONAL DE CAPTURAS PARA EL MODAL:
    gallery: [],
    imageAlt: 'Interfaz de punto de venta, control de almacén y facturación electrónica SUNAT de Sidecom',
    placeholderBadge: 'POS · Kardex · CPE SUNAT',
    placeholderType: 'pos',
    summary:
      'Sistema integral de gestión comercial e inventarios orientado a comercios, distribuidoras y panaderías de alta rotación: control automatizado de stock, caja rápida, alertas críticas y facturación electrónica SUNAT.',
    tags: ['Sistema POS', 'Facturación SUNAT', 'SQL Relacional', 'Control de Stock', 'Alertas Kardex', 'Reportes'],
    liveUrl: '',
    metrics: [
      { value: 'Real-Time', label: 'Alertas de stock crítico y auditoría' },
      { value: 'SUNAT', label: 'Emisión integrada de boletas y facturas' },
      { value: 'Alta Vel.', label: 'Consultas SQL optimizadas en almacén' }
    ],
    caseStudy: {
      challenge:
        'Los comercios minoristas, distribuidoras y panaderías enfrentan picos de atención donde cada operación debe procesarse en segundos, manteniendo exactitud en el stock de almacén, auditoría de mercancía, cuadres de caja por turno y emisión válida ante SUNAT.',
      solution:
        'Modelé e implementé una base de datos relacional de consulta rápida junto a una interfaz intuitiva para registro de ventas, movimientos de almacén, alertas automáticas de stock crítico, arqueos de caja e integración con comprobantes electrónicos (CPE SUNAT).',
      results: [
        'Optimización de tiempos de atención en mostrador y registro/auditoría de mercancía en almacén.',
        'Automatización de reportes ejecutivos y alertas tempranas de stock crítico para decisiones logísticas.',
        'Facturación electrónica SUNAT y cuadre de caja integrados directamente en el flujo diario.'
      ]
    }
  }
]);
