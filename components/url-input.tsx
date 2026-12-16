type UrlInputProps = {
  id: string;
  name: string;
};

export default function UrlInput({ id, name }: UrlInputProps) {
  return (
    <input
      id={id}
      name={name}
      type="url"
      required
      placeholder="https://example.com"
      className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900"
    />
  );
}
