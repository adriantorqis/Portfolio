import type { Certificate } from "@/lib/types";
import { Icon } from "./Icon";

export function CertificateCard({ cert }: { cert: Certificate }) {
  return (
    <article className="tile flex h-full flex-col items-center bg-surface px-6 pb-7 pt-10 text-center">
      {cert.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- remote Credly badge art, fixed small size; no optimizer config needed
        <img
          src={cert.image}
          alt=""
          width={240}
          height={240}
          loading="lazy"
          draggable={false}
          className="art -my-6 h-60 w-60 object-contain"
        />
      ) : null}
      <h3 className="display mt-3 text-xl">
        <a href={cert.url} target="_blank" rel="noreferrer" className="tile-hit">
          {cert.title ?? "View credential"}
        </a>
      </h3>
      <p className="mt-1.5 text-[0.9375rem] text-muted">{cert.issuer ?? "Certification"}</p>
      <span className="link mt-auto inline-flex items-center gap-1 pt-5 text-[0.9375rem]">
        Verify on Credly <Icon name="out" size={15} />
      </span>
    </article>
  );
}
