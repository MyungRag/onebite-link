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
      className="input-field rounded-[6px] px-3 py-2 text-base"
    />
  );
}
