type CatalogMessageProps = {
  message: string;
  actionLabel: string;
  onAction: () => void;
};

/** Shown when products fail to load or nothing matches */
export default function CatalogMessage({ message, actionLabel, onAction }: CatalogMessageProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-10 text-center">
      <p>{message}</p>
      <button type="button" className="btn btn-primary" onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  );
}
