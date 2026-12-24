export function Footer({ name }: { name: string }) {
  return (
    <footer className="bg-surface">
      <div className="wrap flex justify-between border-t border-line py-6 text-sm text-muted">
        <span>
          &copy; {new Date().getFullYear()} {name}
        </span>
        <a href="#top" className="hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
