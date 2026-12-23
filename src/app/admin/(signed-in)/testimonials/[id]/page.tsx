import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Icon } from "@/components/Icon";
import { requireAdmin } from "@/lib/admin";
import { photoUrl } from "@/lib/supabase";
import { DeleteButton } from "../../../DeleteButton";
import { TestimonialForm } from "../../../TestimonialForm";
import { deleteTestimonial } from "../../../actions";
import styles from "../../../admin.module.css";

export const metadata: Metadata = { title: "Testimonial" };

const stored = (name: string) => ({ name, url: photoUrl(name) });

export default async function TestimonialPage({ params }: PageProps<"/admin/testimonials/[id]">) {
  const { db } = await requireAdmin();
  const { id } = await params;
  const isNew = id === "new";

  const { data: saved, error } = isNew
    ? { data: null, error: null }
    : await db.from("testimonials").select("*").eq("id", id).maybeSingle();
  // An address that was never a testimonial is no different from one that has been deleted.
  if (error && error.code !== "22P02") throw new Error(`Testimonial: ${error.message}`);
  if (!saved && !isNew) redirect("/admin/testimonials");

  return (
    <>
      <Link href="/admin/testimonials" className={styles.back}>
        <Icon name="back" />
        Testimonials
      </Link>
      <h1 className="heading">{saved ? saved.name : "New testimonial"}</h1>

      <TestimonialForm
        saved={saved}
        photo={saved?.photo ? stored(saved.photo) : null}
        pictures={saved?.pictures.map(stored) ?? []}
      />

      {saved && (
        <DeleteButton
          action={deleteTestimonial.bind(null, saved.id)}
          question={`Delete the testimonial from ${saved.name}? This can’t be undone.`}
        >
          Delete this testimonial
        </DeleteButton>
      )}
    </>
  );
}
