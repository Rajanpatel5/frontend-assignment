export default function SMTPConfigForm() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <div>
        <label className="block mb-2 font-semibold">
          Configuration Name
        </label>

        <input
          type="text"
          placeholder="My Gmail Account"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label className="block mb-2 font-semibold">
          SMTP Host
        </label>

        <input
          type="text"
          placeholder="smtp.gmail.com"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label className="block mb-2 font-semibold">
          Port
        </label>

        <input
          type="number"
          placeholder="587"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label className="block mb-2 font-semibold">
          Email Address
        </label>

        <input
          type="email"
          placeholder="example@gmail.com"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label className="block mb-2 font-semibold">
          Password / App Password
        </label>

        <input
          type="password"
          className="w-full border p-2 rounded"
        />
      </div>

      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
        Save Configuration
      </button>
    </div>
  );
}