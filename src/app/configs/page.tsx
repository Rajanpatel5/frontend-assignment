import SMTPConfigForm from "@/components/SMTPConfigForm";

export default function ConfigsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        📮 SMTP Configuration
      </h1>

      <SMTPConfigForm />
    </div>
  );
}