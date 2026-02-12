import { AdminForm, type AdminFormField } from "@/components/admin/AdminForm";

const TOUR_FIELDS: AdminFormField[] = [
  {
    name: "title",
    label: "Tour title",
    placeholder: "E.g. 3-Day Sahara Desert Escape",
    type: "text",
  },
  {
    name: "description",
    label: "Short description",
    placeholder: "Brief overview that will be shown on the tours listing.",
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

export default function CreateTourPage() {
  return (
    <AdminForm
      title="Create tour"
      description="Create a new tour package. Later you can connect this form to your tours API."
      fields={TOUR_FIELDS}
      submitLabel="Create tour (mock)"
    />
  );
}

