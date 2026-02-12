import type { Metadata } from "next";
import { AdminForm, type AdminFormField } from "@/components/admin/AdminForm";

type EditTourPageProps = {
  params: {
    id: string;
  };
};

const TOUR_FIELDS: AdminFormField[] = [
  {
    name: "title",
    label: "Tour title",
    placeholder: "Existing tour title...",
    type: "text",
  },
  {
    name: "description",
    label: "Short description",
    placeholder: "Update the overview or sales copy for this package.",
    type: "textarea",
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { label: "Draft", value: "draft" },
      { label: "Published", value: "published" },
    ],
  },
];

export function generateMetadata({ params }: EditTourPageProps): Metadata {
  return {
    title: `Edit tour #${params.id} | Admin`,
  };
}

export default function EditTourPage({ params }: EditTourPageProps) {
  return (
    <AdminForm
      title={`Edit tour #${params.id}`}
      description="Modify details of this tour package. Wiring to your data layer can be added later."
      fields={TOUR_FIELDS}
      submitLabel="Save changes (mock)"
    />
  );
}

