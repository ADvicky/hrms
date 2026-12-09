"use client";

import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Check,
  LoaderCircle,
  Pencil,
  Power,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import ModalDialog from "@/app/components/common/ModalDialog";
import {
  createProjectMasterOption,
  deleteProjectMasterOption,
  getProjectMasterOptions,
  updateProjectMasterOption,
} from "@/app/services/projectMasterOptionsApi";
import type {
  ProjectMasterOption,
  ProjectMasterOptionInput,
  ProjectMasterOptionKind,
  ProjectMasterOptions,
} from "@/app/type/projectTypes";

type OptionTab = keyof ProjectMasterOptions;

const tabs: {
  key: OptionTab;
  kind: ProjectMasterOptionKind;
  label: string;
  singular: string;
  placeholder: string;
}[] = [
  {
    key: "clients",
    kind: "clients",
    label: "Clients",
    singular: "client",
    placeholder: "Add new client or internal account entity...",
  },
  {
    key: "practices",
    kind: "practices",
    label: "Practices / Domains",
    singular: "practice / domain",
    placeholder: "Add new practice or engineering domain...",
  },
  {
    key: "billingModels",
    kind: "billing-models",
    label: "Billing Models",
    singular: "billing model",
    placeholder: "Billing model name (e.g. Monthly Retainer)",
  },
];

const inputClass = "min-h-10 min-w-0 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/20 dark:border-white/15 dark:bg-slate-900";
const iconButtonClass = "grid size-8 shrink-0 place-items-center rounded-md text-gray-500 transition-colors hover:bg-secondary/10 hover:text-secondary focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50";
const projectMasterOptionsQueryKey = ["project-master-options"] as const;

type ProjectMasterOptionsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ProjectMasterOptionsDialog({
  open,
  onOpenChange,
}: ProjectMasterOptionsDialogProps) {
  const [activeTab, setActiveTab] = useState<OptionTab>("clients");
  const [isSaving, setIsSaving] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCode, setNewCode] = useState("");
  const [newRequiresRate, setNewRequiresRate] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editCode, setEditCode] = useState("");
  const [editRequiresRate, setEditRequiresRate] = useState(false);

  const {
    data: options,
    isFetching: isLoading,
    error: queryError,
    refetch: refreshOptions,
  } = useQuery({
    queryKey: projectMasterOptionsQueryKey,
    queryFn: getProjectMasterOptions,
    enabled: open,
    staleTime: 0,
  });

  const currentTab = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];
  const currentOptions = options?.[activeTab] ?? [];
  const activeCount = currentOptions.filter((option) => option.is_active).length;

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;

    const input: ProjectMasterOptionInput = { name };
    if (currentTab.kind === "billing-models") {
      if (!newCode.trim()) return;
      input.code = newCode.trim();
      input.requires_hourly_rate = newRequiresRate;
    }

    setIsSaving(true);
    try {
      await createProjectMasterOption(currentTab.kind, input);
      setNewName("");
      setNewCode("");
      setNewRequiresRate(false);
      await refreshOptions();
      toast.success(`Saved ${currentTab.singular} options.`);
    } catch (error) {
      toast.error(`Could not add ${currentTab.singular}`, {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const beginEdit = (option: ProjectMasterOption) => {
    setEditingId(option.id);
    setEditName(option.name);
    setEditCode(option.code ?? "");
    setEditRequiresRate(option.requires_hourly_rate ?? false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditCode("");
    setEditRequiresRate(false);
  };

  const saveEdit = async (event: FormEvent<HTMLFormElement>, option: ProjectMasterOption) => {
    event.preventDefault();
    if (!editName.trim()) return;

    const input: ProjectMasterOptionInput = { name: editName.trim() };
    if (currentTab.kind === "billing-models") {
      if (!editCode.trim()) return;
      input.code = editCode.trim();
      input.requires_hourly_rate = editRequiresRate;
    }

    setIsSaving(true);
    try {
      await updateProjectMasterOption(currentTab.kind, option.id, input);
      cancelEdit();
      await refreshOptions();
      toast.success(`Saved ${currentTab.singular} options.`);
    } catch (error) {
      toast.error(`Could not update ${currentTab.singular}`, {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const toggleActive = async (option: ProjectMasterOption) => {
    setIsSaving(true);
    try {
      await updateProjectMasterOption(currentTab.kind, option.id, {
        is_active: !option.is_active,
      });
      await refreshOptions();
      toast.success(`${option.name} is now ${option.is_active ? "inactive" : "active"}.`);
    } catch (error) {
      toast.error(`Could not update ${currentTab.singular} status`, {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const removeOption = async (option: ProjectMasterOption) => {
    setIsSaving(true);
    try {
      await deleteProjectMasterOption(currentTab.kind, option.id);
      await refreshOptions();
      toast.success(`Deleted ${currentTab.singular}.`, { description: option.name });
    } catch (error) {
      toast.error(`Could not delete ${currentTab.singular}`, {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const closeDialog = (nextOpen: boolean) => {
    if (!nextOpen) cancelEdit();
    onOpenChange(nextOpen);
  };

  return (
    <ModalDialog
      open={open}
      onOpenChange={closeDialog}
      title="Project Master Options"
      description="Configure active clients, practice domains, and commercial billing models used across projects."
      width="700px"
      widthClassName="w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)]"
      headerContent={(
        <div className="flex max-w-full gap-1 overflow-x-auto rounded-lg border border-secondary/15 bg-secondary/5 p-1 dark:bg-slate-800">
          {tabs.map((tab) => {
            const count = options?.[tab.key].filter((option) => option.is_active).length ?? 0;
            const selected = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActiveTab(tab.key);
                  cancelEdit();
                  setNewName("");
                  setNewCode("");
                }}
                className={`min-h-9 shrink-0 rounded-md px-3 text-sm font-medium transition-colors ${selected ? "bg-secondary text-white shadow-sm" : "text-gray-600 hover:bg-white dark:text-gray-300 dark:hover:bg-slate-700"}`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>
      )}
      footer={(
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => closeDialog(false)}
            className="min-h-10 rounded-lg bg-secondary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-secondary/90"
          >
            Done
          </button>
        </div>
      )}
    >
      <div className="space-y-4">
        {activeTab === "billingModels" ? (
          <form onSubmit={handleCreate} className="grid grid-cols-1 gap-2 rounded-xl border border-secondary/15 bg-secondary/5 p-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_auto_auto] sm:items-center dark:bg-slate-800/70">
            <input
              aria-label="Billing model code"
              value={newCode}
              onChange={(event) => setNewCode(event.target.value)}
              placeholder="Code (e.g. RETAIN)"
              maxLength={64}
              className={inputClass}
              required
            />
            <input
              aria-label="Billing model name"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder={currentTab.placeholder}
              maxLength={255}
              className={inputClass}
              required
            />
            <label className="flex min-h-10 items-center gap-2 whitespace-nowrap px-1 text-xs text-gray-600 dark:text-gray-300">
              <input
                type="checkbox"
                checked={newRequiresRate}
                onChange={(event) => setNewRequiresRate(event.target.checked)}
                className="size-4 accent-secondary"
              />
              Rate req.
            </label>
            <button
              type="submit"
              disabled={isSaving || isLoading}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-secondary px-3 text-sm font-semibold text-white transition-colors hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? <LoaderCircle size={15} className="animate-spin" /> : <Plus size={15} />}
              Add
            </button>
          </form>
        ) : (
          <form onSubmit={handleCreate} className="flex flex-col gap-2 sm:flex-row">
            <input
              aria-label={`New ${currentTab.singular}`}
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder={currentTab.placeholder}
              maxLength={255}
              className={`${inputClass} flex-1`}
              required
            />
            <button
              type="submit"
              disabled={isSaving || isLoading}
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-secondary px-4 text-sm font-semibold text-white transition-colors hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? <LoaderCircle size={15} className="animate-spin" /> : <Plus size={15} />}
              Add {activeTab === "clients" ? "Client" : "Practice"}
            </button>
          </form>
        )}

        {queryError && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300" role="alert">
            <span>{queryError.message}</span>
            <button type="button" onClick={() => void refreshOptions()} className="font-semibold underline underline-offset-2">
              Retry
            </button>
          </div>
        )}

        {isLoading && !options ? (
          <div className="flex min-h-40 items-center justify-center gap-2 text-sm text-gray-500" role="status">
            <LoaderCircle size={18} className="animate-spin" />
            Loading {currentTab.label.toLocaleLowerCase()}...
          </div>
        ) : currentOptions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 px-4 py-10 text-center text-sm text-gray-500 dark:border-white/15">
            No {currentTab.label.toLocaleLowerCase()} have been added.
          </div>
        ) : (
          <div className="max-h-[48dvh] overflow-y-auto rounded-xl border border-gray-200 dark:border-white/15">
            {currentOptions.map((option) => {
              const isEditing = editingId === option.id;
              return (
                <div key={option.id} className="flex min-h-11 items-center gap-3 border-b border-gray-100 px-3 py-2 last:border-b-0 dark:border-white/10">
                  {isEditing ? (
                    <form onSubmit={(event) => void saveEdit(event, option)} className="flex w-full min-w-0 flex-wrap items-center gap-2">
                      {activeTab === "billingModels" && (
                        <input
                          aria-label="Edit billing model code"
                          value={editCode}
                          onChange={(event) => setEditCode(event.target.value)}
                          placeholder="Code"
                          maxLength={64}
                          className={`${inputClass} w-28`}
                          required
                        />
                      )}
                      <input
                        aria-label={`Edit ${currentTab.singular} name`}
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                        maxLength={255}
                        className={`${inputClass} min-w-[140px] flex-1`}
                        required
                      />
                      {activeTab === "billingModels" && (
                        <label className="flex min-h-10 items-center gap-2 whitespace-nowrap px-1 text-xs text-gray-600 dark:text-gray-300">
                          <input
                            type="checkbox"
                            checked={editRequiresRate}
                            onChange={(event) => setEditRequiresRate(event.target.checked)}
                            className="size-4 accent-secondary"
                          />
                          Hourly Rate
                        </label>
                      )}
                      <button type="submit" aria-label={`Save ${option.name}`} disabled={isSaving} className={iconButtonClass}>
                        <Check size={16} className="text-secondary" />
                      </button>
                      <button type="button" aria-label={`Cancel editing ${option.name}`} disabled={isSaving} onClick={cancelEdit} className={iconButtonClass}>
                        <X size={16} />
                      </button>
                    </form>
                  ) : (
                    <>
                      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                        {activeTab === "billingModels" && (
                          <span className="rounded bg-secondary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-secondary dark:text-emerald-300">
                            {option.code}
                          </span>
                        )}
                        <span className={`min-w-0 break-words font-medium ${option.is_active ? "" : "text-gray-400 line-through dark:text-gray-500"}`}>
                          {option.name}
                        </span>
                        {activeTab === "billingModels" && (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {option.requires_hourly_rate ? "· Requires Rate" : "· Zero Rate"}
                          </span>
                        )}
                        {activeTab !== "billingModels" && (
                          <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${option.is_active ? "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-emerald-300" : "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400"}`}>
                            {option.is_active ? "Active" : "Inactive"}
                          </span>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Edit ${option.name}`}
                          title="Edit"
                          disabled={isSaving}
                          onClick={() => beginEdit(option)}
                          className={iconButtonClass}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label={`${option.is_active ? "Deactivate" : "Activate"} ${option.name}`}
                          title={option.is_active ? "Deactivate" : "Activate"}
                          disabled={isSaving}
                          onClick={() => void toggleActive(option)}
                          className={`${iconButtonClass} ${option.is_active ? "hover:text-amber-600" : "hover:text-secondary"}`}
                        >
                          <Power size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${option.name}`}
                          title="Delete"
                          disabled={isSaving}
                          onClick={() => void removeOption(option)}
                          className={`${iconButtonClass} hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <p className="text-xs text-gray-500 dark:text-gray-400">
          {activeCount} active {activeCount === 1 ? currentTab.singular : `${currentTab.singular}s`}
        </p>
      </div>
    </ModalDialog>
  );
}
