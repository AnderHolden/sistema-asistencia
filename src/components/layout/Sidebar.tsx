"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Modal } from "@/components/ui/Modal";
import { PhotoUpload } from "@/components/ui/PhotoUpload";
import { toast } from "react-hot-toast";
import {
  HomeIcon,
  UserGroupIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  ClipboardDocumentCheckIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon,
  XMarkIcon,
  ArrowPathIcon,
  CalendarDaysIcon,
  BookOpenIcon,
  ClockIcon,
  CameraIcon,
} from "@heroicons/react/24/outline";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  adminOnly?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, profile, signOut, updateAvatar } = useAuth();
  const isAdmin = profile?.role === "super_admin";
  const [logoError, setLogoError] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [draftAvatar, setDraftAvatar] = useState<string | null>(null);
  const [savingAvatar, setSavingAvatar] = useState(false);

  function openPhotoModal() {
    setDraftAvatar(profile?.avatar_url || null);
    setPhotoModalOpen(true);
  }

  async function handleSaveAvatar() {
    setSavingAvatar(true);
    try {
      await updateAvatar(draftAvatar);
      toast.success(draftAvatar ? "Foto de perfil actualizada" : "Foto de perfil eliminada");
      setPhotoModalOpen(false);
    } catch (err) {
      console.error("Error updating avatar:", err);
      toast.error("No se pudo actualizar la foto de perfil");
    } finally {
      setSavingAvatar(false);
    }
  }

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname.startsWith(href + "/");
  }

  // Estructura Organizada y Lógica por Áreas
  const sections: NavSection[] = [
    {
      title: "Principal",
      items: [
        { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
      ],
    },
    {
      title: "Área Niños",
      items: [
        { name: "Asistencia Niños", href: "/attendance/children", icon: ClipboardDocumentCheckIcon },
        { name: "Directorio de Niños", href: "/children", icon: UserGroupIcon },
        { name: "Grupos y Niveles", href: "/groups", icon: BookOpenIcon, adminOnly: true },
      ],
    },
    {
      title: "Talento Humano",
      items: [
        { name: "Asistencia Personal", href: "/attendance/staff", icon: ClockIcon },
        { name: "Profesores", href: "/teachers", icon: AcademicCapIcon },
        { name: "Practicantes", href: "/practitioners", icon: BriefcaseIcon },
      ],
    },
    {
      title: "Documentos y Reportes",
      items: [
        { name: "Certificados y Constancias", href: "/certificates", icon: DocumentCheckIcon },
        { name: "Reportes Consolidados", href: "/reports", icon: ChartBarIcon },
        { name: "Historial de Asistencia", href: "/attendance/historical", icon: CalendarDaysIcon, adminOnly: true },
        { name: "Justificaciones", href: "/corrections", icon: ArrowPathIcon, adminOnly: true },
      ],
    },
    ...(isAdmin
      ? [
          {
            title: "Administración",
            items: [
              { name: "Usuarios y Roles", href: "/users", icon: ShieldCheckIcon, adminOnly: true },
              { name: "Registro de Auditoría", href: "/audit", icon: DocumentTextIcon, adminOnly: true },
              { name: "Configuración Institucional", href: "/settings", icon: Cog6ToothIcon, adminOnly: true },
            ],
          },
        ]
      : []),
  ];

  const linkClass = (active: boolean) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
      active
        ? "bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200 shadow-sm border border-blue-200/70 dark:border-blue-800/70 font-bold"
        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200"
    }`;

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="sidebar"
        aria-label="Menú de navegación"
        className={`fixed left-0 top-0 z-50 flex h-screen w-[295px] flex-col bg-white dark:bg-[#141c2e] border-r border-gray-200/80 dark:border-gray-800 transition-transform duration-300 ease-out lg:translate-x-0 lg:static lg:h-full lg:shrink-0 lg:z-30 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Cabecera Institucional Casita de Tareas */}
        <div className="flex flex-col justify-center px-5 py-4 border-b border-gray-200/80 dark:border-gray-800 bg-gradient-to-b from-blue-50/70 via-blue-50/20 to-transparent dark:from-blue-950/20 dark:to-transparent">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3 group" onClick={onClose}>
              {!logoError ? (
                <div className="w-13 h-13 rounded-2xl bg-white p-1 border border-blue-200/80 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="/logo.png"
                    alt="Casita de Tareas"
                    className="w-full h-full object-contain"
                    onError={() => setLogoError(true)}
                  />
                </div>
              ) : (
                <div className="w-13 h-13 rounded-2xl gradient-primary flex items-center justify-center shadow-md shrink-0">
                  <span className="text-2xl" role="img" aria-label="Casita">🏠</span>
                </div>
              )}
              <div className="min-w-0">
                <span className="block text-lg font-extrabold text-blue-900 dark:text-blue-100 tracking-tight leading-tight group-hover:text-primary transition-colors">
                  Casita de Tareas
                </span>
                <span className="block text-xs font-bold text-amber-600 dark:text-amber-400 truncate mt-0.5">
                  La alegría del conocimiento
                </span>
              </div>
            </Link>
            <button
              onClick={onClose}
              aria-label="Cerrar menú"
              className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 px-3 py-1.5 bg-red-50 dark:bg-red-950/30 border border-red-200/70 dark:border-red-900/40 rounded-xl">
            <span className="text-sm" role="img" aria-label="Amor">❤️</span>
            <span className="text-xs font-bold text-red-700 dark:text-red-300 truncate">
              Enseñando con amor
            </span>
          </div>
        </div>

        {/* Lista de Navegación Organizada por Áreas */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-5" aria-label="Navegación principal">
          {sections.map((section) => (
            <div key={section.title} className="space-y-1">
              <div className="px-3 text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {section.title}
              </div>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  if (item.adminOnly && !isAdmin) return null;
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={linkClass(active)}
                    >
                      <Icon className={`w-5 h-5 shrink-0 ${active ? "text-primary" : "text-gray-400 dark:text-gray-500"}`} aria-hidden="true" />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Perfil del Usuario y Cierre de Sesión */}
        <div className="p-4 border-t border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40">
          <button
            type="button"
            onClick={openPhotoModal}
            title="Cambiar foto de perfil"
            aria-label="Cambiar foto de perfil"
            className="w-full flex items-center gap-3 px-2 py-1.5 mb-3 rounded-xl hover:bg-gray-100/90 dark:hover:bg-gray-800/70 transition-colors text-left group"
          >
            <div className="relative w-10 h-10 rounded-xl overflow-hidden gradient-primary flex items-center justify-center text-white text-sm font-bold shadow-sm shrink-0 border border-gray-200/70 dark:border-gray-700">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile?.display_name || "Foto de perfil"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{profile?.display_name?.charAt(0).toUpperCase() || "U"}</span>
              )}
              <span className="absolute bottom-0 right-0 w-4 h-4 rounded-tl-md bg-black/60 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                <CameraIcon className="w-2.5 h-2.5" aria-hidden="true" />
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                {profile?.display_name || "Usuario"}
              </p>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 truncate">
                {profile?.role === "super_admin" ? "Super Administrador" : "Operador"}
              </p>
            </div>
          </button>
          <button
            onClick={signOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-red-50 hover:text-red-600 dark:text-gray-400 dark:hover:bg-red-950/30 dark:hover:text-red-400 transition-all border border-gray-200/70 dark:border-gray-700/70"
          >
            <ArrowLeftOnRectangleIcon className="w-4 h-4" aria-hidden="true" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Modal: Mi Foto de Perfil (solo foto editable) */}
      <Modal
        open={photoModalOpen}
        onClose={() => !savingAvatar && setPhotoModalOpen(false)}
        title="Mi Foto de Perfil"
        size="sm"
      >
        <div className="space-y-5">
          <div className="flex flex-col items-center gap-2">
            {photoModalOpen && (
              <PhotoUpload
                currentPhoto={draftAvatar}
                onPhotoUploaded={(url) => setDraftAvatar(url)}
                onPhotoRemoved={() => setDraftAvatar(null)}
                size="lg"
              />
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              Toca el recuadro para subir o cambiar tu foto (JPG/PNG, máx. 5MB)
            </p>
          </div>

          {/* Datos de cuenta de solo lectura */}
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/70 p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Nombre</span>
              <span className="font-bold text-gray-900 dark:text-white truncate">
                {profile?.display_name || "Usuario"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Correo</span>
              <span className="font-semibold text-gray-700 dark:text-gray-300 truncate">
                {profile?.email || user?.email || "—"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Rol</span>
              <span className="px-2 py-0.5 rounded-full font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                {profile?.role === "super_admin" ? "Super Administrador" : "Operador"}
              </span>
            </div>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 pt-1.5 border-t border-gray-200/70 dark:border-gray-700/70">
              Por seguridad, solo puedes modificar tu foto de perfil. Tus demás datos son de solo lectura.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setPhotoModalOpen(false)}
              disabled={savingAvatar}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSaveAvatar}
              disabled={savingAvatar}
              className="px-5 py-2 gradient-primary text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-50"
            >
              {savingAvatar ? "Guardando..." : "Guardar Foto"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}